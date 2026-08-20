import api from './api';
import { Resume, ResumeParsedData } from '../types/resume';

export const resumeService = {
  async uploadResume(file: File): Promise<Resume> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post<Resume>('/api/resumes/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  async getMyResumes(): Promise<Resume[]> {
    const response = await api.get<Resume[]>('/api/resumes/me');
    return response.data;
  },

  async getResume(id: number): Promise<Resume> {
    const response = await api.get<Resume>(`/api/resumes/${id}`);
    return response.data;
  },

  async getParsedResume(id: number): Promise<ResumeParsedData> {
    const response = await api.get<ResumeParsedData>(`/api/resumes/${id}/parsed`);
    return response.data;
  },

  async deleteResume(id: number): Promise<void> {
    await api.delete(`/api/resumes/${id}`);
  },
};
