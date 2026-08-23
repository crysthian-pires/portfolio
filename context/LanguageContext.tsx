"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { Language, translations } from "@/lib/i18n/translations";

type LanguageContextType = {
  language: Language;
  t: typeof translations.pt;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("language-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("language-change", callback);
  };
}

function getSnapshot(): Language {
  const saved = localStorage.getItem("language");
  return saved === "pt" || saved === "en" ? saved : "pt";
}

function getServerSnapshot(): Language {
  return "pt";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  function toggleLanguage() {
    const next = language === "pt" ? "en" : "pt";
    localStorage.setItem("language", next);
    window.dispatchEvent(new Event("language-change"));
  }

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error(
      "useLanguage precisa ser usado dentro de um LanguageProvider",
    );
  }
  return context;
}
