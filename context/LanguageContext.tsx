"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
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

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt");

  useEffect(() => {
    const saved = localStorage.getItem("language");
    if (saved === "pt" || saved === "en") {
      setLanguage(saved);
    }
  }, []);

  function toggleLanguage() {
    const next = language === "pt" ? "en" : "pt";
    localStorage.setItem("language", next);
    setLanguage(next);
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
