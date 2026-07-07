'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogOut, RefreshCw, FolderOpen, MessageSquare, Briefcase, Users, Star, TrendingUp, Clock, ArrowUp, ArrowDown } from 'lucide-react';

interface DashboardStats {
  totalProjects: number;
  totalTestimonials: number;
  totalMessages: number;
  totalJobs: number;
  totalApplications: number;
}

interface TimestampedData {
  value: number;
  time: string;
  change: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    totalTestimonials: 0,
    totalMessages: 0,
    totalJobs: 0,
    totalApplications: 0,
  });
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [prevStats, setPrevStats] = useState<DashboardStats | null>(null);
  const [history, setHistory] = useState<number[]>([]);

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (!res.ok) { router.push('/login'); return; }
      const data = await res.json();
      setUser(data.user);
    } catch { router.push('/login'); }
  }, [router]);

  const fetchStats = useCallback(async () => {
    try {
      const [projectsRes, testimonialsRes, contactsRes, jobsRes, applicationsRes] = await Promise.all([
        fetch('/api/projects', { credentials: 'include' }),
        fetch('/api/testimonials', { credentials: 'include' }),
        fetch('/api/contact', { credentials: 'include' }),
        fetch('/api/jobs', { credentials: 'include' }),
        fetch('/api/applications', { credentials: 'include' }),
      ]);

      const [projects, testimonials, contacts, jobs, applications] = await Promise.all([
        projectsRes.json(), testimonialsRes.json(), contactsRes.json(),
        jobsRes.json(), applicationsRes.json(),
      ]);

      const newStats = {
        totalProjects: projects.projects?.length || 0,
        totalTestimonials: testimonials.testimonials?.length || 0,
        totalMessages: contacts.contacts?.length || 0,
        totalJobs: jobs.jobs?.length || 0,
        totalApplications: applications.applications?.length || 0,
      };

      setPrevStats(stats);
      setStats(newStats);
      setLastUpdated(new Date());

      const total = Object.values(newStats).reduce((a, b) => a + b, 0);
      setHistory((h) => [...h.slice(-19), total]);
    } catch (e) { console.error('Fetch error:', e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchUser(); }, [fetchUser]);
  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  const getChange = (current: number, key: keyof DashboardStats) => {
    if (!prevStats) return 0;
    const prev = prevStats[key];
    if (prev === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - prev) / prev) * 100);
  };

  const cardConfig = [
    { key: 'totalProjects' as keyof DashboardStats, label: 'Projects', value: stats.totalProjects, icon: FolderOpen, color: '#0EA5E9', bg: '#0EA5E910' },
    { key: 'totalTestimonials' as keyof DashboardStats, label: 'Testimonials', value: stats.totalTestimonials, icon: Star, color: '#10B981', bg: '#10B98110' },
    { key: 'totalJobs' as keyof DashboardStats, label: 'Job Posts', value: stats.totalJobs, icon: Briefcase, color: '#8B5CF6', bg: '#8B5CF610' },
    { key: 'totalApplications' as keyof DashboardStats, label: 'Applications', value: stats.totalApplications, icon: Users, color: '#F59E0B', bg: '#F59E0B10' },
    { key: 'totalMessages' as keyof DashboardStats, label: 'Messages', value: stats.totalMessages, icon: MessageSquare, color: '#EC4899', bg: '#EC489910' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
        <motion.div
          className="w-8 h-8 rounded-full border-2 border-[var(--accent)] border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Top bar */}
      <div className="border-b border-[var(--border)]/20 bg-[var(--bg-glass)]/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-sm font-bold text-white shadow-md">
              D
            </div>
            <span className="text-sm font-semibold text-[var(--text-primary)]">Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <motion.button
              onClick={fetchStats}
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="p-2 rounded-lg border border-[var(--border)]/20 text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
            </motion.button>
            <span className="text-xs text-[var(--text-muted)] hidden sm:block">{user?.email}</span>
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border)]/20 text-[var(--text-muted)] hover:text-red-400 hover:border-red-400/30 transition-all text-xs font-medium"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </motion.button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">Overview</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <motion.div
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 px-3 py-1.5 rounded-lg"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Live
          </motion.div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {cardConfig.map((card, i) => {
            const Icon = card.icon;
            const change = getChange(card.value, card.key);
            return (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-[var(--border)]/20 p-5 hover:shadow-lg hover:shadow-black/5 transition-all"
                style={{ background: card.bg }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${card.color}15` }}>
                    <Icon className="w-5 h-5" style={{ color: card.color }} />
                  </div>
                  <motion.div
                    key={card.value}
                    initial={{ scale: 1.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-0.5 text-xs font-medium"
                    style={{ color: change >= 0 ? '#10B981' : '#EF4444' }}
                  >
                    {change >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                    {Math.abs(change)}%
                  </motion.div>
                </div>
                <motion.div
                  className="text-2xl font-bold text-[var(--text-primary)] mb-1"
                  key={card.value}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                >
                  {card.value}
                </motion.div>
                <div className="text-xs text-[var(--text-muted)]">{card.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Mini chart */}
          <div className="lg:col-span-2 rounded-2xl border border-[var(--border)]/20 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[var(--accent)]" />
                Total Activity
              </h2>
              <span className="text-[10px] text-[var(--text-muted)]">Last 20 polls</span>
            </div>
            <div className="flex items-end gap-2 h-32">
              {history.map((val, i) => {
                const max = Math.max(...history, 1);
                const height = (val / max) * 100;
                return (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{
                      background: i === history.length - 1
                        ? 'linear-gradient(180deg, var(--accent), var(--accent)60)'
                        : 'linear-gradient(180deg, var(--accent), var(--accent)30)',
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.3 }}
                  />
                );
              })}
            </div>
          </div>

          {/* Quick info */}
          <div className="rounded-2xl border border-[var(--border)]/20 p-6">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[var(--accent)]" />
              Session Info
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-[var(--border)]/10">
                <span className="text-xs text-[var(--text-muted)]">Status</span>
                <span className="text-xs font-medium text-green-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Authenticated
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[var(--border)]/10">
                <span className="text-xs text-[var(--text-muted)]">Account</span>
                <span className="text-xs font-medium text-[var(--text-primary)]">{user?.email}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[var(--border)]/10">
                <span className="text-xs text-[var(--text-muted)]">Data refresh</span>
                <span className="text-xs font-medium text-[var(--text-primary)]">Every 5s</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs text-[var(--text-muted)]">Total items</span>
                <span className="text-xs font-bold text-[var(--accent)]">{Object.values(stats).reduce((a, b) => a + b, 0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
