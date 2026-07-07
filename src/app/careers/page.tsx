'use client';

import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, MapPin, Clock, Briefcase, Loader2, DollarSign, Sparkles, Heart, Coffee, Users, Zap, Globe, ChevronRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Job } from '@/types';
import { ParallaxSection, FloatingOrb, FloatingShape, SectionHeader, staggerContainer, fadeInUp, Counter } from '@/components/ParallaxSection';

const fallback: Job[] = [
  { _id: 'j1', title: 'Senior Frontend Engineer', description: 'Build beautiful, performant user interfaces using React, Next.js, and modern web technologies.', requirements: ['5+ years React', 'TypeScript', 'Next.js', 'UI/UX'], type: 'Full-time', location: 'Remote', salary: '$120k - $160k', isActive: true, createdAt: new Date().toISOString() },
  { _id: 'j2', title: 'Backend Developer', description: 'Design and implement scalable server-side architectures using Node.js, Python, or Go.', requirements: ['Node.js/Python', 'Database design', 'API dev', 'Cloud'], type: 'Full-time', location: 'Remote', salary: '$110k - $150k', isActive: true, createdAt: new Date().toISOString() },
  { _id: 'j3', title: 'AI/ML Engineer', description: 'Develop machine learning models and AI-powered features for diverse client projects.', requirements: ['ML/DL', 'Python', 'TensorFlow/PyTorch', 'Research'], type: 'Full-time', location: 'Hybrid', salary: '$130k - $180k', isActive: true, createdAt: new Date().toISOString() },
  { _id: 'j4', title: 'DevOps Engineer', description: 'Build and maintain CI/CD pipelines, cloud infrastructure, and deployment automation.', requirements: ['AWS/GCP/Azure', 'Docker/K8s', 'Terraform', 'CI/CD'], type: 'Full-time', location: 'Remote', salary: '$115k - $155k', isActive: true, createdAt: new Date().toISOString() },
  { _id: 'j5', title: 'UI/UX Designer', description: 'Create intuitive, beautiful interfaces and seamless user experiences for web and mobile.', requirements: ['Figma', 'Design systems', 'User research', 'Prototyping'], type: 'Contract', location: 'Remote', salary: '$80k - $120k', isActive: true, createdAt: new Date().toISOString() },
];

const perks = [
  { icon: <Globe className="w-5 h-5" />, title: 'Remote First', desc: 'Work from anywhere in the world. We believe great talent knows no borders.' },
  { icon: <Heart className="w-5 h-5" />, title: 'Health & Wellness', desc: 'Comprehensive health coverage, gym membership, and mental health support.' },
  { icon: <BookOpen className="w-5 h-5" />, title: 'Learning Budget', desc: 'Annual budget for courses, conferences, books, and certifications.' },
  { icon: <Coffee className="w-5 h-5" />, title: 'Flexible Hours', desc: 'Own your schedule. We focus on output, not hours logged.' },
  { icon: <Users className="w-5 h-5" />, title: 'Team Retreats', desc: 'Quarterly team gatherings in inspiring locations around the world.' },
  { icon: <Zap className="w-5 h-5" />, title: 'Latest Tools', desc: 'Access to cutting-edge tools and technologies for your workflow.' },
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref}>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: [0.175, 0.885, 0.32, 1.275] }}>
        {children}
      </motion.div>
    </div>
  );
}

