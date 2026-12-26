"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext } from "react";
import { getDictionary, LOCALE_COOKIE, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export function useText() {
  return getDictionary(useContext(LocaleContext));
}

export function LanguageSwitch() {
  const locale = useContext(LocaleContext);
  const router = useRouter();
  const other = locale === "en" ? "am" : "en";

  return (
    <button
      type="button"
      lang={other}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
        router.refresh();
      }}
      className="h-11 rounded-2xl bg-wine-dark px-5 text-[15px] font-semibold text-sand"
    >
      {other === "am" ? "አማርኛ" : "English"}
    </button>
  );
}
