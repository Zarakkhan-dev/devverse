'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, ExternalLink, Loader2, Sparkles, Star, ChevronRight, Code2, Eye, Filter } from 'lucide-react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Project } from '@/types';
import { ParallaxSection, FloatingOrb, FloatingShape, SectionHeader, staggerContainer, scaleIn } from '@/components/ParallaxSection';

const categories = ['All', 'MERN', 'Next.js', 'React Native', 'Python', 'AI', 'Mobile'];
const catGradients: Record<string, string> = {
  'All': 'from-[var(--accent)] to-[var(--accent-hover)]',
  'MERN': 'from-emerald-500 to-teal-600', 'Next.js': 'from-sky-600 to-blue-700',
  'React Native': 'from-purple-600 to-pink-600', 'Python': 'from-amber-500 to-orange-600',
  'AI': 'from-cyan-500 to-blue-600', 'Mobile': 'from-rose-500 to-pink-600'
};

const fallback = [
  { _id: 'p1', title: 'E-Commerce Platform', description: 'High-performance e-commerce solution with real-time inventory and AI recommendations.', category: 'MERN', techStack: ['React', 'Node.js', 'MongoDB'], image: '', createdAt: new Date().toISOString(), liveLink: '' },
  { _id: 'p2', title: 'AI Analytics Dashboard', description: 'Real-time business intelligence platform with predictive analytics.', category: 'AI', techStack: ['Python', 'TensorFlow', 'React', 'D3.js'], image: '', createdAt: new Date().toISOString(), liveLink: '' },
  { _id: 'p3', title: 'Healthcare Mobile App', description: 'Patient-centric mobile application with telemedicine and EHR integration.', category: 'Mobile', techStack: ['Flutter', 'Firebase', 'AI/ML'], image: '', createdAt: new Date().toISOString(), liveLink: '' },
  { _id: 'p4', title: 'Cloud Migration Suite', description: 'Enterprise cloud migration toolkit for seamless on-premise to cloud transition.', category: 'Python', techStack: ['AWS', 'Docker', 'Kubernetes'], image: '', createdAt: new Date().toISOString(), liveLink: '' },
  { _id: 'p5', title: 'Social Media Platform', description: 'Real-time social networking with live messaging and AI content moderation.', category: 'Next.js', techStack: ['Next.js', 'WebSocket', 'PostgreSQL'], image: '', createdAt: new Date().toISOString(), liveLink: '' },
  { _id: 'p6', title: 'Food Delivery App', description: 'On-demand marketplace with real-time tracking and smart routing.', category: 'React Native', techStack: ['React Native', 'Node.js', 'Maps API'], image: '', createdAt: new Date().toISOString(), liveLink: '' },
];

