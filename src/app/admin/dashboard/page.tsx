'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FolderOpen, MessageSquare, Briefcase, Users, Star,
  TrendingUp, Clock, ArrowUp, ArrowDown, RefreshCw, User, Quote, Mail, Tag, LogOut
} from 'lucide-react';

interface DashboardStats {
  totalProjects: number;
  totalTestimonials: number;
  totalMessages: number;
  totalJobs: number;
  totalApplications: number;
}

interface Testimonial {
  _id: string;
  name: string;
  feedback: string;
  rating: number;
  company?: string;
  createdAt: string;
}

interface Contact {
  _id: string;
  name: string;
  email: string;
  message: string;
  status: 'unread' | 'read';
  createdAt: string;
}

interface Service {
  _id: string;
  title: string;
  icon: string;
  features: string[];
}

const cardConfig = [
  { key: 'totalProjects' as keyof DashboardStats, label: 'Projects', icon: FolderOpen, color: '#0EA5E9' },
  { key: 'totalTestimonials' as keyof DashboardStats, label: 'Testimonials', icon: Star, color: '#10B981' },
  { key: 'totalJobs' as keyof DashboardStats, label: 'Job Posts', icon: Briefcase, color: '#8B5CF6' },
  { key: 'totalApplications' as keyof DashboardStats, label: 'Applications', icon: Users, color: '#F59E0B' },
  { key: 'totalMessages' as keyof DashboardStats, label: 'Messages', icon: MessageSquare, color: '#EC4899' },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0, totalTestimonials: 0, totalMessages: 0, totalJobs: 0, totalApplications: 0,
  });
  const [prevStats, setPrevStats] = useState<DashboardStats | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [loading, setLoading] = useState(true);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  const getChange = (current: number, key: keyof DashboardStats) => {
    if (!prevStats) return 0;
    const prev = prevStats[key];
    if (prev === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - prev) / prev) * 100);
  };

  const fetchAll = useCallback(async () => {
    try {
      const [projectsRes, testimonialsRes, contactsRes, jobsRes, applicationsRes, servicesRes] = await Promise.all([
        fetch('/api/projects'), fetch('/api/testimonials'), fetch('/api/contact'),
        fetch('/api/jobs'), fetch('/api/applications'), fetch('/api/services'),
      ]);

      const [projects, testimonialsData, contactsData, jobs, applications, servicesData] = await Promise.all([
        projectsRes.json(), testimonialsRes.json(), contactsRes.json(),
        jobsRes.json(), applicationsRes.json(), servicesRes.json(),
      ]);

      const newStats = {
        totalProjects: projects.projects?.length || 0,
        totalTestimonials: testimonialsData.testimonials?.length || 0,
        totalMessages: contactsData.contacts?.length || 0,
        totalJobs: jobs.jobs?.length || 0,
        totalApplications: applications.applications?.length || 0,
      };

      setPrevStats(stats);
      setStats(newStats);
      setLastUpdated(new Date());

      const total = Object.values(newStats).reduce((a, b) => a + b, 0);
      setHistory((h) => [...h.slice(-19), total]);

      setTestimonials(testimonialsData.testimonials?.slice(0, 3) || []);
      setContacts(contactsData.contacts?.slice(0, 3) || []);
      setServices(servicesData.services?.slice(0, 4) || []);
    } catch (e) {
      console.error('Fetch error:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 5000);
    return () => clearInterval(interval);
  }, [fetchAll]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Dashboard</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <motion.div
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 px-3 py-1.5 rounded-lg"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Live
          </motion.div>
          <motion.button
            onClick={fetchAll}
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
            className="p-2 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {cardConfig.map((card, i) => {
          const Icon = card.icon;
          const value = stats[card.key];
          const change = getChange(value, card.key);
          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-[var(--border)] p-5 hover:shadow-lg hover:shadow-black/5 transition-all"
              style={{ background: `${card.color}08` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${card.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
                <motion.div
                  key={value}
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
                key={value}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {value}
              </motion.div>
              <div className="text-xs text-[var(--text-muted)]">{card.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 rounded-2xl border border-[var(--border)] p-6">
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

        <div className="rounded-2xl border border-[var(--border)] p-6">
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

      <div className="grid lg:grid-cols-3 gap-6">
        {testimonials.length > 0 && (
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <Star className="w-4 h-4 text-[var(--accent)]" />
                Recent Testimonials
              </h2>
              <a href="/admin/testimonials" className="text-xs text-[var(--accent)] hover:underline">View all</a>
            </div>
            <div className="space-y-3">
              {testimonials.map((t) => (
                <div key={t._id} className="flex items-start gap-3 p-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)]">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-xs font-bold text-white shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--text-primary)] truncate">{t.name}</p>
                    <p className="text-[11px] text-[var(--text-muted)] line-clamp-2 mt-0.5">&ldquo;{t.feedback}&rdquo;</p>
                    {t.company && <p className="text-[10px] text-[var(--accent)] mt-0.5">{t.company}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {contacts.length > 0 && (
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <Mail className="w-4 h-4 text-[var(--accent)]" />
                Recent Messages
              </h2>
              <a href="/admin/contacts" className="text-xs text-[var(--accent)] hover:underline">View all</a>
            </div>
            <div className="space-y-3">
              {contacts.map((c) => (
                <div key={c._id} className="flex items-start gap-3 p-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)]">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white shrink-0">
                    {c.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-medium text-[var(--text-primary)] truncate">{c.name}</p>
                      {c.status === 'unread' && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] text-[9px] font-medium">New</span>
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] line-clamp-1 mt-0.5">{c.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {services.length > 0 && (
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <Tag className="w-4 h-4 text-[var(--accent)]" />
                Skills & Services
              </h2>
              <a href="/admin/services" className="text-xs text-[var(--accent)] hover:underline">View all</a>
            </div>
            <div className="space-y-3">
              {services.map((s) => (
                <div key={s._id} className="p-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)]">
                  <p className="text-xs font-semibold text-[var(--text-primary)] mb-2">{s.title}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.features.slice(0, 3).map((f, fi) => (
                      <span key={fi} className="px-2 py-0.5 rounded-md bg-[var(--accent-muted)] text-[var(--accent)] text-[10px] font-medium">
                        {f}
                      </span>
                    ))}
                    {s.features.length > 3 && (
                      <span className="px-2 py-0.5 rounded-md bg-[var(--bg-glass)] text-[var(--text-muted)] text-[10px]">
                        +{s.features.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}