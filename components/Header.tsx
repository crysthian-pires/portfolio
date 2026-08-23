"use client";

import { useLanguage } from "@/context/LanguageContext";
import { BR, US } from "country-flag-icons/react/3x2";

export default function Header() {
  const { language, t, toggleLanguage } = useLanguage();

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
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/85 backdrop-blur-md text-foreground">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3.5">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
          className="font-mono text-sm text-foreground-strong hover:text-accent transition-colors"
        >
          <span className="text-accent">~/</span>crysthian
        </a>

        <nav className="hidden gap-6 font-mono text-xs md:flex">
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, "about")}
            className="text-foreground-muted hover:text-accent transition-colors"
          >
            {t.nav.about}
          </a>
          <a
            href="#stack"
            onClick={(e) => handleNavClick(e, "stack")}
            className="text-foreground-muted hover:text-accent transition-colors"
          >
            {t.nav.stack}
          </a>
          <a
            href="#projetos"
            onClick={(e) => handleNavClick(e, "projetos")}
            className="text-foreground-muted hover:text-accent transition-colors"
          >
            {t.nav.projects}
          </a>
          <a
            href="#experiencia"
            onClick={(e) => handleNavClick(e, "experiencia")}
            className="text-foreground-muted hover:text-accent transition-colors"
          >
            {t.nav.experience}
          </a>
          <a
            href="#formacao"
            onClick={(e) => handleNavClick(e, "formacao")}
            className="text-foreground-muted hover:text-accent transition-colors"
          >
            {t.nav.education}
          </a>
          <a
            href="#contato"
            onClick={(e) => handleNavClick(e, "contato")}
            className="text-foreground-muted hover:text-accent transition-colors"
          >
            {t.nav.contact}
          </a>
        </nav>

        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 font-mono text-xs text-foreground-muted hover:text-accent transition-colors"
        >
          {language === "pt" ? (
            <BR title="Português" className="w-6 h-4 rounded-sm" />
          ) : (
            <US title="English" className="w-6 h-4 rounded-sm" />
          )}
          {language.toUpperCase()}
        </button>
      </div>
    </header>
  );
}
