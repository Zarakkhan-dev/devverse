'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Code2, Smartphone, Brain, Cloud, Zap, Target, Users, Star, Quote, ChevronRight, Sparkles, Layers, BarChart3, Shield, Lightbulb, Store, Database, Cpu, Terminal, Palette, Eye, Network } from 'lucide-react';
import Link from 'next/link';
import { Project, Service, Testimonial, Skill, Perk } from '@/types';
import { ParallaxSection, FloatingOrb, FloatingShape, Tech3DShowcase, SectionHeader, TextReveal, Counter, NumberedFeature, SplitSection, SkillCategory, staggerContainer, fadeInUp, fadeInLeft, fadeInRight, scaleIn } from '@/components/ParallaxSection';

const perkIconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6" />, Zap: <Zap className="w-6 h-6" />, Target: <Target className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />, Shield: <Shield className="w-6 h-6" />, Lightbulb: <Lightbulb className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />, BarChart3: <BarChart3 className="w-6 h-6" />, Layers: <Layers className="w-6 h-6" />,
  Eye: <Eye className="w-6 h-6" />, Network: <Network className="w-6 h-6" />, Star: <Star className="w-6 h-6" />,
};

const whyChooseUs = [
  { icon: <Code2 className="w-6 h-6" />, title: "Expert Development", description: "Senior engineers crafting scalable, high-performance applications with modern architectures and best practices." },
  { icon: <Zap className="w-6 h-6" />, title: "Fast Delivery", description: "Agile workflows and efficient processes ensuring rapid turnaround without sacrificing quality." },
  { icon: <Target className="w-6 h-6" />, title: "Precision Focused", description: "Every solution is tailored to your unique business goals with meticulous attention to detail." },
  { icon: <Users className="w-6 h-6" />, title: "Client Partnership", description: "We work as an extension of your team, ensuring transparent communication and shared success." }
];

const servicesData = [
  { icon: <Code2 className="w-6 h-6" />, title: "Web Development", description: "React, Next.js, Node.js — building fast, responsive web applications that drive engagement.", features: ['React/Next.js', 'Node.js', 'TypeScript'] },
  { icon: <Smartphone className="w-6 h-6" />, title: "Mobile Apps", description: "Native and cross-platform mobile solutions delivering seamless user experiences on any device.", features: ['Flutter', 'React Native', 'iOS/Android'] },
  { icon: <Brain className="w-6 h-6" />, title: "AI Solutions", description: "Machine learning, NLP, and computer vision systems that transform data into intelligence.", features: ['ML/AI', 'NLP', 'Computer Vision'] },
  { icon: <Cloud className="w-6 h-6" />, title: "Cloud Services", description: "Scalable cloud infrastructure and serverless architectures for modern applications.", features: ['AWS/GCP/Azure', 'DevOps', 'Serverless'] }
];

