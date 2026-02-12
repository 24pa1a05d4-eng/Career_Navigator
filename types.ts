
export enum UserLanguage {
  ENGLISH = 'English',
  HINDI = 'Hindi',
  TELUGU = 'Telugu'
}

export interface CareerFormData {
  currentClass: string;
  stream: string;
  interests: string[];
  budget: 'Low' | 'Medium' | 'High';
  location: 'Rural' | 'Urban';
  language: UserLanguage;
  timeline: 'Early Job' | 'Long-term Study';
  skills: string;
  isConfused: boolean;
}

export interface RoadmapStep {
  step: string;
  description: string;
}

export interface CareerPath {
  path_name: string;
  description: string;
  suitable_for: string;
  duration: string;
  cost_estimate: string;
  required_exams: string[];
  roadmap_steps: string[];
  skills_needed: string[];
  scholarships: string[];
  job_roles: string[];
  salary_range: string;
  risk_level: string;
  backup_options: string[];
}

export interface AIResponse {
  paths: CareerPath[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  language: UserLanguage;
}
