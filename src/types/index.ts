export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  thumbnail: string;
  status?: string;
  isOngoing?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  type: string;
  description: string;
  contributions: string[];
  technologies: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  highlight?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

