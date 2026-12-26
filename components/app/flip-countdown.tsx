"use client";

import { useState, useSyncExternalStore } from "react";
import { CHRISTMAS } from "@/lib/christmas";
import { cn } from "@/lib/utils";
import { useText } from "./i18n";

const minutesLeft = () => Math.max(0, Math.ceil((CHRISTMAS - Date.now()) / 60_000));

function everySecond(update: () => void) {
  const timer = setInterval(update, 1000);
  return () => clearInterval(timer);
}

export function FlipCountdown() {
  const t = useText();
  // Null on the server, whose clock can differ from the phone's.
  const left = useSyncExternalStore<number | null>(everySecond, minutesLeft, () => null);

  const days = Math.floor((left ?? 0) / 1440);
  const hours = Math.floor((left ?? 0) / 60) % 24;
  const minutes = (left ?? 0) % 60;
  const units = [
    { name: t.home.days, value: days },
    { name: t.home.hours, value: hours },
    { name: t.home.minutes, value: minutes },
  ];

  return (
    <div className="flex flex-col gap-[18px] md:gap-[26px]">
      <h1 className="px-1 font-display text-[31px] leading-[1.2] font-bold md:px-0 md:text-[50px]">
        {left === 0 ? t.home.merry : t.home.until}
      </h1>
      <div className="relative">
        <div
          role="img"
          aria-label={left ? t.home.spoken(days, hours, minutes) : t.home.merry}
          className="grid grid-cols-3 gap-3 md:gap-6"
        >
          {units.map(({ name, value }) => (
            <div key={name} className="flex min-w-0 flex-col gap-2 text-center md:gap-2.5">
              <div className="flex gap-1 md:gap-1.5">
                {[...String(value).padStart(2, "0")].map((digit, i) => (
                  <Digit key={i} value={left === null ? "" : digit} />
                ))}
              </div>
              <span className="text-sm font-semibold text-sand md:text-[17px]">{name}</span>
            </div>
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- small, already compressed */}
        <img
          src="/logo.webp"
          alt=""
          width={480}
          height={281}
          className="pointer-events-none absolute -top-[52px] -right-4 w-[98px] min-[380px]:-top-[62px] min-[380px]:-right-5 min-[380px]:w-[118px] md:-top-[92px] md:-right-8 md:w-[176px]"
        />
      </div>
    </div>
  );
}

/** One card. When its value changes, the old top half folds down over the new one. */
function Digit({ value }: { value: string }) {
  const [card, setCard] = useState({ now: value, before: value, flips: 0 });
  if (card.now !== value) setCard({ now: value, before: card.now, flips: card.flips + 1 });

  const flipping = card.flips > 0;
  return (
    <div className="relative h-[76px] min-w-0 flex-1 font-display text-[70px] font-bold text-[#fff6e4] [perspective:400px] md:h-[116px] md:text-[101px]">
      <Half top>{card.now}</Half>
      <Half>{card.before}</Half>
      <Half key={`top${card.flips}`} top className={cn("[transform:rotateX(-90deg)]", flipping && "flip-top")}>
        {card.before}
      </Half>
      <Half key={`bottom${card.flips}`} className={cn(flipping && "flip-bottom")}>
        {card.now}
      </Half>
    </div>
  );
}

function Half({ top, className, children }: { top?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "absolute inset-x-0 h-[37px] overflow-hidden md:h-[57px]",
        top
          ? "top-0 origin-bottom rounded-t-[9px] bg-[#c41c31] md:rounded-t-[14px]"
          : "bottom-0 origin-top rounded-b-[9px] bg-[#e2384c] md:rounded-b-[14px]",
        className,
      )}
    >
      <span className={cn("block h-[76px] leading-[76px] md:h-[116px] md:leading-[116px]", !top && "-mt-[39px] md:-mt-[59px]")}>
        {children}
      </span>
    </span>
  );
}
