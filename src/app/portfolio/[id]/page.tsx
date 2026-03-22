'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowLeft, ExternalLink, Github, Calendar, Code2, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Project } from '@/types';

export default function PortfolioDetail() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const projectId = params.id as string;

  useEffect(() => {
    fetchProject(projectId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const fetchProject = async (id: string) => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        const found = data.projects?.find((p: Project) => p._id === id);
        if (found) {
          setProject(found);
        } else {
          router.push('/portfolio');
        }
      } else {
        router.push('/portfolio');
      }
    } catch (err) {
      console.error('Failed to fetch project:', err);
      router.push('/portfolio');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
        </main>
        <Footer />
      </>
    );
  }

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <p className="text-gray-400">Project not found</p>
        </main>
        <Footer />
      </>
    );
  }

  const categoryEmoji: Record<string, string> = {
    'MERN': '💻',
    'Django': '🐍',
    'AI': '🤖',
    'Mobile': '📱'
  };

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-20">
        <section className="py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20" />
          
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </Link>
            </motion.div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <span className="inline-block px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium mb-4">
                  {categoryEmoji[project.category] || '💻'} {project.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  {project.title}
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative rounded-3xl overflow-hidden"
              >
                <div className="aspect-video bg-gradient-to-br from-purple-900/50 via-pink-900/50 to-purple-900/50 rounded-3xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/20 via-pink-500/20 to-transparent animate-pulse" />
                  <div className="relative z-10 text-center">
                    <motion.span 
                      className="text-9xl opacity-50 inline-block"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {categoryEmoji[project.category] || '💻'}
                    </motion.span>
                    <p className="text-gray-400 mt-4">{project.title}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid md:grid-cols-3 gap-6"
              >
                <div className="p-6 rounded-2xl glass text-center hover-glow">
                  <Calendar className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">Completed</p>
                  <p className="text-white font-semibold">{new Date(project.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="p-6 rounded-2xl glass text-center hover-glow">
                  <Code2 className="w-8 h-8 text-pink-400 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">Category</p>
                  <p className="text-white font-semibold">{project.category}</p>
                </div>
                <div className="p-6 rounded-2xl glass text-center hover-glow">
                  <CheckCircle className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">Technologies</p>
                  <p className="text-white font-semibold">{project.techStack.length} Stack</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="p-8 rounded-3xl glass"
              >
                <h2 className="text-2xl font-bold text-white mb-4">Project Overview</h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {project.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="p-8 rounded-3xl glass"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Tech Stack</h2>
                <div className="flex flex-wrap gap-3">
                  {project.techStack.map((tech, idx) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-white font-medium"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {project.liveLink && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex flex-wrap gap-4 justify-center"
                >
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
                  >
                    <ExternalLink className="w-5 h-5" />
                    View Live Project
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-semibold text-white hover:bg-white/10 transition-all duration-300"
                  >
                    <Github className="w-5 h-5" />
                    View Source Code
                  </a>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-12 text-center"
              >
                <h3 className="text-xl font-bold text-white mb-6">Interested in Similar Project?</h3>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
                >
                  Let&apos;s Discuss Your Project
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
