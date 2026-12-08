"use client";

import { useLanguage } from "@/component/language-provider";

export default function LanguageSelector({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div className={`language-selector language-selector-${tone}`} role="group" aria-label="Choisir la langue">
      {(["fr", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          className={language === code ? "language-option language-option-active" : "language-option"}
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
