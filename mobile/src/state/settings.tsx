import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import i18n, { type SupportedLanguage } from "../i18n/i18n";

type SettingsState = {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  anonymousMode: boolean;
  setAnonymousMode: (value: boolean) => void;
};

const SettingsContext = createContext<SettingsState | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>(
    (i18n.language as SupportedLanguage) || "ne"
  );
  const [anonymousMode, setAnonymousMode] = useState<boolean>(true);

  const setLanguage = useCallback((lang: SupportedLanguage) => {
    setLanguageState(lang);
    void i18n.changeLanguage(lang);
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, anonymousMode, setAnonymousMode }),
    [anonymousMode, language, setLanguage]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}