const skillCategories = [
  { title: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vue.js'] },
  { title: 'Backend', skills: ['Node.js', 'Python', 'Express', 'PostgreSQL', 'MongoDB', 'GraphQL'] },
  { title: 'Mobile', skills: ['Flutter', 'React Native', 'iOS', 'Android', 'Kotlin', 'Swift'] },
  { title: 'AI & ML', skills: ['TensorFlow', 'PyTorch', 'OpenAI', 'LangChain', 'NLP', 'Computer Vision'] },
  { title: 'Cloud & DevOps', skills: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform'] },
  { title: 'Tools & More', skills: ['Git', 'CI/CD', 'Figma', 'Postman', 'Linux', 'Agile'] },
];

const testimonialsData = [
  { name: "Sarah Chen", company: "TechFlow", feedback: "Devverse transformed our digital presence completely. Their technical expertise and strategic insight delivered results beyond our expectations.", initials: "SC", rating: 5, role: "CTO" },
  { name: "Marcus Rivera", company: "DataSync", feedback: "The team at Devverse understood our vision immediately. They delivered a robust platform that scaled seamlessly with our rapid growth.", initials: "MR", rating: 5, role: "CEO" },
  { name: "Emily Foster", company: "Nexus Labs", feedback: "Working with Devverse was a game-changer. Their agile approach and commitment to quality made the entire process smooth and efficient.", initials: "EF", rating: 5, role: "Product Lead" },
  { name: "David Park", company: "InnovateTech", feedback: "Exceptional quality and professionalism. Devverse's team went above and beyond to ensure our project was a success from day one.", initials: "DP", rating: 5, role: "Engineering Director" },
  { name: "Lisa Thompson", company: "CloudBase", feedback: "They didn't just build a product — they built a partnership. Devverse's dedication to understanding our needs was truly impressive.", initials: "LT", rating: 5, role: "Founder" },
];

const projectsData = [
  { title: "E-Commerce Platform", category: "Web Development", tech: ["Next.js", "Node.js", "MongoDB"], gradient: "from-sky-600 to-blue-700", size: "large" as const },
  { title: "AI Analytics Dashboard", category: "AI Solutions", tech: ["Python", "TensorFlow", "React"], gradient: "from-cyan-500 to-blue-600", size: "small" as const },
  { title: "Healthcare Mobile App", category: "Mobile Apps", tech: ["Flutter", "Firebase", "AI/ML"], gradient: "from-teal-500 to-emerald-600", size: "large" as const },
  { title: "Cloud Migration Suite", category: "Cloud Services", tech: ["AWS", "Docker", "Kubernetes"], gradient: "from-indigo-500 to-purple-600", size: "small" as const }
];

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{ duration: 0.8, ease: [0.175, 0.885, 0.32, 1.275] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [skillItems, setSkillItems] = useState<Skill[]>([]);
  const [perkItems, setPerkItems] = useState<Perk[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [projectsRes, servicesRes, testimonialsRes, skillsRes, perksRes] = await Promise.all([
        fetch('/api/projects'), fetch('/api/services'), fetch('/api/testimonials'), fetch('/api/skills'), fetch('/api/perks'),
      ]);
      if (projectsRes.ok) { const data = await projectsRes.json(); const all = data.projects || []; setProjects(all.filter((p: any) => p.isFeatured).length > 0 ? all.filter((p: any) => p.isFeatured).slice(0, 3) : all.slice(0, 3)); }
      if (servicesRes.ok) { const data = await servicesRes.json(); setServices(data.services?.slice(0, 4) || []); }
      if (testimonialsRes.ok) { const data = await testimonialsRes.json(); setTestimonials(data.testimonials?.slice(0, 5) || []); }
      if (skillsRes.ok) { const data = await skillsRes.json(); setSkillItems(data.skills || []); }
      if (perksRes.ok) { const data = await perksRes.json(); setPerkItems(data.perks || []); }
    } catch (error) { console.error('Failed to fetch data:', error); }
    finally { setLoading(false); }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">

        {/* HERO */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--bg-primary)]">
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/2 via-transparent to-purple-500/2" />
          <div className="absolute top-0 left-1/4 w-[60rem] h-[60rem] rounded-full bg-[var(--accent)]/3 blur-[150px] pointer-events-none" />

          <div className="relative z-10 w-full max-w-[90rem] mx-auto px-6 sm:px-8 lg:px-10 py-24 lg:py-0">
            <div className="grid lg:grid-cols-11 gap-8 items-center min-h-[80vh]">

              {/* Left — Bold Editorial */}
              <motion.div
                className="lg:col-span-5 relative"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                {/* Large decorative number */}
                <motion.div
                  className="absolute -top-6 -left-4 text-[120px] md:text-[160px] font-black leading-none select-none pointer-events-none"
                  style={{ color: 'var(--border)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.15 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  01
                </motion.div>

                <motion.div
                  className="relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {/* Top line with badge and decorative element */}
                  <div className="flex items-center gap-4 mb-7">
                    <div className="h-px w-8 bg-[var(--accent)]/50" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">
                      Next-Gen Partner
                    </span>
                    <div className="h-px flex-1 bg-[var(--border)]/20" />
                  </div>

                  <motion.h1
                    className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1] mb-4"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                  >
                    <span className="text-[var(--text-primary)]">
                      Transform Your
                    </span>
                    <br />
                    <span className="text-[var(--text-primary)]">
                      Ideas Into{' '}
                    </span>
                    <motion.span
                      className="gradient-text relative inline-block"
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      Digital Reality
                      <motion.span
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--accent)] to-transparent rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        style={{ transformOrigin: 'left' }}
                      />
                    </motion.span>
                  </motion.h1>

                  <motion.p
                    className="text-base md:text-lg text-[var(--text-secondary)] leading-relaxed max-w-md mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                  >
                    We build exceptional digital experiences with cutting-edge technology.
                    From web apps to AI solutions, we bring your vision to life.
                  </motion.p>

                  <motion.div
                    className="flex flex-col sm:flex-row gap-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                  >
                    <Link href="/contact" className="btn-primary inline-flex items-center gap-2 text-sm px-7 py-3.5 shadow-lg shadow-[var(--accent-glow)]/25">
                      Start Your Project
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link href="/portfolio" className="btn-secondary inline-flex items-center gap-2 text-sm px-7 py-3.5">
                      View Our Work
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </motion.div>

                  {/* Bottom metrics */}
                  <motion.div
                    className="flex items-center gap-5 mt-8 pt-5 border-t border-[var(--border)]/15 text-[11px] text-[var(--text-muted)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-green-400" />
                      10+ Years Experience
                    </span>
                    <span className="w-px h-2.5 bg-[var(--border)]/20" />
                    <span className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-blue-400" />
                      120+ Projects
                    </span>
                    <span className="w-px h-2.5 bg-[var(--border)]/20" />
                    <span className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-amber-400" />
                      50+ Clients
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Right — SaaS Product Dashboard */}
              <motion.div
                className="lg:col-span-6 relative h-[500px] md:h-[580px] hidden lg:block"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Tech3DShowcase />
              </motion.div>
            </div>

            {/* Bottom trust bar */}
            <motion.div
              className="flex items-center justify-center gap-8 pt-6 text-xs text-[var(--text-muted)] border-t border-[var(--border)]/10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-green-400" />
                99.9% Uptime
              </span>
              <span className="w-px h-2.5 bg-[var(--border)]/20" />
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-blue-400" />
                120+ Projects
              </span>
              <span className="w-px h-2.5 bg-[var(--border)]/20" />
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-amber-400" />
                24/7 Support
              </span>
              <span className="w-px h-2.5 bg-[var(--border)]/20" />
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-purple-400" />
                Global Delivery
              </span>
            </motion.div>
          </div>
        </section>

        {/* CEO VISION — Documentary Style */}
        <section className="py-24 md:py-32 relative overflow-hidden bg-[var(--bg-secondary)] border-y border-[var(--border)] documentary-section">
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230EA5E9' fill-opacity='0.3'%3E%3Cpath d='M0 0h1v40H0zM40 0h1v40H-1zM0 0v1h40V-1zM0 40v-1h40v1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-center mb-16"
            >
              <span className="badge-accent mb-4 inline-flex">Documentary</span>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[var(--text-primary)] tracking-tight" style={{ letterSpacing: '-0.03em' }}>
                The <span className="gradient-text">Vision</span>
              </h2>
              <div className="documentary-divider mx-auto mt-6" />
            </motion.div>

            <div className="space-y-10">
              <motion.blockquote
                className="text-2xl md:text-3xl lg:text-4xl text-[var(--text-primary)] font-medium leading-relaxed text-center max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <Quote className="w-10 h-10 text-[var(--accent)]/30 inline-block -mt-2 mr-2 opacity-50" />
                Technology alone doesn't solve problems. 
                Understanding the problem does.
              </motion.blockquote>

              <motion.div
                className="max-w-3xl mx-auto space-y-6 text-[var(--text-secondary)] leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
              >
                <p className="text-lg">
                  At Devverse IT Solution, we believe every business deserves technology that works as hard as they do. 
                  Our mission is to bridge the gap between ambition and reality — building digital products that don't just function, but transform.
                </p>
                <p className="text-lg">
                  We've spent years refining our approach, developing two proprietary automated systems that power everything we build:
                </p>
              </motion.div>

              <motion.div
                className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.35 }}
              >
                <div className="glass-card-static rounded-2xl p-8 relative overflow-hidden group hover:border-[var(--accent)]/50 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
                        <Store className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">System 01</div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">ZPOS</h3>
                      </div>
                    </div>
                    <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-3">
                      <span className="font-semibold text-[var(--text-secondary)]">Z Point of Sales</span> — An automated point-of-sale system purpose-built for mart, restaurant, and vendor businesses. Handles billing, inventory tracking, sales analytics, and customer management in real time.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-xs px-2 py-1 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20">Billing</span>
                      <span className="text-xs px-2 py-1 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20">Inventory</span>
                      <span className="text-xs px-2 py-1 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20">Sales Analytics</span>
                      <span className="text-xs px-2 py-1 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20">Customer Management</span>
                    </div>
                  </div>
                </div>

                <div className="glass-card-static rounded-2xl p-8 relative overflow-hidden group hover:border-[var(--accent)]/50 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-lg">
                        <Network className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">System 02</div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">ZEMS</h3>
                      </div>
                    </div>
                    <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-3">
                      <span className="font-semibold text-[var(--text-secondary)]">Z Enterprise Management System</span> — A comprehensive automated platform that runs all business operations end to end. From HR and finance to supply chain and CRM, ZEMS unifies every workflow into a single intelligent system.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-xs px-2 py-1 rounded-md bg-sky-500/10 text-[var(--accent)] border border-[var(--accent)]/20">HR</span>
                      <span className="text-xs px-2 py-1 rounded-md bg-sky-500/10 text-[var(--accent)] border border-[var(--accent)]/20">Finance</span>
                      <span className="text-xs px-2 py-1 rounded-md bg-sky-500/10 text-[var(--accent)] border border-[var(--accent)]/20">Supply Chain</span>
                      <span className="text-xs px-2 py-1 rounded-md bg-sky-500/10 text-[var(--accent)] border border-[var(--accent)]/20">CRM</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 justify-center pt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-[var(--accent-glow)]">
                  ZK
                </div>
                <div className="text-left">
                  <p className="font-bold text-[var(--text-primary)]">Zarak Khan</p>
                  <p className="text-sm text-[var(--text-muted)]">CEO &amp; Founder, Devverse IT Solution</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <ParallaxSection speed={-0.1} offset={30}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SplitSection>
                <div>
                  <SectionHeader
                    label="Why Choose Us"
                    title="Built for Excellence"
                    description="We combine deep technical expertise with a relentless focus on delivering results that matter."
                    align="left"
                  />
                  <div className="space-y-8">
                    {(perkItems.length > 0 ? perkItems : whyChooseUs).map((item: any, index: number) => (
                      <motion.div
                        key={item._id || index}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex gap-5 group cursor-default"
                      >
                        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-[var(--accent-glow)]/20">
                          {perkIconMap[item.icon] || perkIconMap.Zap}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors">{item.title}</h3>
                          <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{item.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <FloatingOrb className="top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-80 h-80 bg-[var(--accent)]/8" delay={2} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="glass-card-static rounded-3xl p-10 md:p-12 text-center relative"
                  >
                    <Layers className="w-16 h-16 text-[var(--accent)] mx-auto mb-6" />
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-4xl md:text-5xl font-bold text-[var(--accent)]"><Counter to={150} suffix="+" /></div>
                        <p className="text-[var(--text-muted)] text-sm mt-1">Projects Delivered</p>
                      </div>
                      <div>
                        <div className="text-4xl md:text-5xl font-bold text-[var(--accent)]"><Counter to={50} suffix="+" /></div>
                        <p className="text-[var(--text-muted)] text-sm mt-1">Happy Clients</p>
                      </div>
                      <div>
                        <div className="text-4xl md:text-5xl font-bold text-[var(--accent)]"><Counter to={98} suffix="%" /></div>
                        <p className="text-[var(--text-muted)] text-sm mt-1">Client Satisfaction</p>
                      </div>
                      <div>
                        <div className="text-4xl md:text-5xl font-bold text-[var(--accent)]"><Counter to={5} suffix="+" /></div>
                        <p className="text-[var(--text-muted)] text-sm mt-1">Years Experience</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </SplitSection>
            </div>
          </section>
        </ParallaxSection>

        {/* SERVICES */}
        <div className="diagonal-section">
          <section className="py-24 md:py-32 relative bg-[var(--bg-secondary)]/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader
                label="Our Services"
                title="What We Deliver"
                description="Comprehensive technology solutions engineered to accelerate your digital transformation."
              />

              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "-50px" }}
              >
                {(loading ? servicesData : services.length > 0 ? services : servicesData).map((service: any, index: number) => (
                  <motion.div
                    key={service._id || index}
                    variants={fadeInUp}
                    className="glass-card rounded-2xl p-8 group cursor-default relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl group-hover:bg-[var(--accent)]/10 transition-all" />
                    <div className="relative z-10">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--accent-muted)] text-[var(--accent)] mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-lg group-hover:shadow-[var(--accent-glow)]">
                        {service.icon || <Code2 className="w-6 h-6" />}
                      </div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">{service.title}</h3>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">{service.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {(service.features || []).slice(0, 3).map((f: string, i: number) => (
                          <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--accent-muted)] text-[var(--accent)]">{f}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                className="text-center mt-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Link href="/services" className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5">
                  Explore All Services <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </section>
        </div>

        {/* SKILLS / TECH STACK */}
        <ParallaxSection speed={0.08} offset={25}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader
                label="Our Expertise"
                title="Technology Stack"
                description="Modern tools and frameworks we use to build world-class digital products."
              />

              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "-50px" }}
              >
                {(() => {
                  const groups: Record<string, string[]> = {};
                  if (skillItems.length > 0) {
                    skillItems.forEach((s) => {
                      if (!groups[s.category]) groups[s.category] = [];
                      groups[s.category].push(s.name);
                    });
                  } else {
                    skillCategories.forEach((cat) => { groups[cat.title] = cat.skills; });
                  }
                  return Object.entries(groups).map(([title, skills], i) => (
                    <motion.div key={i} variants={fadeInUp}>
                      <SkillCategory title={title} skills={skills} />
                    </motion.div>
                  ));
                })()}
              </motion.div>
            </div>
          </section>
        </ParallaxSection>

        {/* PORTFOLIO */}
        <ParallaxSection speed={0.1} offset={40}>
          <section className="py-24 md:py-32 relative bg-[var(--bg-secondary)]/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader
                label="Our Portfolio"
                title="Featured Work"
                description="A selection of projects we have delivered with precision and care."
              />

              <motion.div
                className="grid md:grid-cols-12 gap-5 auto-rows-[280px]"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "-50px" }}
              >
                {(loading ? projectsData : projects.length > 0 ? projects : projectsData).slice(0, 4).map((project: any, index: number) => {
                  const isLarge = project.size === 'large' || index === 0 || index === 2;
                  return (
                    <motion.div
                      key={project._id || index}
                      variants={scaleIn}
                      className={`${isLarge ? 'md:col-span-7' : 'md:col-span-5'} relative rounded-2xl overflow-hidden group glass-card`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient || 'from-sky-600 to-blue-700'}`}>
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-700" />
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                          initial={{ opacity: 0.6 }}
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                      <div className="relative h-full p-6 md:p-8 flex flex-col justify-end">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent)]/20 text-[var(--accent)] border border-[var(--accent)]/30 mb-3 backdrop-blur-sm">
                            {project.category}
                          </span>
                          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{project.title}</h3>
                          <div className="flex flex-wrap gap-1.5 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            {(project.techStack || project.tech || []).slice(0, 3).map((tech: string, i: number) => (
                              <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 text-white/80 backdrop-blur-sm">{tech}</span>
                            ))}
                          </div>
                          <Link
                            href={`/portfolio/${project._id || '#'}`}
                            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-all duration-500"
                          >
                            View Project <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              <motion.div
                className="text-center mt-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Link href="/portfolio" className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5">
                  View All Projects <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </section>
        </ParallaxSection>

        {/* TESTIMONIALS — Redesigned */}
        <section className="py-24 md:py-32 relative overflow-hidden bg-[var(--bg-primary)]">
          <FloatingOrb className="top-[20%] right-[10%] w-80 h-80 bg-[var(--accent)]/5" delay={0} speed={10} />
          <FloatingOrb className="bottom-[20%] left-[10%] w-64 h-64 bg-blue-500/5" delay={3} speed={12} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader
              label="Testimonials"
              title="What Our Clients Say"
              description="Real feedback from real partnerships that drive real results."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
              {(testimonials.length > 0 ? testimonials : testimonialsData).slice(0, 6).map((t: any, i: number) => (
                <motion.div
                  key={t._id || i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`glass-card rounded-2xl p-7 relative group ${i === 0 ? 'md:col-span-2 lg:col-span-2 md:row-span-1' : ''} ${i === 0 ? 'bg-gradient-to-br from-[var(--accent)]/5 to-transparent' : ''}`}
                >
                  <Quote className={`absolute top-5 right-5 w-8 h-8 ${i === 0 ? 'text-[var(--accent)]/15' : 'text-[var(--accent)]/8'}`} />
                  
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating || 5)].map((_, ri) => (
                      <Star key={ri} className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                    ))}
                  </div>

                  <p className={`text-[var(--text-secondary)] leading-relaxed mb-6 ${i === 0 ? 'text-base' : 'text-sm'}`}>
                    &ldquo;{t.feedback}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 mt-auto">
                    <div className={`rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-white font-bold shadow-lg shadow-[var(--accent-glow)] ${i === 0 ? 'w-12 h-12 text-base' : 'w-10 h-10 text-sm'}`}>
                      {(t.name || '').split(' ').map((n: string) => n[0]).join('') || t.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[var(--text-primary)] text-sm truncate">{t.name}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[var(--text-muted)] truncate">{t.company}</span>
                        {t.role && (
                          <>
                            <span className="text-[var(--text-muted)] text-xs">•</span>
                            <span className="text-xs text-[var(--text-muted)] truncate">{t.role}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="text-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link href="/testimonials" className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5">
                Read All Reviews <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <AnimatedSection>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--primary)] via-[var(--primary-light)] to-[var(--primary)] p-12 md:p-20 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v2H24v-2h12zM36 24v2H24v-2h12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <FloatingOrb className="top-0 right-0 w-80 h-80 bg-[var(--accent)]/8" delay={0} speed={12} />
                <FloatingOrb className="bottom-0 left-0 w-64 h-64 bg-blue-500/8" delay={3} speed={10} />
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                    Ready to Start Your Project?
                  </h2>
                  <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
                    Let us help you transform your vision into a powerful digital solution that drives growth.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[var(--accent)] text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent-glow)] hover:shadow-xl hover:shadow-[var(--accent-glow)] hover:scale-105 transition-all duration-300"
                  >
                    Start Your Journey
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
        </AnimatedSection>
      </main>
      <Footer />
    </>
  );
}
