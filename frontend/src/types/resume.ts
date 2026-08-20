export interface Resume {
  id: number;
  user_id: number;
  file_name: string;
  file_path: string;
  file_size?: number;
  uploaded_at: string;
}

export interface ResumeParsedData {
  personal_info?: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
  };
  skills?: Array<{
    name: string;
    proficiency?: string;
  }>;
  education?: Array<{
    institution: string;
    degree: string;
    field_of_study?: string;
    start_date?: string;
    end_date?: string;
    gpa?: number;
  }>;
  experience?: Array<{
    company: string;
    position: string;
    start_date?: string;
    end_date?: string;
    description?: string;
  }>;
  projects?: Array<{
    name: string;
    description?: string;
    technologies?: string[];
  }>;
}
