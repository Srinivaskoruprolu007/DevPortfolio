export type Profile = {
  name: string;
  monogram: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  summary: string;
  about: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeViewUrl: string;
  resumeDownloadUrl: string;
};

export type EducationItem = {
  degree: string;
  school: string;
  year: string;
  description: string;
};

export type ExperienceRole = {
  title: string;
  period: string;
  current?: boolean;
  highlights: string[];
  stack?: string[];
};

export type ExperienceItem = {
  company: string;
  location: string;
  totalPeriod: string;
  summary: string;
  roles: ExperienceRole[];
};

export type SkillCategoryKey =
  | "frontend"
  | "backend"
  | "databases"
  | "devops"
  | "tools";

export type SkillItem = {
  name: string;
  level: number;
  icon?: string;
  core?: boolean;
  invertDark?: boolean;
};

export type SkillCategory = {
  key: SkillCategoryKey;
  index: string;
  title: string;
  items: SkillItem[];
};

export type SkillsMap = Record<SkillCategoryKey, SkillItem[]>;

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  title: string;
  eyebrow: string;
  impact: string;
  description: string;
  achievements: string[];
  tags: string[];
  image?: string;
  imageAlt: string;
  github?: string;
  demo?: string;
  demoLabel?: string;
  featured?: boolean;
  status?: string;
  overview?: string;
  problem?: string;
  solution?: string;
  technicalApproach?: string;
  architectureDecisions?: string[];
  keyFeatures?: string[];
  challenges?: string[];
  screenshots?: ProjectScreenshot[];
  learnings?: string[];
};

export type Testimonial = {
  name: string;
  role: string;
  content: string;
  rating: number;
};
