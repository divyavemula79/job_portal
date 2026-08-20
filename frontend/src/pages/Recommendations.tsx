import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { Job } from '../types/job';

export default function Recommendations() {
  // For now, we'll use the regular jobs endpoint
  // In a full implementation, this would call a recommendations API endpoint
  const { data: jobs, isLoading } = useQuery({
    queryKey: ['recommendations'],
    queryFn: () => jobService.getJobs({ limit: 10 }),
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold mb-2">Personalized Recommendations</h1>
        <p className="text-gray-600 mb-8">
          Jobs recommended based on your profile and resume
        </p>

        {isLoading ? (
          <div className="text-center py-8">Loading recommendations...</div>
        ) : jobs && jobs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job: Job) => (
              <div key={job.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    AI Match
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{job.company}</p>
                <p className="text-gray-500 mb-4">{job.location}</p>
                <div className="flex gap-2 mb-4 flex-wrap">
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
                  <p className="text-gray-600 mb-4">
                    ${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}
                  </p>
                )}
                <Link
                  to={`/jobs/${job.id}`}
                  className="block w-full text-center px-4 py-2 bg-primary text-white rounded hover:bg-primary/90"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-600">
            <p className="mb-4">
              No recommendations available yet. Upload your resume to get personalized recommendations.
            </p>
            <Link
              to="/resume-upload"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Upload Resume
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
