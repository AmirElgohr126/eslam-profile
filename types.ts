
export interface EducationItem {
  degree: string;
  institution: string;
  years: string;
  description?: string;
}

export interface ExperienceItem {
  role: string;
  period: string;
  description: string[];
  icon: React.ReactNode;
}

export interface Skill {
  name: string;
}

export interface Stat {
  label: string;
  value: string;
}
