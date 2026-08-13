"use client";

import { contact } from "@/data/contact";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t, language } = useLanguage();

  return (
    <section id="contato" className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h2 className="mb-6 text-2xl font-bold">{t.nav.contact}</h2>

      <p className="mb-8 text-foreground-muted">{contact.message[language]}</p>

      <p className="mb-8 text-sm text-foreground-muted">
        {t.contact.emailLabel}{" "}
        <a href={`mailto:${contact.email}`} className="underline">
          {contact.email}
        </a>
      </p>

      <div className="flex justify-center gap-4">
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-neutral-800 px-6 py-2 text-sm text-white hover:bg-neutral-700"
        >
          LinkedIn
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-neutral-800 px-6 py-2 text-sm text-white hover:bg-neutral-700"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
