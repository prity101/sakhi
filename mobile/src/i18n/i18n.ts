import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en } from "./resources/en";
import { ne } from "./resources/ne";

export const supportedLanguages = ["en", "ne"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

void i18n.use(initReactI18next).init({
  resources: { en, ne },
  lng: "ne",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;

