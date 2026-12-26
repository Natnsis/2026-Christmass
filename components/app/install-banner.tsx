"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useText } from "./i18n";

type InstallPrompt = Event & { prompt: () => Promise<unknown> };

const noChanges = () => () => {};
const isInstalled = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;
const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);

/** Shown only where installing can work: browsers that offer it, and iPhones. */
export function InstallBanner() {
  const t = useText();
  const installed = useSyncExternalStore(noChanges, isInstalled, () => true);
  const ios = useSyncExternalStore(noChanges, isIos, () => false);
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    const offer = (e: Event) => {
      e.preventDefault();
      setPrompt(e as InstallPrompt);
    };
    const done = () => setPrompt(null);
    window.addEventListener("beforeinstallprompt", offer);
    window.addEventListener("appinstalled", done);
    return () => {
      window.removeEventListener("beforeinstallprompt", offer);
      window.removeEventListener("appinstalled", done);
    };
  }, []);

  if (installed || (!prompt && !ios)) return null;

  return (
    <div className="flex items-center gap-3.5 rounded-[22px] bg-cream py-3.5 pr-3.5 pl-[18px] text-ink md:gap-5 md:rounded-[26px] md:py-[18px] md:pr-[18px] md:pl-7">
      <p className="flex-1 text-[15px] leading-[1.35] md:text-[17px]">
        <span className="md:hidden">
          <strong>{t.install.phoneTitle}</strong> {prompt ? t.install.phoneText : t.install.ios}
        </span>
        <span className="hidden md:inline">
          <strong>{t.install.computerTitle}</strong> {prompt ? t.install.computerText : t.install.ios}
        </span>
      </p>
      {prompt && (
        <button
          type="button"
          onClick={async () => {
            await prompt.prompt();
            setPrompt(null); // A prompt can be used only once.
          }}
          className="h-12 rounded-2xl bg-wine px-5 text-[15px] font-bold text-white md:h-[52px] md:px-[26px] md:text-base"
        >
          {t.install.button}
        </button>
      )}
    </div>
  );
}
