export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  created_at: string;
}

export interface UserProfile {
  phone?: string;
  location?: string;
  bio?: string;
  linkedin_url?: string;
  github_url?: string;
}

export interface Skill {
  id: number;
  user_id: number;
  skill_name: string;
  proficiency_level?: string;
  created_at: string;
}

export interface Education {
  id: number;
  user_id: number;
  institution: string;
  degree: string;
  field_of_study?: string;
  start_date?: string;
  end_date?: string;
  gpa?: number;
  created_at: string;
}

export interface Experience {
  id: number;
  user_id: number;
  company: string;
  position: string;
  start_date?: string;
  end_date?: string;
  description?: string;
  created_at: string;
}
