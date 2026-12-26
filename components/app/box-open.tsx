"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { guess, report } from "@/app/(app)/box/actions";
import { BOX_COLORS, type BoxView } from "@/lib/box-types";
import { MAX_GUESSES } from "@/lib/christmas";
import { MysteryGift } from "./art";
import { useText } from "./i18n";
import { BackLink, Button, buttonClass, Dialog, ErrorText, Ribbon, ShareButton, Title } from "./ui";

export function BoxOpen({ id, initial }: { id: string; initial: BoxView | null }) {
  const t = useText();
  const [box, setBox] = useState(initial);
  const [opened, setOpened] = useState(initial?.isSender ?? false);
  const [reporting, setReporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const sendReport = () =>
    startTransition(async () => {
      setReporting(false);
      try {
        await report(id);
        setBox(null);
      } catch {
        setError(t.common.offline);
      }
    });

  if (box && !opened) {
    return (
      <main className="flex min-h-page flex-col items-center justify-center gap-8 bg-pine px-5 py-8 text-center text-white">
        <MysteryGift {...BOX_COLORS[box.style]} className="wobble w-full max-w-[300px]" />
        <Title>{t.box.someoneLeft}</Title>
        <Button tone="berry" className="w-full max-w-[350px]" onClick={() => setOpened(true)}>
          {t.box.open}
        </Button>
      </main>
    );
  }

  return (
    <div className="on-gold flex min-h-page bg-gold text-[#10262b]">
      <div className="flex min-w-0 flex-1 flex-col gap-7 px-5 pt-4 pb-6 md:px-[5%] md:pt-7 md:pb-10">
        <div className="flex items-center gap-3 md:max-w-[560px]">
          <BackLink href="/" icon="home" className="bg-pine" />
          <span className="flex-1 text-lg font-semibold">{t.box.title}</span>
          {box && !box.isSender && (
            <button
              type="button"
              onClick={() => setReporting(true)}
              className="h-11 px-1.5 text-[15px] font-semibold underline"
            >
              {t.box.report}
            </button>
          )}
        </div>

        <div className="flex w-full flex-1 flex-col gap-7 md:my-auto md:max-w-[560px] md:flex-none">
          {box ? (
            <main className="flex flex-col gap-[30px]">
              <div className="overflow-hidden rounded-md bg-white">
                <p className="px-6 pt-7 pb-[30px] text-[23px] leading-[1.4] font-medium [overflow-wrap:anywhere]">
                  {box.message}
                </p>
                <Ribbon size={24} ground="#0F2E35" center="#F1F5F2" className="block h-6 w-full" />
              </div>
              {box.isSender ? <SenderStatus id={id} box={box} /> : <Guessing id={id} box={box} onChange={setBox} />}
              <ErrorText>{error}</ErrorText>
            </main>
          ) : (
            <main className="flex flex-col gap-4">
              <Title>{t.box.goneTitle}</Title>
              <p className="text-lg leading-[1.45]">{t.box.goneText}</p>
            </main>
          )}

          <Link href="/box/new" className={`${buttonClass("berry")} mt-auto min-h-[60px] md:mt-0`}>
            {t.box.sendOne}
          </Link>
        </div>
      </div>
      <div className="hidden flex-1 place-items-center bg-pine px-[5%] md:grid">
        <MysteryGift {...BOX_COLORS[box?.style ?? "red"]} className="w-full max-w-[340px]" />
      </div>

      {reporting && (
        <Dialog title={t.box.reportTitle} onClose={() => setReporting(false)}>
          <p className="leading-[1.45]">{t.box.reportText}</p>
          <Button tone="wine" disabled={pending} onClick={sendReport}>
            {t.box.reportYes}
          </Button>
          <Button tone="quiet" className="min-h-12 text-base" onClick={() => setReporting(false)}>
            {t.box.reportNo}
          </Button>
        </Dialog>
      )}
    </div>
  );
}

function SenderStatus({ id, box }: { id: string; box: BoxView }) {
  const t = useText();
  return (
    <section className="flex flex-col gap-3">
      <Title className="text-4xl md:text-4xl">{t.box.yours}</Title>
      <p className="text-lg leading-[1.45]">{box.guessed ? t.box.yoursGuessed : t.box.yoursWaiting(box.guessesLeft)}</p>
      <ShareButton path={`/box/${id}`} text={t.box.someoneLeft} tone="pine" />
    </section>
  );
}

function Guessing({ id, box, onChange }: { id: string; box: BoxView; onChange: (box: BoxView | null) => void }) {
  const t = useText();
  const [name, setName] = useState("");
  const [lastWrong, setLastWrong] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const playing = box.sender === null && box.guessesLeft > 0;

  const submit = () =>
    startTransition(async () => {
      setError(null);
      try {
        const result = await guess(id, name);
        if ("error" in result) return setError(t.errors[result.error]);
        setLastWrong(name.trim());
        setName("");
        onChange(result.box);
      } catch {
        setError(t.common.offline);
      }
    });

  const note = box.sender
    ? box.guessed
      ? t.box.gotIt(box.sender)
      : t.box.unlocked
    : box.guessesLeft === 0
      ? t.box.unlocks
      : lastWrong
        ? t.box.wrong(lastWrong, box.guessesLeft)
        : box.guessesLeft < MAX_GUESSES
          ? t.box.guessesLeft(box.guessesLeft)
          : t.box.rules;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <Title className="text-4xl md:text-4xl">
          {box.sender ? t.box.itWas(box.sender) : playing ? t.box.who : t.box.mystery}
        </Title>
        {!box.sender && (
          <div role="img" aria-label={t.box.guessesLeft(box.guessesLeft)} className="flex gap-1.5">
            {Array.from({ length: MAX_GUESSES }, (_, i) => (
              <span
                key={i}
                className={`size-4 rounded-full border-2 border-pine ${i < box.guessesLeft ? "bg-pine" : ""}`}
              />
            ))}
          </div>
        )}
      </div>
      {playing && (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim()) submit();
          }}
        >
          <input
            aria-label={t.box.senderName}
            placeholder={t.box.typeName}
            maxLength={30}
            autoComplete="off"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-14 min-w-0 flex-1 rounded-[18px] border-2 border-pine bg-white px-4 text-lg font-medium"
          />
          <Button type="submit" tone="pine" disabled={pending}>
            {t.box.guess}
          </Button>
        </form>
      )}
      <p aria-live="polite" className="leading-[1.4] [overflow-wrap:anywhere]">
        {note}
      </p>
      <ErrorText>{error}</ErrorText>
    </section>
  );
}
