"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const { language, t, toggleLanguage } = useLanguage();

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  }

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const headerOffset = 96;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top: targetPosition, behavior: "smooth" });
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 mx-4 mt-4 rounded-full bg-neutral-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="text-lg font-bold">Crysthian Pires</div>

        <nav className="hidden gap-8 text-sm md:flex">
          <a
            href="#experiencia"
            onClick={(e) => handleNavClick(e, "experiencia")}
            className="hover:text-neutral-300"
          >
            {t.nav.experience}
          </a>
          <a
            href="#formacao"
            onClick={(e) => handleNavClick(e, "formacao")}
            className="hover:text-neutral-300"
          >
            {t.nav.education}
          </a>
          <a
            href="#contato"
            onClick={(e) => handleNavClick(e, "contato")}
            className="hover:text-neutral-300"
          >
            {t.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <button onClick={toggleTheme} className="hover:text-neutral-300">
            {isDark ? "☀️" : "🌙"}
          </button>
          <button onClick={toggleLanguage} className="hover:text-neutral-300">
            {language.toUpperCase()}
          </button>
        </div>
      </div>
    </header>
  );
}
