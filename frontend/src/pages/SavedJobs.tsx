import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Job } from '../types/job';

export default function SavedJobs() {
  const queryClient = useQueryClient();

  const { data: jobs, isLoading } = useQuery({
    queryKey: ['saved-jobs'],
    queryFn: () => api.get('/api/saved-jobs').then(res => res.data),
  });

  const unsaveMutation = useMutation({
    mutationFn: (jobId: number) => api.delete(`/api/saved-jobs/${jobId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-jobs'] });
    },
  });

  const handleUnsave = (jobId: number) => {
    if (confirm('Are you sure you want to remove this job from saved?')) {
      unsaveMutation.mutate(jobId);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">Saved Jobs</h1>

        {isLoading ? (
          <div className="text-center py-8">Loading saved jobs...</div>
        ) : jobs && jobs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job: Job) => (
              <div key={job.id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                <p className="text-gray-600 mb-2">{job.company}</p>
                <p className="text-gray-500 mb-4">{job.location}</p>
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {job.job_type}
                  </span>
                  {job.experience_level && (
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      {job.experience_level}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/jobs/${job.id}`}
                    className="flex-1 text-center px-4 py-2 bg-primary text-white rounded hover:bg-primary/90"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => handleUnsave(job.id)}
                    className="px-4 py-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-600">
            <p className="mb-4">No saved jobs yet.</p>
            <Link
              to="/jobs"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Browse Jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
