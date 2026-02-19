import { es } from "@/dictionaries/es";
import { en } from "@/dictionaries/en";
import { Locale } from "./i18n";

const dictionaries = {
  es,
  en,
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
