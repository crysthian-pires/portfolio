export type Language = "pt" | "en";
type Translations = typeof pt;

const pt = {
  nav: {
    about: "sobre",
    stack: "stack",
    projects: "projetos",
    experience: "experiência",
    education: "formação",
    contact: "contato",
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
    title: "Experiência Profissional",
    current: "Atual",
  },
  contact: {
    emailLabel: "email:",
  },
};

const en = {
  nav: {
    about: "about",
    stack: "stack",
    projects: "projects",
    experience: "experience",
    education: "education",
    contact: "contact",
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
    title: "Professional Experience",
    current: "Present",
  },
  contact: {
    emailLabel: "email:",
  },
} satisfies Translations;

export const translations: Record<Language, Translations> = { pt, en };
