"use client";

import { useEffect, useId, useState } from "react";

type GoogleTranslateElementOptions = {
  pageLanguage: string;
  includedLanguages: string;
  layout: number;
};

type GoogleTranslateElementConstructor = {
  new (options: GoogleTranslateElementOptions, elementId: string): unknown;
  InlineLayout: { SIMPLE: number };
};

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: GoogleTranslateElementConstructor;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const SCRIPT_ID = "google-translate-script";
const TRANSLATE_READY_EVENT = "google-translate-ready";

function initializeGoogleTranslate() {
  const translate = window.google?.translate;
  if (!translate) return;

  document.querySelectorAll<HTMLElement>("[data-google-translate]").forEach((element) => {
    if (element.dataset.googleTranslateInitialized) return;

    new translate.TranslateElement(
      {
        pageLanguage: "fr",
        includedLanguages: "en,es,de,ar,fr",
        // default layout = a plain <select>, which we can style
        layout: 0,
      },
      element.id,
    );
    element.dataset.googleTranslateInitialized = "true";
  });
}

/** "Other languages" dropdown powered by Google Translate (used in the footer). */
export default function GoogleTranslate({ label = "Autres langues" }: { label?: string }) {
  const elementId = `google-translate-${useId().replace(/:/g, "")}`;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const handleReady = () => setReady(true);
    window.googleTranslateElementInit = () => {
      window.dispatchEvent(new Event(TRANSLATE_READY_EVENT));
    };
    window.addEventListener(TRANSLATE_READY_EVENT, handleReady);

    const existingScript = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (window.google?.translate) {
      window.queueMicrotask(() => window.dispatchEvent(new Event(TRANSLATE_READY_EVENT)));
    } else if (!existingScript) {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.head.appendChild(script);
    }

    return () => window.removeEventListener(TRANSLATE_READY_EVENT, handleReady);
  }, []);

  useEffect(() => {
    if (ready) initializeGoogleTranslate();
  }, [ready]);

  return (
    <div className="google-translate">
      <span className="google-translate-label">{label}</span>
      <div id={elementId} data-google-translate />
    </div>
  );
}
