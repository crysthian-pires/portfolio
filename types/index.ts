export interface Client {
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  category: string;
  role: string;
  startYear: number;
  startMonth?: number;
  endYear: number | null;
  endMonth?: number;
  clients?: Client[];
  skills?: string[];
}

export interface CourseItem {
  institution: string;
  course: string;
  hours: number;
  completionMonth: number;
  completionYear: number;
}

export interface EducationItem {
  institution: string;
  course: string;
  startYear: number;
  endYear: number | null;
}
