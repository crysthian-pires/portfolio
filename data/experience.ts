import { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    company: { pt: "Nexus", en: "Nexus" },
    categoryKey: "freelance",
    categoryLabel: {
      pt: "Projetos & Freelances",
      en: "Projects & Freelance Work",
    },
    role: {
      pt: "Projeto pessoal em construção — código aberto pra recrutadores explorarem",
      en: "Personal project in progress — open source for recruiters to explore",
    },
    startYear: 2026,
    endYear: null,
    skills: ["java", "nextjs", "mysql"],
  },
  {
    company: { pt: "Elevation.com.br", en: "Elevation.com.br" },
    categoryKey: "freelance",
    categoryLabel: {
      pt: "Projetos & Freelances",
      en: "Projects & Freelance Work",
    },
    role: {
      pt: "Desenvolvimento de site institucional",
      en: "Development of institutional website",
    },
    startYear: 2024,
    endYear: 2024,
    skills: ["html5", "javascript"],
  },
  {
    company: { pt: "Automação Windows", en: "Windows Automation" },
    categoryKey: "freelance",
    categoryLabel: {
      pt: "Projetos & Freelances",
      en: "Projects & Freelance Work",
    },
    role: {
      pt: "Automação de tarefas desktop e web",
      en: "Desktop and web task automation",
    },
    startYear: 2025,
    endYear: 2026,
    skills: ["python", "selenium"],
  },
  {
    company: { pt: "QWA Soluções em TI", en: "QWA Soluções em TI" },
    categoryKey: "qwa",
    categoryLabel: {
      pt: "QWA - Quality With Assurance",
      en: "QWA - Quality With Assurance",
    },
    role: { pt: "Analista de Desenvolvimento", en: "Software Developer" },
    startYear: 2022,
    startMonth: 5,
    endYear: 2024,
    endMonth: 1,
    clients: [
      {
        name: {
          pt: "Chronos (projeto próprio QWA)",
          en: "Chronos (QWA in-house project)",
        },
        skills: ["java", "angular", "mysql"],
      },
      {
        name: { pt: "Safra", en: "Safra" },
        skills: ["python", "mongodb", "amazons3", "apachekafka"],
      },
      {
        name: { pt: "Sinqia", en: "Sinqia" },
        skills: ["jsf", "microsoftsqlserver", "java"],
      },
      {
        name: { pt: "Porto Seguro", en: "Porto Seguro" },
        skills: ["cypress", "javascript", "java", "python", "mysql"],
      },
      {
        name: { pt: "Mentorado", en: "Mentee" },
        skills: ["java", "mysql"],
      },
    ],
  },
];
