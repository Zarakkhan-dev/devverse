'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Code2, Smartphone, Brain, Cloud, ArrowRight, Shield, Database, Server, Cpu, Sparkles, ChevronRight, Monitor, Palette, Globe } from 'lucide-react';
import Link from 'next/link';
import { ParallaxSection, FloatingOrb, FloatingShape, SectionHeader, staggerContainer, fadeInUp } from '@/components/ParallaxSection';

interface Service { _id: string; title: string; description: string; icon: string; features: string[]; }

const fallbackServices = [
  { _id: '1', title: 'Web Development', description: 'React, Next.js, Node.js — building fast, responsive web applications that drive engagement.', icon: 'Code2', features: ['React/Next.js', 'Node.js', 'TypeScript'] },
  { _id: '2', title: 'Mobile Apps', description: 'Native and cross-platform mobile solutions delivering seamless experiences on any device.', icon: 'Smartphone', features: ['Flutter', 'React Native', 'iOS/Android'] },
  { _id: '3', title: 'AI Solutions', description: 'Machine learning, NLP, and computer vision that transform data into actionable intelligence.', icon: 'Brain', features: ['ML/AI', 'NLP', 'Computer Vision'] },
  { _id: '4', title: 'Cloud Services', description: 'Scalable cloud infrastructure, DevOps, and serverless architectures for modern apps.', icon: 'Cloud', features: ['AWS/GCP/Azure', 'DevOps', 'Serverless'] },
  { _id: '5', title: 'Cybersecurity', description: 'Enterprise-grade security solutions to protect your digital assets and infrastructure.', icon: 'Shield', features: ['Audit', 'Pen Testing', 'Compliance'] },
  { _id: '6', title: 'Database Solutions', description: 'Robust database architecture, optimization, and management for high-performance applications.', icon: 'Database', features: ['SQL/NoSQL', 'Optimization', 'Migration'] },
  { _id: '7', title: 'DevOps & Infrastructure', description: 'Automated CI/CD pipelines, container orchestration, and infrastructure as code.', icon: 'Server', features: ['Docker', 'Kubernetes', 'CI/CD'] },
  { _id: '8', title: 'Embedded Systems', description: 'Firmware development and IoT solutions for connected devices and smart systems.', icon: 'Cpu', features: ['Firmware', 'IoT', 'RTOS'] },
];

const serviceIconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6" />, Smartphone: <Smartphone className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />, Cloud: <Cloud className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />, Database: <Database className="w-6 h-6" />,
  Server: <Server className="w-6 h-6" />, Cpu: <Cpu className="w-6 h-6" />,
  Monitor: <Monitor className="w-6 h-6" />, Palette: <Palette className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
};

const categories = ['All', 'Web', 'Mobile', 'AI', 'Cloud', 'Security', 'DevOps'];

