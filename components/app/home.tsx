"use client";

import Link from "next/link";
import { MysteryIcon, ReindeerIcon, TreeIcon } from "./art";
import { FlipCountdown } from "./flip-countdown";
import { LanguageSwitch, useText } from "./i18n";
import { InstallBanner } from "./install-banner";

export function Home({ boxesReady }: { boxesReady: number }) {
  const t = useText();
  return (
    <div className="snowflake-bg min-h-dvh text-white">
      <div className="mx-auto flex min-h-dvh max-w-[600px] flex-col justify-between gap-6 px-5 pt-5 pb-6 md:justify-center md:py-10">
        <div className="flex flex-col gap-10 md:gap-16">
          <div className="self-end">
            <LanguageSwitch />
          </div>
          <main className="flex flex-col gap-8 rounded-[32px] bg-wine-dark px-4 pt-[26px] pb-[22px] md:gap-11 md:rounded-[40px] md:px-8 md:pt-11 md:pb-9">
            <FlipCountdown />
            <nav aria-label={t.home.apps} className="grid grid-cols-3 gap-1">
              <Tile href="/2026" name={t.home.christmas2026} icon={<TreeIcon className={ICON} />} />
              <Tile
                href="/exchange"
                name={t.home.exchange}
                icon={<ReindeerIcon className={ICON} />}
                badge={boxesReady}
                label={boxesReady > 0 ? t.home.boxesReady(boxesReady) : undefined}
              />
              <Tile href="/box/new" name={t.home.box} icon={<MysteryIcon className={ICON} />} />
            </nav>
          </main>
        </div>
        <InstallBanner />
      </div>
    </div>
  );
}

const ICON = "w-full max-w-[92px] md:max-w-[124px]";

function Tile({ href, name, icon, badge = 0, label }: { href: string; name: string; icon: React.ReactNode; badge?: number; label?: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex min-w-0 flex-col items-center gap-2.5 rounded-2xl text-center text-sm leading-tight font-semibold hover:text-gold md:gap-3 md:text-base"
    >
      <span className="relative flex w-full max-w-[92px] justify-center md:max-w-[124px]">
        {icon}
        {badge > 0 && (
          <span className="absolute -top-[11px] -right-2 h-7 min-w-7 rounded-full border-[3px] border-wine-dark bg-[#e3263f] text-center text-sm leading-[22px] font-bold text-white md:-right-3 md:h-[34px] md:min-w-[34px] md:text-[17px] md:leading-7">
            {badge}
          </span>
        )}
      </span>
      <span>{name}</span>
    </Link>
  );
}
