"use client";

import { NextIntlClientProvider } from "next-intl";
import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import fr from "../messages/fr.json";
import en from "../messages/en.json";

type Language = "fr" | "en";
type Messages = typeof fr;
type TranslationKey = keyof Messages;

const messages: Record<Language, Messages> = { fr, en };
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (key: TranslationKey) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("strategix-language-change", onChange);
      return () => window.removeEventListener("strategix-language-change", onChange);
    },
    () => window.localStorage.getItem("strategix-language") === "en" ? "en" : "fr",
    () => "fr",
  ) as Language;

  function setLanguage(nextLanguage: Language) {
    window.localStorage.setItem("strategix-language", nextLanguage);
    document.documentElement.lang = nextLanguage;
    window.dispatchEvent(new Event("strategix-language-change"));
  }

  const activeMessages = messages[language];
  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (key) => activeMessages[key],
  }), [activeMessages, language]);

  return <NextIntlClientProvider locale={language} messages={activeMessages}>
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  </NextIntlClientProvider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