export default function Portfolio() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [featuredIdx, setFeaturedIdx] = useState(0);
  useEffect(() => { fetch('/api/projects').then(async r => { if (r.ok) { const d = await r.json(); setProjects(d.projects || []); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  const display = loading || projects.length === 0 ? fallback : filtered;
  const featured = loading || projects.length === 0 ? fallback[0] : (projects[0] || fallback[0]);

  if (loading && projects.length === 0) return (
    <><Navbar /><main className="flex-1 pt-20 flex items-center justify-center min-h-screen bg-[var(--bg-primary)]"><Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" /></main><Footer /></>
  );

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230EA5E9' fill-opacity='0.4'%3E%3Cpath d='M0 0h1v40H0zM40 0h1v40H-1zM0 0v1h40V-1zM0 40v-1h40v1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
          <FloatingOrb className="top-[25%] left-[15%] w-80 h-80 bg-[var(--accent)]/8" delay={0} />
          <FloatingOrb className="bottom-[20%] right-[12%] w-96 h-96 bg-blue-500/8" delay={3} />
          <FloatingShape className="bottom-[35%] left-[20%] w-14 h-14 border border-blue-500/20 rotate-45" delay={2} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="badge-accent mb-8 inline-flex"><Sparkles className="w-4 h-4" />Our work speaks for itself</div>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
            >
              <span className="text-[var(--text-primary)]">Our</span>{' '}
              <span className="gradient-text">Portfolio</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              A showcase of projects we have delivered — each one a testament to our commitment to quality and innovation.
            </motion.p>
          </div>
        </section>

        {/* Featured Project */}
        <ParallaxSection speed={0.08} offset={30}>
          <section className="py-24 md:py-28 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Featured" title="Highlighted Project" description="A closer look at one of our flagship deliveries." />
              <motion.div
                key={featured._id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--primary)] via-[var(--primary-light)] to-[var(--primary)] p-10 md:p-14"
              >
                <FloatingOrb className="top-0 right-0 w-72 h-72 bg-[var(--accent)]/8" delay={0} />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-medium text-amber-400 uppercase tracking-wider">Featured</span>
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <div className="flex-1 min-w-[200px]">
                      <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">{featured.title}</h3>
                      <p className="text-gray-300 leading-relaxed max-w-xl mb-4">{featured.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {(featured.techStack || []).slice(0, 5).map((t: string, i: number) => (
                          <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 text-white/80 backdrop-blur-sm border border-white/10">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="badge-accent text-xs">{featured.category}</span>
                        {featured.liveLink && (
                          <a href={featured.liveLink} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors">
                            Live Demo <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="flex-shrink-0 w-32 h-32 rounded-2xl bg-gradient-to-br from-[var(--accent)]/20 to-transparent border border-[var(--accent)]/20 flex items-center justify-center">
                      <Code2 className="w-12 h-12 text-[var(--accent)]/40" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </ParallaxSection>

        {/* All Projects */}
        <ParallaxSection speed={-0.08} offset={25}>
          <section className="py-24 md:py-32 relative bg-[var(--bg-secondary)]/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Projects" title="All Projects" description="Browse our complete portfolio by category." />

              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {categories.map((cat) => (
                  <motion.button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      filter === cat
                        ? 'bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent-glow)]'
                        : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>

              <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" variants={staggerContainer} initial="initial" animate="animate" key={filter}>
                {display.map((p, i) => (
                  <motion.div
                    key={p._id || i}
                    variants={scaleIn}
                    className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
                    onClick={() => router.push(`/portfolio/${p._id}`)}
                  >
                    <div className={`h-48 bg-gradient-to-br ${catGradients[p.category] || 'from-sky-600 to-blue-700'} relative flex items-center justify-center`}>
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500" />
                      <Code2 className="w-16 h-16 text-white/20 group-hover:text-white/40 transition-all duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6">
                      <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-medium mb-3 text-white`} style={{ background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))` }}>
                        {p.category}
                      </span>
                      <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors">{p.title}</h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2 mb-4">{p.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {(p.techStack || []).slice(0, 3).map((t: string, j: number) => (
                          <span key={j} className="px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--accent-muted)] text-[var(--accent)]">{t}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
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
                Every project in our portfolio reflects ZPOS and ZEMS — our proprietary automated systems — in action. We identify critical pain points, optimize performance, and ensure seamless deployment.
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
              <motion.div
                className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--primary)] via-[var(--primary-light)] to-[var(--primary)] p-12 md:p-20 text-center"
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              >
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v2H24v-2h12zM36 24v2H24v-2h12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <FloatingOrb className="top-0 right-0 w-80 h-80 bg-[var(--accent)]/8" delay={0} />
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Want to Build Something Great?</h2>
                  <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto">Let us help you turn your idea into a powerful digital product.</p>
                  <Link href="/contact" className="inline-flex items-center gap-2 bg-[var(--accent)] text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent-glow)] hover:shadow-xl hover:shadow-[var(--accent-glow)] hover:scale-105 transition-all duration-300">
                    Start a Project <ChevronRight className="w-5 h-5" />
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