const techCategories = [
  { title: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion', 'Vue.js'] },
  { title: 'Backend', skills: ['Node.js', 'Python', 'Go', 'Express', 'PostgreSQL', 'MongoDB'] },
  { title: 'Mobile', skills: ['Flutter', 'React Native', 'iOS', 'Android', 'Kotlin', 'Swift'] },
  { title: 'AI/ML', skills: ['TensorFlow', 'PyTorch', 'OpenAI', 'LangChain', 'NLP', 'CV'] },
  { title: 'Cloud', skills: ['AWS', 'GCP', 'Azure', 'Docker', 'K8s', 'Terraform'] },
  { title: 'Tools', skills: ['Git', 'CI/CD', 'Figma', 'Postman', 'Linux', 'Agile'] },
];

const serviceCategory: Record<string, string[]> = {
  'Web': ['1', '6'], 'Mobile': ['2'], 'AI': ['3', '8'],
  'Cloud': ['4', '7'], 'Security': ['5'], 'DevOps': ['7', '4'],
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState('All');
  useEffect(() => { fetch('/api/services').then(async r => { if (r.ok) { const d = await r.json(); setServices(d.services || []); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  const display = loading || services.length === 0 ? fallbackServices : services;
  const filtered = activeCat === 'All' ? display : display.filter(s => (serviceCategory[activeCat] || []).includes(s._id));

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero — with grid overlay */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230EA5E9' fill-opacity='0.4'%3E%3Cpath d='M36 34v2H24v-2h12zM36 24v2H24v-2h12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
          <FloatingOrb className="top-[15%] left-[10%] w-[28rem] h-[28rem] bg-[var(--accent)]/6" delay={0} />
          <FloatingOrb className="bottom-[20%] right-[8%] w-[22rem] h-[22rem] bg-blue-500/6" delay={3} />
          <FloatingShape className="top-[30%] right-[20%] w-14 h-14 border border-[var(--accent)]/20" delay={1} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/30 to-[var(--bg-primary)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="badge-accent mb-8 inline-flex"><Sparkles className="w-4 h-4" />Comprehensive technology solutions</div>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
            >
              <span className="text-[var(--text-primary)]">Our</span>{' '}
              <span className="gradient-text">Services</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed"
            >
              Comprehensive technology solutions designed to accelerate your business growth and digital transformation.
            </motion.p>
          </div>
        </section>

        {/* Category Tabs + Services Grid */}
        <ParallaxSection speed={0.12} offset={50}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {categories.map((cat) => (
                  <motion.button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      activeCat === cat
                        ? 'bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent-glow)]'
                        : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>

              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                key={activeCat}
              >
                {filtered.map((s) => (
                  <motion.div key={s._id} variants={fadeInUp} className="glass-card rounded-2xl p-8 group cursor-default relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl group-hover:bg-[var(--accent)]/10 transition-all" />
                    <div className="relative z-10">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--accent-muted)] text-[var(--accent)] mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-lg group-hover:shadow-[var(--accent-glow)]">
                        {serviceIconMap[s.icon] || <Code2 className="w-6 h-6" />}
                      </div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">{s.title}</h3>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">{s.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {s.features.slice(0, 3).map((f) => (
                          <span key={f} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--accent-muted)] text-[var(--accent)]">{f}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <div className="text-center mt-12">
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-base">
                  Discuss Your Project <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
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
                Every service we offer is powered by ZPOS and ZEMS — our proprietary automated systems. We don't just write code. We analyze your entire business, streamline operations, and deliver solutions that create lasting impact.
              </motion.p>
              <motion.div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
                <div className="glass-card-static rounded-2xl p-6 relative overflow-hidden group hover:border-[var(--accent)]/50 transition-all">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">ZPOS</h3>
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-3">Z Point of Sales</p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">Automated point-of-sale system for mart, restaurant, and vendor businesses — handling billing, inventory, sales analytics, and customer management in real time.</p>
                  </div>
                </div>
                <div className="glass-card-static rounded-2xl p-6 relative overflow-hidden group hover:border-[var(--accent)]/50 transition-all">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">ZEMS</h3>
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-3">Z Enterprise Management System</p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">Comprehensive automated platform that runs all business operations — HR, finance, supply chain, CRM — unified into a single intelligent system.</p>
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

        {/* Tech Stack — Category Cards */}
        <ParallaxSection speed={0.1} offset={25}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Tech Stack" title="Technologies We Master" description="Modern tools and frameworks powering the solutions we build." />
              <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true, margin: "-50px" }}>
                {techCategories.map((cat, i) => (
                  <motion.div key={i} variants={fadeInUp}>
                    <div className="glass-card rounded-xl p-5 group">
                      <h4 className="text-sm font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">{cat.title}</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((s) => (
                          <span key={s} className="skill-item text-xs py-1 px-2.5">{s}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        </ParallaxSection>

        {/* CTA */}
        <ParallaxSection speed={-0.06} offset={20}>
          <section className="py-24 md:py-32 relative bg-[var(--bg-secondary)]/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--primary)] via-[var(--primary-light)] to-[var(--primary)] p-12 md:p-20 text-center"
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              >
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v2H24v-2h12zM36 24v2H24v-2h12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <FloatingOrb className="top-0 right-0 w-80 h-80 bg-[var(--accent)]/8" delay={0} />
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
                  <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto">Let us help you leverage technology to achieve your goals faster.</p>
                  <Link href="/contact" className="inline-flex items-center gap-2 bg-[var(--accent)] text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent-glow)] hover:shadow-xl hover:shadow-[var(--accent-glow)] hover:scale-105 transition-all duration-300">
                    Get a Free Consultation <ChevronRight className="w-5 h-5" />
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
