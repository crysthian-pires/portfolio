"use client";

import { Mail } from "lucide-react";
import Section from "./Section";
import { contact } from "@/data/contact";
import { useLanguage } from "@/context/LanguageContext";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const { t, language } = useLanguage();

  const links = [
    {
      label: t.contact.emailLabel,
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "github",
      value: contact.github.replace("https://", ""),
      href: contact.github,
      icon: SiGithub,
      external: true,
    },
    {
      label: "linkedin",
      value: contact.linkedin.replace("https://www.", "").replace(/\/$/, ""),
      href: contact.linkedin,
      icon: FaLinkedin,
      external: true,
    },
  ];

  return (
    <Section id="contato" command="cat contact.txt" title={t.nav.contact}>
      <p className="mb-6 max-w-xl font-mono text-sm leading-relaxed text-foreground-muted">
        {contact.message[language]}
      </p>

      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className="group flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3 font-mono transition-colors hover:border-accent/60"
            >
              <link.icon
                className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:scale-110"
                aria-hidden="true"
              />
              <span className="w-20 shrink-0 text-xs text-foreground-muted">
                {link.label}
              </span>
              <span className="truncate text-sm text-foreground transition-colors group-hover:text-accent">
                {link.value}
              </span>
              <span className="ml-auto text-muted-foreground">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
