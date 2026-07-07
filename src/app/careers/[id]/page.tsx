'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowLeft, MapPin, Briefcase, DollarSign, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Job } from '@/types';
import { ParallaxSection, FloatingOrb, FloatingShape } from '@/components/ParallaxSection';

export default function JobDetail() {
  const params = useParams(); const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', coverLetter: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/jobs/${params.id}`).then(async r => { if (r.ok) { const d = await r.json(); if (d.job) setJob(d.job); else router.push('/careers'); } else { router.push('/careers'); } }).catch(() => router.push('/careers')).finally(() => setLoading(false));
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setApplying(true); setError('');
    try {
      const res = await fetch('/api/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jobId: params.id, ...form, resume: 'Resume uploaded' }) });
      if (!res.ok) throw new Error();
      setApplied(true); setForm({ name: '', email: '', coverLetter: '' });
    } catch { setError('Failed to submit application. Please try again.'); }
    finally { setApplying(false); }
  };

  if (loading) return (<><Navbar /><main className="flex-1 pt-20 flex items-center justify-center min-h-screen bg-[var(--bg-primary)]"><Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" /></main><Footer /></>);
  if (!job) return (<><Navbar /><main className="flex-1 pt-20 flex items-center justify-center min-h-screen bg-[var(--bg-primary)]"><p className="text-[var(--text-secondary)]">Job not found</p></main><Footer /></>);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="relative min-h-[40vh] flex items-center overflow-hidden bg-[var(--bg-primary)]">
          <FloatingOrb className="top-[20%] right-[20%] w-72 h-72 bg-[var(--accent)]/8" delay={0} />
          <FloatingOrb className="bottom-[15%] left-[15%] w-64 h-64 bg-blue-500/8" delay={3} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link href="/careers" className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] mb-8 transition-colors"><ArrowLeft className="w-4 h-4" /> Back to Careers</Link>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="badge-accent">{job.type}</span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-glass)] text-[var(--text-secondary)] border border-[var(--border)]">{job.location}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">{job.title}</h1>
            <div className="flex flex-wrap gap-6 text-[var(--text-secondary)]">
              <span className="flex items-center gap-2"><DollarSign className="w-5 h-5 text-[var(--accent)]" />{job.salary}</span>
              <span className="flex items-center gap-2"><Briefcase className="w-5 h-5 text-[var(--accent)]" />{job.type}</span>
              <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-[var(--accent)]" />{job.location}</span>
            </div>
          </div>
        </section>

        <ParallaxSection speed={0.12} offset={50}>
          <section className="py-24 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="glass-card rounded-2xl p-8 md:p-10 mb-8">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-8">
                  <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Description</h2>
                  <p className="text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">{job.description}</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
                  <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Requirements</h2>
                  <ul className="space-y-3">
                    {job.requirements.map((req, idx) => (
                      <motion.li key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                        className="flex items-start gap-3 text-[var(--text-secondary)]">
                        <CheckCircle className="w-5 h-5 text-[var(--accent)] flex-shrink-0 mt-0.5" />{req}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="glass-card rounded-2xl p-8 md:p-10">
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Apply for this Position</h2>
                {applied ? (
                  <div className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 text-green-400 mb-4"><CheckCircle className="w-8 h-8" /></motion.div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">Application Submitted!</h3>
                    <p className="text-[var(--text-secondary)] mb-6">We will review your application and get back to you soon.</p>
                    <Link href="/careers" className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm">View More Jobs</Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
                    <div className="grid md:grid-cols-2 gap-5">
                      <div><label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Full Name</label>
                        <input type="text" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30 transition-all" placeholder="John Doe" /></div>
                      <div><label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Email</label>
                        <input type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30 transition-all" placeholder="john@example.com" /></div>
                    </div>
                    <div><label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Resume Link</label>
                      <input type="url" required
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30 transition-all" placeholder="https://..." /></div>
                    <div><label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Cover Letter</label>
                      <textarea rows={5} value={form.coverLetter} onChange={(e) => setForm({...form, coverLetter: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30 transition-all resize-none" placeholder="Tell us why you would be a great fit..." /></div>
                    <button type="submit" disabled={applying}
                      className="w-full px-8 py-4 bg-[var(--accent)] text-white font-semibold rounded-full hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent-glow)] hover:shadow-xl hover:shadow-[var(--accent-glow)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                      {applying ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : 'Submit Application'}
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </section>
        </ParallaxSection>
      </main>
      <Footer />
    </>
  );
}
