import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import api from '../../services/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  const { data: analytics } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: () => api.get('/api/admin/analytics').then(res => res.data),
  });

  const tabs = [
    { id: 'overview', label: 'Overview', path: '/admin' },
    { id: 'users', label: 'Users', path: '/admin/users' },
    { id: 'jobs', label: 'Jobs', path: '/admin/jobs' },
    { id: 'applications', label: 'Applications', path: '/admin/applications' },
  ];

  const currentTab = tabs.find(tab => location.pathname.includes(tab.id)) || tabs[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-gray-900 text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <Link to="/dashboard" className="text-gray-300 hover:text-white">
              Back to User Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                currentTab.id === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {currentTab.id === 'overview' && analytics && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-500 text-sm font-medium mb-2">Total Users</h3>
              <p className="text-3xl font-bold">{analytics.total_users}</p>
              <p className="text-green-600 text-sm mt-2">
                +{analytics.new_users_last_30_days} this month
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-500 text-sm font-medium mb-2">Total Jobs</h3>
              <p className="text-3xl font-bold">{analytics.total_jobs}</p>
              <p className="text-green-600 text-sm mt-2">
                +{analytics.new_jobs_last_30_days} this month
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-500 text-sm font-medium mb-2">Active Jobs</h3>
              <p className="text-3xl font-bold">{analytics.active_jobs}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-500 text-sm font-medium mb-2">Applications</h3>
              <p className="text-3xl font-bold">{analytics.total_applications}</p>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
