import api from './api';
import { Job, JobCreate } from '../types/job';

export const jobService = {
  async getJobs(params?: {
    skip?: number;
    limit?: number;
    search?: string;
    location?: string;
    job_type?: string;
    experience_level?: string;
    skills?: string;
  }): Promise<Job[]> {
    const response = await api.get<Job[]>('/api/jobs', { params });
    return response.data;
  },

  async getJob(id: number): Promise<Job> {
    const response = await api.get<Job>(`/api/jobs/${id}`);
    return response.data;
  },

  async createJob(data: JobCreate): Promise<Job> {
    const response = await api.post<Job>('/api/jobs', data);
    return response.data;
  },

  async updateJob(id: number, data: Partial<JobCreate>): Promise<Job> {
    const response = await api.put<Job>(`/api/jobs/${id}`, data);
    return response.data;
  },

  async deleteJob(id: number): Promise<void> {
    await api.delete(`/api/jobs/${id}`);
  },
};
