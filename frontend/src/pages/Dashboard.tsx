import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Application } from '../types/application';
import { Job } from '../types/job';

export default function Dashboard() {
  const { data: applications } = useQuery({
    queryKey: ['applications'],
    queryFn: () => api.get('/api/applications').then(res => res.data),
  });

  const { data: savedJobs } = useQuery({
    queryKey: ['saved-jobs'],
    queryFn: () => api.get('/api/saved-jobs').then(res => res.data),
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Applications Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">My Applications</h2>
              <Link to="/applications" className="text-primary hover:underline text-sm">
                View All
              </Link>
            </div>
            {applications && applications.length > 0 ? (
              <div className="space-y-3">
                {applications.slice(0, 3).map((app: Application) => (
                  <div key={app.id} className="p-3 bg-gray-50 rounded">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Job #{app.job_id}</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          app.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : app.status === 'accepted'
                            ? 'bg-green-100 text-green-800'
                            : app.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {app.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Applied: {new Date(app.applied_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No applications yet.</p>
            )}
          </div>

          {/* Saved Jobs Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Saved Jobs</h2>
              <Link to="/saved-jobs" className="text-primary hover:underline text-sm">
                View All
              </Link>
            </div>
            {savedJobs && savedJobs.length > 0 ? (
              <div className="space-y-3">
                {savedJobs.slice(0, 3).map((job: Job) => (
                  <div key={job.id} className="p-3 bg-gray-50 rounded">
                    <h3 className="font-medium">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.company}</p>
                    <p className="text-sm text-gray-500">{job.location}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No saved jobs yet.</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              to="/jobs"
              className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition text-center"
            >
              <div className="text-2xl mb-2">🔍</div>
              <div className="font-medium">Browse Jobs</div>
            </Link>
            <Link
              to="/resume-upload"
              className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition text-center"
            >
              <div className="text-2xl mb-2">📄</div>
              <div className="font-medium">Upload Resume</div>
            </Link>
            <Link
              to="/profile"
              className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition text-center"
            >
              <div className="text-2xl mb-2">👤</div>
              <div className="font-medium">Update Profile</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
