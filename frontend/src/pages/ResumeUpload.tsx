import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { resumeService } from '../services/resumeService';
import { Resume, ResumeParsedData } from '../types/resume';

export default function ResumeUpload() {
  const queryClient = useQueryClient();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const { data: resumes, isLoading } = useQuery({
    queryKey: ['resumes'],
    queryFn: () => resumeService.getMyResumes(),
  });

  const uploadMutation = useMutation({
    mutationFn: (file: File) => resumeService.uploadResume(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      setSelectedFile(null);
      alert('Resume uploaded successfully!');
    },
    onError: (err: any) => {
      alert(err.response?.data?.detail || 'Failed to upload resume');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => resumeService.deleteResume(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      uploadMutation.mutate(selectedFile);
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this resume?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Resume Management</h1>

        {/* Upload Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Upload New Resume</h2>
          <div className="space-y-4">
            <div>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
              <p className="text-sm text-gray-500 mt-1">Accepted formats: PDF, DOCX</p>
            </div>
            <button
              onClick={handleUpload}
              disabled={!selectedFile || uploadMutation.isPending}
              className="px-6 py-2 bg-primary text-white rounded hover:bg-primary/90 disabled:opacity-50"
            >
              {uploadMutation.isPending ? 'Uploading...' : 'Upload Resume'}
            </button>
          </div>
        </div>

        {/* Existing Resumes */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">My Resumes</h2>
          {isLoading ? (
            <div className="text-center py-4">Loading resumes...</div>
          ) : resumes && resumes.length > 0 ? (
            <div className="space-y-4">
              {resumes.map((resume: Resume) => (
                <div key={resume.id} className="p-4 bg-gray-50 rounded flex justify-between items-center">
                  <div>
                    <p className="font-medium">{resume.file_name}</p>
                    <p className="text-sm text-gray-500">
                      Uploaded: {new Date(resume.uploaded_at).toLocaleDateString()}
                    </p>
                    {resume.file_size && (
                      <p className="text-sm text-gray-500">
                        Size: {(resume.file_size / 1024).toFixed(2)} KB
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => alert('View parsed data feature coming soon')}
                      className="px-4 py-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200"
                    >
                      View Parsed
                    </button>
                    <button
                      onClick={() => handleDelete(resume.id)}
                      className="px-4 py-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No resumes uploaded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