export default function Careers() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ type: 'All', location: 'All' });
  useEffect(() => { fetch('/api/jobs').then(async r => { if (r.ok) { const d = await r.json(); setJobs(d.jobs?.filter((j: Job) => j.isActive) || []); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  const display = loading || jobs.length === 0 ? fallback : jobs;
  const filtered = display.filter(j => (filter.type === 'All' || j.type === filter.type) && (filter.location === 'All' || j.location === filter.location));
  const types = ['All', ...new Set(display.map(j => j.type))];
  const locs = ['All', ...new Set(display.map(j => j.location))];

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230EA5E9' fill-opacity='0.4'%3E%3Cpath d='M0 0h1v40H0zM40 0h1v40H-1zM0 0v1h40V-1zM0 40v-1h40v1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
          <FloatingOrb className="top-[20%] right-[15%] w-80 h-80 bg-[var(--accent)]/8" delay={0} />
          <FloatingOrb className="bottom-[30%] left-[12%] w-96 h-96 bg-blue-500/8" delay={3} />
          <FloatingShape className="top-[35%] left-[30%] w-14 h-14 border border-blue-500/20 rotate-45" delay={2} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="badge-accent mb-8 inline-flex"><Sparkles className="w-4 h-4" />Join our growing team</div>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
            >
              <span className="text-[var(--text-primary)]">Join</span>{' '}
              <span className="gradient-text">Our Team</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-10">
              We are always looking for talented individuals passionate about technology and innovation.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4">
              <div className="tech-badge"><Briefcase className="w-4 h-4" /><span>{display.filter(j => j.type === 'Full-time').length} Full-time</span></div>
              <div className="tech-badge"><MapPin className="w-4 h-4" /><span>{display.filter(j => j.location === 'Remote').length} Remote</span></div>
              <div className="tech-badge"><Clock className="w-4 h-4" /><span>{display.length} Open Positions</span></div>
            </motion.div>
          </div>
        </section>

        {/* Perks */}
        <ParallaxSection speed={0.08} offset={25}>
          <section className="py-24 md:py-28 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Why Join Us" title="Perks & Benefits" description="We believe in taking care of our team. Here is what you can expect." />
              <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true, margin: "-50px" }}>
                {perks.map((perk, i) => (
                  <motion.div key={i} variants={fadeInUp} className="glass-card rounded-xl p-6 group">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {perk.icon}
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors">{perk.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{perk.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        </ParallaxSection>

        {/* Open Positions */}
        <ParallaxSection speed={-0.08} offset={30}>
          <section className="py-24 md:py-32 relative bg-[var(--bg-secondary)]/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Openings" title="Open Positions" description="Find your next role and become part of something bigger." />

              <div className="flex flex-wrap gap-3 mb-10 justify-center">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[var(--text-muted)]">Type:</span>
                  <select value={filter.type} onChange={e => setFilter(f => ({ ...f, type: e.target.value }))}
                    className="bg-[var(--bg-glass)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)] transition-colors">
                    {types.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[var(--text-muted)]">Location:</span>
                  <select value={filter.location} onChange={e => setFilter(f => ({ ...f, location: e.target.value }))}
                    className="bg-[var(--bg-glass)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)] transition-colors">
                    {locs.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {filtered.map((job, i) => (
                  <motion.div
                    key={job._id || i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                  >
                    <Link href={`/careers/${job._id}`} className="block glass-card rounded-2xl p-6 group hover:border-[var(--accent)] transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors">{job.title}</h3>
                          <p className="text-sm text-[var(--text-secondary)] line-clamp-1 mb-3">{job.description}</p>
                          <div className="flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-[var(--accent-muted)] text-[var(--accent)]">
                              <Briefcase className="w-3 h-3" />{job.type}
                            </span>
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-secondary)]">
                              <MapPin className="w-3 h-3" />{job.location}
                            </span>
                            {job.salary && (
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                <DollarSign className="w-3 h-3" />{job.salary}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] group-hover:bg-[var(--accent)] group-hover:text-white group-hover:border-[var(--accent)] transition-all">
                            <ChevronRight className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-[var(--text-muted)]">No open positions match your criteria. Check back later!</p>
                </div>
              )}
            </div>
          </section>
        </ParallaxSection>

        {/* CEO Vision */}
        <section className="py-24 md:py-28 relative overflow-hidden bg-[var(--bg-secondary)] border-y border-[var(--border)] documentary-section">
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230EA5E9' fill-opacity='0.3'%3E%3Cpath d='M0 0h1v40H0zM40 0h1v40H-1zM0 0v1h40V-1zM0 40v-1h40v1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-12">
              <span className="badge-accent mb-4 inline-flex">Documentary</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight">The <span className="gradient-text">Vision</span></h2>
              <div className="documentary-divider mx-auto mt-4" />
            </motion.div>
            <div className="space-y-8">
              <motion.p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl mx-auto text-center"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
                At Devverse, we don't just hire employees — we onboard visionaries. ZPOS and ZEMS aren't just client tools; they're the foundation of how we build our team.
              </motion.p>
              <motion.div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
                <div className="glass-card-static rounded-2xl p-6 relative overflow-hidden group hover:border-[var(--accent)]/50 transition-all">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">ZPOS</h3>
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-3">Z Point of Sales</p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">Automated point-of-sale system for mart, restaurant, and vendor businesses.</p>
                  </div>
                </div>
                <div className="glass-card-static rounded-2xl p-6 relative overflow-hidden group hover:border-[var(--accent)]/50 transition-all">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">ZEMS</h3>
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-3">Z Enterprise Management System</p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">Comprehensive automated platform for all business operations.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div className="flex items-center gap-4 justify-center pt-2"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-base font-bold text-white shadow-lg shadow-[var(--accent-glow)]">ZK</div>
                <div className="text-left">
                  <p className="font-bold text-[var(--text-primary)]">Zarak Khan</p>
                  <p className="text-sm text-[var(--text-muted)]">CEO &amp; Founder, Devverse IT Solution</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <ParallaxSection speed={0.06} offset={20}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--primary)] via-[var(--primary-light)] to-[var(--primary)] p-12 md:p-20 text-center"
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v2H24v-2h12zM36 24v2H24v-2h12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <FloatingOrb className="top-0 right-0 w-80 h-80 bg-[var(--accent)]/8" delay={0} />
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Didn't Find What You're Looking For?</h2>
                  <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto">We are always open to conversations with talented people. Reach out anyway.</p>
                  <Link href="/contact" className="inline-flex items-center gap-2 bg-[var(--accent)] text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent-glow)] hover:shadow-xl hover:shadow-[var(--accent-glow)] hover:scale-105 transition-all duration-300">
                    Get in Touch <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
        </ParallaxSection>
      </main>
      <Footer />
    </>
  );
}
