import { Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { useQuery } from '@tanstack/react-query';
import { Job } from '../types/job';

export default function Home() {
  const { data: jobs, isLoading } = useQuery({
    queryKey: ['featured-jobs'],
    queryFn: () => jobService.getJobs({ limit: 6 }),
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Job</h1>
          <p className="text-xl mb-8">AI-powered job matching to help you find the perfect role</p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/jobs"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100"
            >
              Browse Jobs
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Matching</h3>
              <p className="text-gray-600">
                Our intelligent system matches your resume with job descriptions to find the best fit.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">📄</div>
              <h3 className="text-xl font-semibold mb-2">Smart Resume Parsing</h3>
              <p className="text-gray-600">
                Upload your resume and let AI extract your skills, experience, and education automatically.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">Personalized Recommendations</h3>
              <p className="text-gray-600">
                Get job recommendations tailored to your profile and career goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Jobs</h2>
          {isLoading ? (
            <div className="text-center">Loading jobs...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs?.map((job: Job) => (
                <div key={job.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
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
                  <Link
                    to={`/jobs/${job.id}`}
                    className="text-primary hover:underline font-semibold"
                  >
                    View Details →
                  </Link>
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link
              to="/jobs"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Job Search?</h2>
          <p className="text-xl mb-8">Join thousands of job seekers finding their dream jobs</p>
          <Link
            to="/register"
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90"
          >
            Create Account
          </Link>
        </div>
      </section>
    </div>
  );
}
