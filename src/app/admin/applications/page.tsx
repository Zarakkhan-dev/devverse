'use client';

import { useEffect, useState } from 'react';
import { Trash2, Download, FileText, Mail, User } from 'lucide-react';
import { Application, Job } from '@/types';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await fetch('/api/applications');
      const data = await res.json();
      setApplications(data.applications || []);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this application?')) return;

    try {
      const res = await fetch(`/api/applications?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete application');
      await fetchApplications();
    } catch (error) {
      console.error('Failed to delete application:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Job Applications</h1>
        <p className="text-gray-400">View and manage job applications</p>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No applications yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="p-6 rounded-2xl glass">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{app.name}</h3>
                      <p className="text-sm text-gray-400 flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {app.email}
                      </p>
                    </div>
                  </div>

                  {app.jobId && (
                    <div className="mb-4">
                      <span className="text-sm text-gray-400">Applied for: </span>
                      <span className="text-white font-medium">{(app.jobId as Job).title}</span>
                    </div>
                  )}

                  {app.coverLetter && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-400 mb-1">Cover Letter:</p>
                      <p className="text-gray-300 text-sm">{app.coverLetter}</p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      Resume: {app.resume}
                    </span>
                    <span>
                      {new Date(app.createdAt).toLocaleDateString()} at{' '}
                      {new Date(app.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors"
                    title="Download Resume"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(app._id)}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
