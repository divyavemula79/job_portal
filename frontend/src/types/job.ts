export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  job_type: string;
  description: string;
  requirements?: string;
  salary_min?: number;
  salary_max?: number;
  skills_required?: string[];
  experience_level?: string;
  status: string;
  posted_by?: number;
  created_at: string;
}

export interface JobCreate {
  title: string;
  company: string;
  location: string;
  job_type: string;
  description: string;
  requirements?: string;
  salary_min?: number;
  salary_max?: number;
  skills_required?: string[];
  experience_level?: string;
}
