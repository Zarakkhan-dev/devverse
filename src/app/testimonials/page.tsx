'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Star, Quote, Loader2, ChevronLeft, ChevronRight, Sparkles, MessageCircle } from 'lucide-react';
import { Testimonial } from '@/types';
import { ParallaxSection, FloatingOrb, FloatingShape, SectionHeader, staggerContainer, fadeInUp } from '@/components/ParallaxSection';

const fallback = [
  { _id: 't1', name: 'Sarah Chen', company: 'TechFlow', feedback: 'Devverse transformed our digital presence completely. Their technical expertise and strategic insight delivered results beyond our expectations.', rating: 5, role: 'CTO' },
  { _id: 't2', name: 'Marcus Rivera', company: 'DataSync', feedback: 'The team understood our vision immediately. They delivered a robust platform that scaled seamlessly with our growth.', rating: 5, role: 'CEO' },
  { _id: 't3', name: 'Emily Foster', company: 'Nexus Labs', feedback: 'Working with Devverse was a game-changer. Their agile approach and commitment to quality made the entire process smooth and efficient.', rating: 5, role: 'Product Lead' },
  { _id: 't4', name: 'James Mitchell', company: 'CloudBase', feedback: 'Outstanding technical capability paired with genuine business understanding. They don\'t just build software — they build solutions.', rating: 5, role: 'Engineering Director' },
  { _id: 't5', name: 'Lisa Park', company: 'Quantum AI', feedback: 'From concept to deployment, Devverse demonstrated exceptional professionalism. Our AI platform launch was flawless.', rating: 5, role: 'Founder' },
  { _id: 't6', name: 'David Kim', company: 'ScaleUp Inc', feedback: 'Their team integrated seamlessly with ours. The collaboration was smooth, transparent, and the results exceeded every benchmark we set.', rating: 5, role: 'VP Engineering' },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [idx, setIdx] = useState(0);
  useEffect(() => { fetch('/api/testimonials').then(async r => { if (r.ok) { const d = await r.json(); setTestimonials(d.testimonials || []); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  const display = loading || testimonials.length === 0 ? fallback : testimonials;
  const next = () => setIdx((p) => (p + 1) % display.length);
  const prev = () => setIdx((p) => (p - 1 + display.length) % display.length);

  if (loading && testimonials.length === 0) return (
    <><Navbar /><main className="flex-1 pt-20 flex items-center justify-center min-h-screen bg-[var(--bg-primary)]"><Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" /></main><Footer /></>
  );

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* HERO */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
          <FloatingOrb className="top-[20%] right-[20%] w-80 h-80 bg-[var(--accent)]/8" delay={0} />
          <FloatingOrb className="bottom-[25%] left-[15%] w-96 h-96 bg-blue-500/8" delay={3} />
          <FloatingShape className="top-[40%] left-[25%] w-12 h-12 border border-[var(--accent)]/20 rounded-full" delay={1} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="badge-accent mb-8 inline-flex"
            >
              <MessageCircle className="w-4 h-4" />
              What our clients say
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
            >
              <span className="text-[var(--text-primary)]">Client</span>{' '}
              <span className="gradient-text">Testimonials</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto"
            >
              Don't just take our word for it. Here is what our clients say about working with Devverse.
            </motion.p>
          </div>
        </section>

        {/* Featured Slider */}
        <ParallaxSection speed={0.12} offset={50}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Featured" title="What People Are Saying" description="Real feedback from real partnerships that drive real results." />
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
                className="glass-card rounded-3xl p-10 md:p-14 text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)]/5 rounded-full blur-3xl" />
                <Quote className="absolute top-8 left-8 w-14 h-14 text-[var(--accent)]/10" />
                <div className="relative z-10">
                  <div className="flex items-center justify-center gap-1 mb-8">
                    {[...Array(display[idx]?.rating || 5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.06 }}
                      >
                        <Star className="w-5 h-5 fill-[var(--accent)] text-[var(--accent)]" />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-lg md:text-xl lg:text-2xl text-[var(--text-primary)] leading-relaxed mb-10 italic max-w-2xl mx-auto">
                    &ldquo;{display[idx].feedback}&rdquo;
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-[var(--accent-glow)]">
                      {display[idx].name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-[var(--text-primary)]">{display[idx].name}</p>
                      <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                        <span>{(display[idx] as any).company || 'Client'}</span>
                        {(display[idx] as any).role && (
                          <>
                            <span>•</span>
                            <span>{(display[idx] as any).role}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {display.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-8">
                  <button onClick={prev} className="p-3 rounded-xl glass border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--accent-glow)]/20">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-2">
                    {display.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIdx(i)}
                        className={`h-2 rounded-full transition-all duration-500 ${
                          i === idx ? 'w-8 bg-[var(--accent)] shadow-lg shadow-[var(--accent-glow)]' : 'w-2 bg-[var(--text-muted)]/30 hover:bg-[var(--text-muted)]/50'
                        }`}
                      />
                    ))}
                  </div>
                  <button onClick={next} className="p-3 rounded-xl glass border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--accent-glow)]/20">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </section>
        </ParallaxSection>

        {/* All Testimonials Grid */}
        <section className="py-24 md:py-32 relative bg-[var(--bg-secondary)]/50 overflow-hidden">
          <FloatingOrb className="top-[10%] left-[5%] w-72 h-72 bg-[var(--accent)]/5" delay={0} speed={10} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader title="More Client Stories" description="Here is what others have said about their experience working with us." />
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {display.map((t, i) => (
                <motion.div
                  key={t._id || i}
                  variants={fadeInUp}
                  className={`glass-card rounded-2xl p-7 group relative ${i === 0 ? 'bg-gradient-to-br from-[var(--accent)]/5 to-transparent' : ''}`}
                >
                  <Quote className="absolute top-5 right-5 w-8 h-8 text-[var(--accent)]/8" />
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating || 5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                    ))}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 line-clamp-4">
                    &ldquo;{t.feedback}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent)]/80 to-[var(--accent-hover)]/80 flex items-center justify-center text-xs font-bold text-white shadow-md">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{t.name}</p>
                      <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] truncate">
                        <span>{(t as any).company || 'Client'}</span>
                        {(t as any).role && (
                          <>
                            <span>•</span>
                            <span>{(t as any).role}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
