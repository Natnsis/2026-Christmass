import type { Metadata } from "next";
import { Mountains_of_Christmas, Noto_Sans_Ethiopic, Noto_Serif_Ethiopic, Outfit } from "next/font/google";
import { cookies } from "next/headers";
import { LocaleProvider } from "@/components/app/i18n";
import { LOCALE_COOKIE, toLocale } from "@/lib/i18n";

const mountains = Mountains_of_Christmas({ weight: "700", subsets: ["latin"], variable: "--font-mountains" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
// Mountains of Christmas and Outfit have no Amharic letters.
const ethiopic = Noto_Sans_Ethiopic({ subsets: ["ethiopic"], variable: "--font-ethiopic", preload: false });
const ethiopicSerif = Noto_Serif_Ethiopic({
  weight: "700",
  subsets: ["ethiopic"],
  variable: "--font-ethiopic-serif",
  preload: false,
});

export const metadata: Metadata = {
  title: "Until Christmas",
  description: "A Christmas countdown, a gift exchange and mystery boxes.",
};

export default async function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = toLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  return (
    <div
      lang={locale}
      className={`${mountains.variable} ${outfit.variable} ${ethiopic.variable} ${ethiopicSerif.variable} app-root font-body`}
    >
      <LocaleProvider locale={locale}>{children}</LocaleProvider>
    </div>
  );
}
