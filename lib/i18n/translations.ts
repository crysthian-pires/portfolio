export type Language = "pt" | "en";
type Translations = typeof pt;

const pt = {
  nav: {
    experience: "Experiência",
    education: "Formação",
    contact: "Contato",
  },
  education: {
    graduated: "Formado",
    complementaryCourses: "Cursos Complementares",
    months: [
      "jan",
      "fev",
      "mar",
      "abr",
      "mai",
      "jun",
      "jul",
      "ago",
      "set",
      "out",
      "nov",
      "dez",
    ],
  },
  experience: {
    title: "Experiência Profissional em Projetos Práticos",
    current: "Atual",
  },
  contact: {
    emailLabel: "email:",
  },
};

const en = {
  nav: {
    experience: "Experience",
    education: "Education",
    contact: "Contact",
  },
  education: {
    graduated: "Graduated",
    complementaryCourses: "Complementary Courses",
    months: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
  },
  experience: {
    title: "Professional Experience in Practical Projects",
    current: "Present",
  },
  contact: {
    emailLabel: "email:",
  },
} satisfies Translations;

export const translations: Record<Language, Translations> = { pt, en };
