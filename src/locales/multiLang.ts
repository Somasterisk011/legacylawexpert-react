import en, { type LocaleType } from "./en";
import hi from "./hi";
import od from "./od";
import bn from "./bn";
import te from "./te";
import ta from "./ta";

export type Language = "en" | "hi" | "od" | "bn" | "te" | "ta";

const locales: Record<Language, LocaleType> = {
  en,
  hi,
  od,
  bn,
  te,
  ta,
};

export default locales;
