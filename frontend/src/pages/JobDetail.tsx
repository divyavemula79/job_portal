import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { jobService } from '../services/jobService';
import { Job } from '../types/job';
import api from '../services/api';

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: job, isLoading } = useQuery({
    queryKey: ['job', id],
    queryFn: () => jobService.getJob(Number(id)),
    enabled: !!id,
  });

  const applyMutation = useMutation({
    mutationFn: (coverLetter?: string) =>
      api.post('/api/applications', { job_id: Number(id), cover_letter }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      alert('Application submitted successfully!');
    },
    onError: (err: any) => {
      alert(err.response?.data?.detail || 'Failed to apply');
    },
  });

  const handleApply = () => {
    const coverLetter = prompt('Enter cover letter (optional):');
    applyMutation.mutate(coverLetter || undefined);
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!job) {
    return <div className="min-h-screen flex items-center justify-center">Job not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/jobs" className="text-primary hover:underline mb-4 inline-block">
          ← Back to Jobs
        </Link>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
          <p className="text-xl text-gray-600 mb-2">{job.company}</p>
          <p className="text-gray-500 mb-4">{job.location}</p>

          <div className="flex gap-2 mb-6 flex-wrap">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              {job.job_type}
            </span>
            {job.experience_level && (
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                {job.experience_level}
              </span>
            )}
          </div>

          {job.salary_min && job.salary_max && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Salary</h3>
              <p className="text-gray-600">
                ${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}
              </p>
            </div>
          )}

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-600 whitespace-pre-line">{job.description}</p>
          </div>

          {job.requirements && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Requirements</h3>
              <p className="text-gray-600 whitespace-pre-line">{job.requirements}</p>
            </div>
          )}

          {job.skills_required && job.skills_required.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Required Skills</h3>
              <div className="flex gap-2 flex-wrap">
                {job.skills_required.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleApply}
            disabled={applyMutation.isPending}
            className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 disabled:opacity-50"
          >
            {applyMutation.isPending ? 'Applying...' : 'Apply Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
