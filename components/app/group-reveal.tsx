"use client";

import { useCallback, useRef, useState, useTransition } from "react";
import { openBox, setGiftReady } from "@/app/(app)/exchange/actions";
import type { GroupView } from "@/lib/exchange-types";
import { ClosedBox, OpenBox } from "./art";
import { GroupDetails, PrivateLink } from "./group-screen";
import { useText } from "./i18n";
import { Button, ErrorText, Panel, Screen, Title } from "./ui";
import { useShake } from "./use-shake";

type Props = {
  id: string;
  view: GroupView;
  secondsLeft: number;
  refresh: () => Promise<void>;
};

export function GroupReveal({ privatePath, ...props }: Props & { privatePath: string }) {
  const t = useText();
  const { view, secondsLeft } = props;
  const linkText = view.me.isOwner ? t.group.adminLink : t.group.privateLink;
  return (
    <Screen back={{ href: "/exchange", icon: "back" }} title={view.name}>
      {secondsLeft > 0 ? (
        <main className="my-auto w-full max-w-[520px] self-center">
          <Panel dark className="items-center gap-8 py-12 text-center md:py-14">
            <div role="timer" className="font-display text-[240px] leading-[0.95] font-bold text-sand">
              {secondsLeft}
            </div>
            <p className="max-w-[280px] text-[19px] leading-[1.4]">{t.reveal.unlocks}</p>
          </Panel>
        </main>
      ) : (
        <>
          {!view.me.takingPart ? (
            <NotTakingPart view={view} />
          ) : view.match ? (
            <Match {...props} />
          ) : (
            <Closed {...props} />
          )}
          <PrivateLink path={privatePath} text={linkText} className="max-w-[520px] lg:max-w-[1080px]" />
        </>
      )}
    </Screen>
  );
}

const LAYOUT =
  "mx-auto flex w-full max-w-[520px] flex-1 flex-col gap-5 lg:grid lg:max-w-[1080px] lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:content-center lg:items-center lg:gap-x-16";

function Closed({ id, refresh }: Props) {
  const t = useText();
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);
  const opening = useRef(false);

  const open = useCallback(() => {
    // A shake fires many times. Open once.
    if (opening.current) return;
    opening.current = true;
    startTransition(async () => {
      try {
        await openBox(id);
        await refresh();
        setFailed(false);
      } catch {
        setFailed(true);
      } finally {
        opening.current = false;
      }
    });
  }, [id, refresh]);
  const shakes = useShake(open);

  return (
    <main className={LAYOUT}>
      <Panel dark className="lg:order-2">
        <Title className="text-sand lg:text-[64px]">{t.reveal.someone}</Title>
        <ErrorText>{failed && t.common.offline}</ErrorText>
        <Button tone="cream" disabled={pending} onClick={open} className="hidden lg:flex">
          {t.reveal.open}
        </Button>
      </Panel>
      {/* The button below does the same, so keyboards and screen readers skip this one. */}
      <button type="button" tabIndex={-1} aria-hidden="true" onClick={open} className="grid flex-1 place-items-center">
        <ClosedBox className="wobble max-h-[46dvh] w-full max-w-[330px] lg:max-h-[60dvh] lg:max-w-[420px]" />
      </button>
      <Button tone="cream" disabled={pending} onClick={open} className="min-h-[60px] lg:hidden">
        {shakes ? t.reveal.shake : t.reveal.open}
      </Button>
    </main>
  );
}

function Match({ id, view, refresh }: Props) {
  const t = useText();
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);
  const match = view.match!;

  const toggle = () =>
    startTransition(async () => {
      try {
        await setGiftReady(id, !match.giftReady);
        await refresh();
        setFailed(false);
      } catch {
        setFailed(true);
      }
    });

  // Long names shrink to stay on one line where they can.
  const nameSize = Math.max(40, Math.min(132, 560 / Math.max([...match.name].length, 1)));

  return (
    <main className={LAYOUT}>
      <OpenBox className="order-3 mt-3 max-h-[40dvh] w-full max-w-[300px] self-center overflow-visible lg:order-1 lg:mt-0 lg:max-h-[60dvh] lg:max-w-[420px]" />
      <div className="contents lg:order-2 lg:flex lg:min-w-0 lg:flex-col lg:gap-5">
        <Panel dark className="order-1 gap-4 text-center lg:text-left">
          <h1 className="font-display font-bold [overflow-wrap:anywhere] text-sand">
            <span className="block text-[32px] leading-[1.2] text-white lg:text-[42px]">{t.reveal.givingTo}</span>
            <span className="mt-2 block leading-none lg:[zoom:1.15]" style={{ fontSize: nameSize }}>
              {match.name}
            </span>
          </h1>
          {match.wishlist && (
            <div className="rounded-2xl bg-wine px-4 py-3 text-left">
              <p className="text-[15px] font-semibold text-sand">{t.reveal.theyWant}</p>
              <p className="text-[17px] leading-[1.45] [overflow-wrap:anywhere]">{match.wishlist}</p>
            </div>
          )}
          <GroupDetails view={view} className="leading-normal lg:flex lg:flex-wrap lg:gap-x-6" />
          <p aria-live="polite" className="text-[15px] leading-[1.45] text-sand">
            {match.giftReady ? t.reveal.adminSees : t.reveal.onlyYou}
          </p>
          <ReadyCount view={view} />
        </Panel>
        <div className="order-2 flex flex-col gap-3">
          <ErrorText>{failed && t.common.offline}</ErrorText>
          <Button
            tone="cream"
            disabled={pending}
            aria-pressed={match.giftReady}
            onClick={toggle}
            className="min-h-[60px]"
          >
            {match.giftReady ? t.reveal.undo : t.reveal.giftReady}
          </Button>
        </div>
      </div>
    </main>
  );
}

function NotTakingPart({ view }: { view: GroupView }) {
  const t = useText();
  return (
    <main className="mx-auto w-full max-w-[520px] md:my-auto">
      <Panel dark>
        <Title>{t.reveal.allMatched}</Title>
        <GroupDetails view={view} className="leading-normal" />
        <ReadyCount view={view} />
      </Panel>
    </main>
  );
}

function ReadyCount({ view }: { view: GroupView }) {
  const t = useText();
  if (view.ready === null) return null;
  return <p className="text-[17px] font-semibold">{t.reveal.readyCount(view.ready, view.members.length)}</p>;
}
