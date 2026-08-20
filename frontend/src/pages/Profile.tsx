import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import { User, Skill, Education, Experience } from '../types/user';

export default function Profile() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('basic');

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => api.get('/api/users/me').then(res => res.data),
  });

  const { data: skills } = useQuery({
    queryKey: ['skills'],
    queryFn: () => api.get('/api/users/me/skills').then(res => res.data),
  });

  const { data: education } = useQuery({
    queryKey: ['education'],
    queryFn: () => api.get('/api/users/me/education').then(res => res.data),
  });

  const { data: experience } = useQuery({
    queryKey: ['experience'],
    queryFn: () => api.get('/api/users/me/experience').then(res => res.data),
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b">
          {['basic', 'skills', 'education', 'experience'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 ${
                activeTab === tab
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-600'
              } capitalize`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Basic Info Tab */}
        {activeTab === 'basic' && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  value={user?.first_name || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={user?.last_name || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
                />
              </div>
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Skills</h2>
            <div className="space-y-2">
              {skills?.map((skill: Skill) => (
                <div key={skill.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="font-medium">{skill.skill_name}</span>
                  <span className="text-sm text-gray-600">{skill.proficiency_level || 'Not specified'}</span>
                </div>
              ))}
              {skills?.length === 0 && <p className="text-gray-600">No skills added yet.</p>}
            </div>
          </div>
        )}

        {/* Education Tab */}
        {activeTab === 'education' && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Education</h2>
            <div className="space-y-4">
              {education?.map((edu: Education) => (
                <div key={edu.id} className="p-4 bg-gray-50 rounded">
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="text-gray-600">{edu.institution}</p>
                  {edu.field_of_study && <p className="text-gray-500">{edu.field_of_study}</p>}
                  {edu.gpa && <p className="text-gray-500">GPA: {edu.gpa}</p>}
                </div>
              ))}
              {education?.length === 0 && <p className="text-gray-600">No education added yet.</p>}
            </div>
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Work Experience</h2>
            <div className="space-y-4">
              {experience?.map((exp: Experience) => (
                <div key={exp.id} className="p-4 bg-gray-50 rounded">
                  <h3 className="font-semibold">{exp.position}</h3>
                  <p className="text-gray-600">{exp.company}</p>
                  {exp.description && <p className="text-gray-500 mt-2">{exp.description}</p>}
                </div>
              ))}
              {experience?.length === 0 && <p className="text-gray-600">No experience added yet.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
