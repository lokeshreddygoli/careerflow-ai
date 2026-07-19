export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";
export type ExperienceLevel = "Intern" | "Junior" | "Mid" | "Senior" | "Lead" | "Executive";
export type JobCategory =
  | "Engineering"
  | "AI"
  | "Frontend"
  | "Backend"
  | "Full Stack"
  | "DevOps"
  | "Cloud"
  | "Data Science"
  | "Cyber Security"
  | "UI/UX"
  | "Product"
  | "Marketing"
  | "Sales"
  | "HR"
  | "Finance";

export type SkillGroup =
  | "Frontend"
  | "Backend"
  | "Cloud / DevOps"
  | "Data / AI"
  | "Product / Design"
  | "Other";

export interface Job {
  id: string;
  title: string;
  company: string;
  companySlug: string;
  logo: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  location: string;
  experience: ExperienceLevel;
  type: JobType;
  skills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  postedAt: string;
  remote: boolean;
  category: JobCategory;
  applicants?: number;
  featured?: boolean;
}

export interface Company {
  slug: string;
  name: string;
  logo: string;
  banner: string;
  description: string;
  industry: string;
  employees: string;
  website: string;
  location: string;
  founded: string;
  benefits: string[];
  culture: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface LearningSuggestion {
  skill: string;
  reason: string;
  action: string;
}

export interface MatchResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendation: string;
  /** 0–100 confidence in the match given resume signal density */
  confidence: number;
  /** Holistic resume quality score */
  resumeScore: number;
  /** Alias of score for UI labeling */
  compatibilityScore: number;
  matchedByGroup: Partial<Record<SkillGroup, string[]>>;
  missingByGroup: Partial<Record<SkillGroup, string[]>>;
  learningSuggestions: LearningSuggestion[];
  missingExplanations: Record<string, string>;
}

export interface JobFilters {
  query: string;
  location: string;
  salaryMin: number;
  experience: ExperienceLevel | "All";
  category: JobCategory | "All";
  type: JobType | "All";
  remote: boolean | null;
  company: string;
  sort: "newest" | "salary" | "relevant";
}

export type ViewMode = "grid" | "list";
