export type Localized<T> = {
  pt: T;
  en: T;
};

export interface Client {
  name: Localized<string>;
  skills: string[];
}

export interface ExperienceItem {
  company: Localized<string>;
  categoryKey: string;
  categoryLabel: Localized<string>;
  role: Localized<string>;
  startYear: number;
  startMonth?: number;
  endYear: number | null;
  endMonth?: number;
  clients?: Client[];
  skills?: string[];
}

export interface CourseItem {
  institution: string;
  course: Localized<string>;
  hours: number;
  completionMonth: number;
  completionYear: number;
}

export interface EducationItem {
  institution: string;
  course: Localized<string>;
  startYear: number;
  endYear: number | null;
}
