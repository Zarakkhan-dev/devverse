'use client';

import { useEffect, useState } from 'react';
import { FolderOpen, MessageSquare, Briefcase, Users, TrendingUp, Calendar } from 'lucide-react';
import { DashboardStats } from '@/types';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    totalTestimonials: 0,
    totalMessages: 0,
    totalJobs: 0,
    totalApplications: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [projectsRes, testimonialsRes, contactsRes, jobsRes, applicationsRes] = await Promise.all([
        fetch('/api/projects', { credentials: 'include' }),
        fetch('/api/testimonials', { credentials: 'include' }),
        fetch('/api/contact', { credentials: 'include' }),
        fetch('/api/jobs', { credentials: 'include' }),
        fetch('/api/applications', { credentials: 'include' }),
      ]);

      const [projects, testimonials, contacts, jobs, applications] = await Promise.all([
        projectsRes.json(),
        testimonialsRes.json(),
        contactsRes.json(),
        jobsRes.json(),
        applicationsRes.json(),
      ]);

      setStats({
        totalProjects: projects.projects?.length || 0,
        totalTestimonials: testimonials.testimonials?.length || 0,
        totalMessages: contacts.contacts?.length || 0,
        totalJobs: jobs.jobs?.length || 0,
        totalApplications: applications.applications?.length || 0,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      icon: FolderOpen,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/20',
      textColor: 'text-purple-400',
    },
    {
      title: 'Testimonials',
      value: stats.totalTestimonials,
      icon: MessageSquare,
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-500/20',
      textColor: 'text-pink-400',
    },
    {
      title: 'Job Posts',
      value: stats.totalJobs,
      icon: Briefcase,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/20',
      textColor: 'text-blue-400',
    },
    {
      title: 'Applications',
      value: stats.totalApplications,
      icon: Users,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/20',
      textColor: 'text-green-400',
    },
    {
      title: 'Messages',
      value: stats.totalMessages,
      icon: MessageSquare,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/20',
      textColor: 'text-orange-400',
    },
  ];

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
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back! Here&apos;s an overview of your content.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-6 rounded-2xl glass hover-glow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.title}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl glass">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-400" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                <FolderOpen className="w-5 h-5 text-purple-400" />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">New project added</p>
                <p className="text-gray-400 text-xs">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">New application received</p>
                <p className="text-gray-400 text-xs">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-orange-400" />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">New contact message</p>
                <p className="text-gray-400 text-xs">6 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl glass">
          <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="/admin/projects"
              className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center"
            >
              <FolderOpen className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <span className="text-white text-sm font-medium">Add Project</span>
            </a>
            <a
              href="/admin/jobs"
              className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center"
            >
              <Briefcase className="w-8 h-8 text-pink-400 mx-auto mb-2" />
              <span className="text-white text-sm font-medium">Post Job</span>
            </a>
            <a
              href="/admin/testimonials"
              className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center"
            >
              <MessageSquare className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <span className="text-white text-sm font-medium">Add Testimonial</span>
            </a>
            <a
              href="/"
              target="_blank"
              className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center"
            >
              <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <span className="text-white text-sm font-medium">View Website</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
