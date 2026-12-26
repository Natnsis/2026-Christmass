import { am } from "./am";
import { en, type Dictionary } from "./en";

export type Locale = "en" | "am";
export const LOCALE_COOKIE = "lang";

const dictionaries: Record<Locale, Dictionary> = { en, am };

export const toLocale = (value: string | undefined): Locale => (value === "am" ? "am" : "en");
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
