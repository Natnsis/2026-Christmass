"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { wrapBox } from "@/app/(app)/box/actions";
import { BOX_COLORS, BOX_STYLES, type BoxStyle } from "@/lib/box-types";
import { cn } from "@/lib/utils";
import { MysteryGift } from "./art";
import { useText } from "./i18n";
import { BackLink, Button, CopyButton, ErrorText, Field, ShareButton, Title } from "./ui";

export function BoxCreate() {
  const t = useText();
  const [style, setStyle] = useState<BoxStyle>("red");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [sentId, setSentId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const wrap = () =>
    startTransition(async () => {
      setError(null);
      try {
        const result = await wrapBox({ style, message, name });
        if ("error" in result) setError(t.errors[result.error]);
        else setSentId(result.id);
      } catch {
        setError(t.common.offline);
      }
    });

  return (
    <div className="on-gold flex min-h-page flex-col bg-gold text-[#10262b] md:flex-row">
      <main className="flex min-w-0 flex-col gap-[26px] px-5 pt-4 pb-8 md:flex-1 md:px-[5%] md:pt-7 md:pb-10">
        <div className="flex items-center gap-3">
          <BackLink href="/" icon="home" className="bg-pine" />
          <span className="text-lg font-semibold">{t.box.title}</span>
        </div>

        {sentId ? (
          <div className="flex flex-col gap-6 md:my-auto md:w-full md:max-w-[560px]">
            <Title className="md:text-[44px] lg:text-[60px]">{t.box.wrapped}</Title>
            <p className="text-lg leading-[1.45]">{t.box.wrappedText}</p>
            <div className="grid grid-cols-2 gap-2.5">
              <CopyButton
                getText={() => `${window.location.origin}/box/${sentId}`}
                label={t.box.copyLink}
                tone="pine"
              />
              <ShareButton path={`/box/${sentId}`} text={t.box.someoneLeft} tone="berry" />
            </div>
            <div className="flex flex-wrap gap-x-7">
              <Link
                href={`/box/${sentId}`}
                className="flex min-h-11 items-center self-start text-[17px] font-semibold underline"
              >
                {t.box.seeIt}
              </Link>
              <button
                type="button"
                className="flex min-h-11 items-center self-start text-[17px] font-semibold underline"
                onClick={() => {
                  setSentId(null);
                  setMessage("");
                }}
              >
                {t.box.another}
              </button>
            </div>
          </div>
        ) : (
          <form
            noValidate
            className="flex flex-col gap-[22px] md:my-auto md:w-full md:max-w-[560px]"
            onSubmit={(e) => {
              e.preventDefault();
              wrap();
            }}
          >
            <Title className="mt-2 md:mt-0 md:text-[44px] lg:text-[60px]">{t.box.leave}</Title>
            <fieldset>
              <legend className="mb-2.5 font-bold">{t.box.pick}</legend>
              <div className="flex flex-wrap gap-3">
                {BOX_STYLES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={s === style}
                    aria-label={t.box.styles[s]}
                    onClick={() => setStyle(s)}
                    className={cn(
                      "grid size-[84px] place-items-center rounded-[22px] border-[3px] bg-white",
                      s === style ? "border-berry" : "border-white",
                    )}
                  >
                    <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48">
                      <rect x="6" y="20" width="36" height="24" rx="2" fill={BOX_COLORS[s].body} />
                      <rect x="3" y="11" width="42" height="11" rx="2" fill={BOX_COLORS[s].lid} />
                      <rect x="20" y="11" width="8" height="33" fill={BOX_COLORS[s].ribbon} />
                    </svg>
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <div className="mb-2.5 flex justify-between gap-3">
                <label htmlFor="message" className="font-bold">
                  {t.box.message}
                </label>
                <span>{t.box.count(message.length)}</span>
              </div>
              <textarea
                id="message"
                maxLength={200}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="block h-[124px] w-full resize-none rounded-[18px] border-2 border-pine bg-white px-[18px] py-4 text-lg leading-[1.4] font-medium"
              />
            </div>
            <Field
              label={t.box.name}
              maxLength={30}
              autoComplete="given-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-pine"
            />
            <ErrorText>{error}</ErrorText>
            <Button type="submit" tone="berry" disabled={pending}>
              {t.box.wrap}
            </Button>
          </form>
        )}
      </main>
      <section
        aria-label={t.box.preview}
        className="flex flex-col items-center justify-center gap-[30px] bg-pine px-[5%] py-10 text-white md:flex-1 md:py-12"
      >
        <MysteryGift {...BOX_COLORS[style]} className="w-full max-w-[240px] md:max-w-[340px]" />
        <div className="text-center">
          <p className="font-display text-[34px] leading-[1.1] font-bold text-balance md:text-[36px] lg:text-[41px] [[lang=am]_&]:text-[26px]">
            {t.box.someoneLeft}
          </p>
          <p className="mx-auto mt-3 max-w-[340px] leading-[1.45] text-[#bfd3d0]">{t.box.previewNote}</p>
        </div>
      </section>
    </div>
  );
}
