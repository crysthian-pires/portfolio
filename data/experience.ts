import { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    company: "Nexus",
    category: "Projetos & Freelances",
    role: "Projeto pessoal em construção — código aberto pra recrutadores explorarem",
    startYear: 2026,
    endYear: null,
    skills: ["java", "nextjs", "mysql"],
  },
  {
    company: "Elevation.com.br",
    category: "Projetos & Freelances",
    role: "Desenvolvimento de site institucional",
    startYear: 2024,
    endYear: null,
    skills: ["html5", "javascript"],
  },
  {
    company: "Automação Windows",
    category: "Projetos & Freelances",
    role: "Automação de tarefas desktop e web",
    startYear: 2025,
    endYear: 2026,
    skills: ["python", "selenium"],
  },
  {
    company: "QWA Soluções em TI",
    category: "QWA - Quality With Assurance",
    role: "Analista de Desenvolvimento JR",
    startYear: 2022,
    startMonth: 5,
    endYear: 2024,
    endMonth: 1,
    clients: [
      {
        name: "Chronos (projeto próprio QWA)",
        skills: ["java", "angular", "mysql"],
      },
      {
        name: "Safra",
        skills: ["python", "mongodb", "amazons3", "apachekafka"],
      },
      { name: "Sinqia", skills: ["jsf", "microsoftsqlserver", "java"] },
      {
        name: "Porto Seguro",
        skills: ["cypress", "javascript", "java", "python", "mysql"],
      },
      { name: "Mentorado", skills: ["java", "mysql"] },
    ],
  },
];
