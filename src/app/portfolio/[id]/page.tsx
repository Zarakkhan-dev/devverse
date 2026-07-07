'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowLeft, ExternalLink, Calendar, Code2, CheckCircle, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Project } from '@/types';
import { ParallaxSection, FloatingOrb, FloatingShape } from '@/components/ParallaxSection';

const catGradients: Record<string, string> = {
  'MERN': 'from-emerald-500 to-teal-600', 'Next.js': 'from-sky-600 to-blue-700',
  'React Native': 'from-purple-600 to-pink-600', 'Python': 'from-amber-500 to-orange-600',
  'AI': 'from-cyan-500 to-blue-600', 'Mobile': 'from-rose-500 to-pink-600'
};

export default function PortfolioDetail() {
  const params = useParams(); const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/api/projects').then(async r => { if (r.ok) { const d = await r.json(); const found = d.projects?.find((p: Project) => p._id === params.id); if (found) setProject(found); else router.push('/portfolio'); } else { router.push('/portfolio'); } }).catch(() => router.push('/portfolio')).finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return (<><Navbar /><main className="flex-1 pt-20 flex items-center justify-center min-h-screen bg-[var(--bg-primary)]"><Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" /></main><Footer /></>);
  if (!project) return (<><Navbar /><main className="flex-1 pt-20 flex items-center justify-center min-h-screen bg-[var(--bg-primary)]"><p className="text-[var(--text-secondary)]">Project not found</p></main><Footer /></>);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[var(--bg-primary)]">
          <FloatingOrb className="top-[15%] right-[20%] w-80 h-80 bg-[var(--accent)]/8" delay={0} />
          <FloatingOrb className="bottom-[20%] left-[15%] w-96 h-96 bg-blue-500/8" delay={3} />
          <FloatingShape className="top-[40%] left-[25%] w-12 h-12 border border-[var(--accent)]/20 rounded-full" delay={1} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] mb-8 transition-colors"><ArrowLeft className="w-4 h-4" /> Back to Portfolio</Link>
            <div className="text-center">
              <span className="badge-accent mb-4 inline-flex">{project.category}</span>
              <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] mb-4">{project.title}</h1>
            </div>
          </div>
        </section>

        <ParallaxSection speed={0.12} offset={50}>
          <section className="py-24 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="relative rounded-3xl overflow-hidden mb-12">
                <div className={`aspect-video bg-gradient-to-br ${catGradients[project.category] || 'from-sky-600 to-blue-700'} rounded-3xl flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
                  <div className="relative z-10 text-center">
                    <span className="text-8xl font-black text-white/5 inline-block">{project.title.split(' ').map(w => w[0]).join('')}</span>
                    <p className="text-white/40 mt-4 text-lg">{project.title}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="grid md:grid-cols-3 gap-5 mb-12">
                <div className="glass-card rounded-2xl p-6 text-center">
                  <Calendar className="w-6 h-6 text-[var(--accent)] mx-auto mb-3" />
                  <p className="text-[var(--text-muted)] text-sm mb-1">Completed</p>
                  <p className="text-[var(--text-primary)] font-semibold">{new Date(project.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <Code2 className="w-6 h-6 text-[var(--accent)] mx-auto mb-3" />
                  <p className="text-[var(--text-muted)] text-sm mb-1">Category</p>
                  <p className="text-[var(--text-primary)] font-semibold">{project.category}</p>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <CheckCircle className="w-6 h-6 text-[var(--accent)] mx-auto mb-3" />
                  <p className="text-[var(--text-muted)] text-sm mb-1">Technologies</p>
                  <p className="text-[var(--text-primary)] font-semibold">{project.techStack.length} Stack</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="glass-card rounded-3xl p-8 md:p-10 mb-8">
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Project Overview</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed text-lg">{project.description}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="glass-card rounded-3xl p-8 md:p-10 mb-12">
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Tech Stack</h2>
                <div className="flex flex-wrap gap-3">
                  {project.techStack.map((tech, idx) => (
                    <motion.span key={tech} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }} whileHover={{ scale: 1.05, y: -2 }}
                      className="tech-badge">{tech}</motion.span>
                  ))}
                </div>
              </motion.div>

              {project.liveLink && (
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                  className="flex flex-wrap gap-4 justify-center mb-12">
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-base">
                    <ExternalLink className="w-5 h-5" /> View Live Project
                  </a>
                </motion.div>
              )}

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="text-center">
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-6">Interested in a Similar Project?</h3>
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-base">
                  Lets Discuss Your Project <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </section>
        </ParallaxSection>
      </main>
      <Footer />
    </>
  );
}
