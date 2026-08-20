export interface Application {
  id: number;
  user_id: number;
  job_id: number;
  status: string;
  cover_letter?: string;
  applied_at: string;
  updated_at: string;
}

export interface ApplicationCreate {
  job_id: number;
  cover_letter?: string;
}
