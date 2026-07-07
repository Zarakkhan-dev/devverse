'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Quote, Target, Eye, Lightbulb, Store, Network, ArrowRight, Sparkles, CheckCircle, Zap, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { ParallaxSection, FloatingOrb, FloatingShape } from '@/components/ParallaxSection';

const manifesto = [
  "We believe technology should serve people — not the other way around. Every line of code, every architecture decision, every solution we build is driven by one question: does this solve a real problem?",
  "At Devverse IT Solution, we exist to bridge the gap between what businesses need and what technology can deliver. We don't chase trends. We chase impact.",
  "Our two proprietary automated systems — ZPOS and ZEMS — embody this philosophy. They are not just products. They are the operating system of our approach: identify inefficiencies, automate operations, and deliver results that scale.",
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay, ease: [0.175, 0.885, 0.32, 1.275] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const zposFeatures = [
  { icon: <Store className="w-5 h-5" />, label: 'Billing', desc: 'Automated invoice generation with tax calculations and multi-payment support.' },
  { icon: <Zap className="w-5 h-5" />, label: 'Inventory', desc: 'Real-time stock tracking with low-stock alerts and automatic reorder suggestions.' },
  { icon: <TrendingUp className="w-5 h-5" />, label: 'Sales Analytics', desc: 'Dashboard with daily, weekly, and monthly sales insights and trend predictions.' },
  { icon: <Users className="w-5 h-5" />, label: 'Customer Management', desc: 'Profile tracking, purchase history, and loyalty program integration.' },
];

const zemsFeatures = [
  { icon: <Users className="w-5 h-5" />, label: 'HR Management', desc: 'Employee records, payroll, attendance, and performance tracking in one place.' },
  { icon: <TrendingUp className="w-5 h-5" />, label: 'Finance & Accounting', desc: 'Automated invoicing, expense tracking, P&L statements, and tax preparation.' },
  { icon: <Network className="w-5 h-5" />, label: 'Supply Chain', desc: 'End-to-end procurement, vendor management, and logistics coordination.' },
  { icon: <Target className="w-5 h-5" />, label: 'CRM', desc: 'Full customer lifecycle management with pipeline tracking and communication logs.' },
];

export default function Vision() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
          <FloatingOrb className="top-[15%] left-[10%] w-[30rem] h-[30rem] bg-[var(--accent)]/5" delay={0} speed={10} />
          <FloatingOrb className="bottom-[15%] right-[8%] w-[24rem] h-[24rem] bg-blue-500/5" delay={3} speed={12} />
          <FloatingShape className="top-[30%] right-[20%] w-16 h-16 border border-[var(--accent)]/20 rounded-full" delay={1} />
          <FloatingShape className="bottom-[30%] left-[15%] w-12 h-12 border border-blue-500/20 rotate-45" delay={2} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="badge-accent mb-8 inline-flex"
            >
              <Eye className="w-4 h-4" />
              Our Vision
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[1.05] mb-6"
            >
              <span className="text-[var(--text-primary)]">The</span>{' '}
              <span className="gradient-text">Vision</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed"
            >
              Technology that works as hard as you do. That's the Devverse promise.
            </motion.p>
          </div>
        </section>

        {/* Manifesto */}
        <ParallaxSection speed={0.08} offset={30}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="space-y-10">
                {manifesto.map((text, i) => (
                  <FadeUp key={i} delay={i * 0.12}>
                    <p className="text-xl md:text-2xl lg:text-3xl text-[var(--text-primary)] leading-relaxed font-light">
                      {text}
                    </p>
                  </FadeUp>
                ))}
              </div>

              <FadeUp delay={0.4}>
                <div className="mt-16 p-8 md:p-10 rounded-2xl border border-[var(--border)] bg-[var(--bg-glass)] text-center">
                  <Quote className="w-10 h-10 text-[var(--accent)]/30 mx-auto mb-4" />
                  <p className="text-lg md:text-xl text-[var(--text-secondary)] italic mb-6 max-w-2xl mx-auto">
                    &ldquo;We don't build software for the sake of building. We build it to transform how businesses operate. ZPOS and ZEMS are the engines of that transformation.&rdquo;
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-base font-bold text-white shadow-lg shadow-[var(--accent-glow)]">
                      ZK
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-[var(--text-primary)]">Zarak Khan</p>
                      <p className="text-sm text-[var(--text-muted)]">CEO &amp; Founder, Devverse IT Solution</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>
          </section>
        </ParallaxSection>

        {/* ZPOS */}
        <section className="py-24 md:py-32 relative overflow-hidden bg-[var(--bg-secondary)]/50 border-y border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <FadeUp>
                <div>
                  <span className="badge-accent mb-4 inline-flex bg-amber-500/10 text-amber-500 border-amber-500/20">System 01</span>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-2">ZPOS</h2>
                  <p className="text-lg text-[var(--accent)] font-semibold mb-6">Z Point of Sales</p>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                    An <strong>automated point-of-sale system</strong> purpose-built for mart, restaurant, and vendor businesses. 
                    ZPOS handles the complete sales lifecycle — from billing and inventory to customer management and analytics — in real time, without manual intervention.
                  </p>
                  <p className="text-[var(--text-muted)] text-sm mb-8">
                    Designed for high-volume retail environments, ZPOS eliminates checkout bottlenecks, prevents stockouts, and gives business owners full visibility into their operations from any device.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {zposFeatures.map((f, i) => (
                      <div key={i} className="flex gap-3 p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border)]">
                        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                          {f.icon}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--text-primary)]">{f.label}</p>
                          <p className="text-xs text-[var(--text-muted)]">{f.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
              <FadeUp delay={0.15}>
                <div className="relative">
                  <FloatingOrb className="top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-72 h-72 bg-amber-500/8" delay={1} speed={10} />
                  <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent p-8 md:p-12 border border-amber-500/10">
                    <Store className="w-20 h-20 text-amber-500/30 mb-6" />
                    <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Automated Sales Operations</h3>
                    <ul className="space-y-3">
                      {[
                        'Real-time billing with multi-payment support',
                        'Smart inventory with auto-reorder alerts',
                        'Sales analytics & trend forecasting',
                        'Customer profiles & loyalty rewards',
                        'Multi-branch management',
                        'Offline mode with auto-sync',
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                          <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ZEMS */}
        <ParallaxSection speed={-0.08} offset={25}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <FadeUp>
                  <div className="relative lg:order-2">
                    <FloatingOrb className="top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-72 h-72 bg-sky-500/8" delay={1} speed={10} />
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-sky-500/10 via-sky-500/5 to-transparent p-8 md:p-12 border border-sky-500/10">
                      <Network className="w-20 h-20 text-[var(--accent)]/30 mb-6" />
                      <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Unified Business Operations</h3>
                      <ul className="space-y-3">
                        {[
                          'HR: payroll, attendance, performance',
                          'Finance: invoicing, expenses, P&L',
                          'Supply chain: procurement, vendors, logistics',
                          'CRM: leads, pipeline, communications',
                          'Reporting: custom dashboards & exports',
                          'Role-based access control',
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                            <CheckCircle className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </FadeUp>
                <FadeUp delay={0.15}>
                  <div className="lg:order-1">
                    <span className="badge-accent mb-4 inline-flex">System 02</span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-2">ZEMS</h2>
                    <p className="text-lg text-[var(--accent)] font-semibold mb-6">Z Enterprise Management System</p>
                    <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                      A <strong>comprehensive automated platform</strong> that runs every aspect of business operations — from HR and finance to supply chain and customer relationships. 
                      ZEMS unifies all workflows into a single intelligent system, eliminating silos and driving efficiency across the organization.
                    </p>
                    <p className="text-[var(--text-muted)] text-sm mb-8">
                      Built for growing businesses, ZEMS scales with you. Start with the modules you need and expand as your operations grow — all within one cohesive platform.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {zemsFeatures.map((f, i) => (
                        <div key={i} className="flex gap-3 p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border)]">
                          <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-sky-500/10 text-[var(--accent)] flex items-center justify-center">
                            {f.icon}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[var(--text-primary)]">{f.label}</p>
                            <p className="text-xs text-[var(--text-muted)]">{f.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Integration section */}
        <section className="py-24 md:py-28 relative overflow-hidden bg-[var(--bg-primary)] border-y border-[var(--border)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeUp>
              <span className="badge-accent mb-4 inline-flex">
                <Zap className="w-4 h-4" />
                Unified Ecosystem
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-6">
                Two Systems. One <span className="gradient-text">Ecosystem</span>.
              </h2>
              <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed mb-12">
                ZPOS and ZEMS are designed to work together or independently. A retail business might use ZPOS for the storefront and ZEMS for back-office operations — seamlessly integrated, fully automated. The result? A business that runs itself.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                <div className="tech-badge bg-amber-500/5 border-amber-500/20">
                  <span className="badge-dot bg-amber-500" />
                  <span className="font-bold">ZPOS</span>
                  <span className="text-[var(--text-muted)] font-normal hidden sm:inline">— Point of Sales</span>
                </div>
                <div className="tech-badge bg-sky-500/5 border-sky-500/20">
                  <span className="badge-dot bg-[var(--accent)]" />
                  <span className="font-bold">ZEMS</span>
                  <span className="text-[var(--text-muted)] font-normal hidden sm:inline">— Enterprise Management</span>
                </div>
              </div>

              <Link href="/contact" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
                Discuss Your Project
                <ArrowRight className="w-5 h-5" />
              </Link>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
