'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Send, MapPin, Mail, Phone, CheckCircle, Loader2, Sparkles, MessageCircle, Clock, ArrowRight, Star, Shield } from 'lucide-react';
import { useToast } from '@/components/Toast';
import { ParallaxSection, FloatingOrb, FloatingShape } from '@/components/ParallaxSection';

interface WorkingHours { day: string; hours: string; closed?: boolean; }
interface SiteInfo { address: string; emails: string[]; phones: string[]; workingHours: WorkingHours[]; }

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

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [siteInfo, setSiteInfo] = useState<SiteInfo | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { showToast } = useToast();

  useEffect(() => { fetch('/api/siteinfo').then(async r => { if (r.ok) { const d = await r.json(); setSiteInfo(d.siteInfo); } }).catch(() => {}); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error();
      setSubmitted(true); setForm({ name: '', email: '', message: '' });
      showToast('success', 'Message sent successfully! We will contact you shortly.');
    } catch { showToast('error', 'Failed to send message. Please try again.'); }
    finally { setSubmitting(false); }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230EA5E9' fill-opacity='0.4'%3E%3Cpath d='M0 0h1v40H0zM40 0h1v40H-1zM0 0v1h40V-1zM0 40v-1h40v1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
          <FloatingOrb className="top-[20%] left-[15%] w-80 h-80 bg-[var(--accent)]/8" delay={0} />
          <FloatingOrb className="bottom-[25%] right-[12%] w-96 h-96 bg-blue-500/8" delay={3} />
          <FloatingShape className="top-[40%] right-[25%] w-12 h-12 border border-[var(--accent)]/20 rounded-full" delay={1} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="badge-accent mb-8 inline-flex"><Sparkles className="w-4 h-4" />We would love to hear from you</div>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6">
              <span className="text-[var(--text-primary)]">Get in</span>{' '}
              <span className="gradient-text">Touch</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              Have a project in mind? Send us a message and we will respond as soon as possible.
            </motion.p>
          </div>
        </section>

        {/* Contact Form + Info */}
        <ParallaxSection speed={0.1} offset={40}>
          <section className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-5 gap-10">
                {/* Info sidebar */}
                <div className="lg:col-span-2 space-y-6">
                  <FadeUp>
                    <div className="glass-card rounded-2xl p-8 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center">
                            <MapPin className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg font-bold text-[var(--text-primary)]">Address</h3>
                        </div>
                        <p className="text-[var(--text-secondary)] text-sm leading-relaxed whitespace-pre-line">
                          {siteInfo?.address || '123 Tech Avenue, Innovation District\nSan Francisco, CA 94102'}
                        </p>
                      </div>
                    </div>
                  </FadeUp>

                  <FadeUp delay={0.1}>
                    <div className="glass-card rounded-2xl p-8 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center">
                            <Mail className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg font-bold text-[var(--text-primary)]">Email</h3>
                        </div>
                        <div className="text-[var(--text-secondary)] text-sm space-y-2">
                          {siteInfo?.emails?.map((e, i) => <p key={i} className="hover:text-[var(--accent)] transition-colors">{e}</p>) || <><p className="hover:text-[var(--accent)] transition-colors">hello@devverse.tech</p><p className="hover:text-[var(--accent)] transition-colors">careers@devverse.tech</p></>}
                        </div>
                      </div>
                    </div>
                  </FadeUp>

                  <FadeUp delay={0.2}>
                    <div className="glass-card rounded-2xl p-8 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center">
                            <Phone className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg font-bold text-[var(--text-primary)]">Phone</h3>
                        </div>
                        <div className="text-[var(--text-secondary)] text-sm space-y-2">
                          {siteInfo?.phones?.map((p, i) => <p key={i} className="hover:text-[var(--accent)] transition-colors">{p}</p>) || <p className="hover:text-[var(--accent)] transition-colors">+1 (555) 123-4567</p>}
                        </div>
                      </div>
                    </div>
                  </FadeUp>

                  <FadeUp delay={0.3}>
                    <div className="glass-card rounded-2xl p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center">
                          <Clock className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">Working Hours</h3>
                      </div>
                      <div className="space-y-3">
                        {siteInfo?.workingHours?.map((s, i) => (
                          <div key={i} className="flex items-center justify-between py-1.5 border-b border-[var(--border)] last:border-0">
                            <span className="text-sm text-[var(--text-secondary)]">{s.day}</span>
                            <span className={`text-sm font-medium ${s.closed ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
                              {s.closed ? 'Closed' : s.hours}
                            </span>
                          </div>
                        )) || <>
                          <div className="flex items-center justify-between py-1.5 border-b border-[var(--border)] last:border-0">
                            <span className="text-sm text-[var(--text-secondary)]">Mon - Fri</span>
                            <span className="text-sm font-medium text-[var(--text-primary)]">9:00 AM - 6:00 PM</span>
                          </div>
                          <div className="flex items-center justify-between py-1.5 border-b border-[var(--border)] last:border-0">
                            <span className="text-sm text-[var(--text-secondary)]">Saturday</span>
                            <span className="text-sm font-medium text-[var(--text-primary)]">10:00 AM - 4:00 PM</span>
                          </div>
                          <div className="flex items-center justify-between py-1.5 border-b border-[var(--border)] last:border-0">
                            <span className="text-sm text-[var(--text-secondary)]">Sunday</span>
                            <span className="text-sm font-medium text-[var(--text-muted)]">Closed</span>
                          </div>
                        </>}
                      </div>
                    </div>
                  </FadeUp>
                </div>

                {/* Form */}
                <div className="lg:col-span-3">
                  <FadeUp delay={0.1}>
                    <div className="glass-card rounded-2xl p-8 md:p-10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--accent)]/5 rounded-full blur-3xl" />
                      <div className="relative z-10">
                        {submitted ? (
                          <motion.div className="text-center py-16" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 text-green-400 mb-6">
                              <CheckCircle className="w-10 h-10" />
                            </motion.div>
                            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3">Message Sent!</h3>
                            <p className="text-[var(--text-secondary)] mb-8 max-w-md mx-auto">Thank you for reaching out. We will get back to you within 24 hours.</p>
                            <button onClick={() => setSubmitted(false)}
                              className="btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm">
                              Send Another <Send className="w-4 h-4" />
                            </button>
                          </motion.div>
                        ) : (
                          <>
                            <div className="flex items-center gap-3 mb-8">
                              <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center">
                                <MessageCircle className="w-5 h-5" />
                              </div>
                              <div>
                                <h2 className="text-xl font-bold text-[var(--text-primary)]">Send Us a Message</h2>
                                <p className="text-sm text-[var(--text-muted)]">Fill out the form below and we'll get back to you.</p>
                              </div>
                            </div>
                            <form onSubmit={handleSubmit} className="space-y-5">
                              <div className="grid sm:grid-cols-2 gap-5">
                                <div className="relative">
                                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Your Name</label>
                                  <input
                                    type="text" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                                    onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)}
                                    className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all ${
                                      focusedField === 'name' ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/30 shadow-lg shadow-[var(--accent-glow)]/10' : 'border-[var(--border)]'
                                    }`}
                                    placeholder="John Doe"
                                  />
                                </div>
                                <div className="relative">
                                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Email Address</label>
                                  <input
                                    type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                                    onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
                                    className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all ${
                                      focusedField === 'email' ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/30 shadow-lg shadow-[var(--accent-glow)]/10' : 'border-[var(--border)]'
                                    }`}
                                    placeholder="john@example.com"
                                  />
                                </div>
                              </div>
                              <div className="relative">
                                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Message</label>
                                <textarea
                                  required rows={5} value={form.message} onChange={(e) => setForm({...form, message: e.target.value})}
                                  onFocus={() => setFocusedField('message')} onBlur={() => setFocusedField(null)}
                                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all resize-none ${
                                    focusedField === 'message' ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/30 shadow-lg shadow-[var(--accent-glow)]/10' : 'border-[var(--border)]'
                                  }`}
                                  placeholder="Tell us about your project, idea, or question..."
                                />
                              </div>
                              <button type="submit" disabled={submitting}
                                className="w-full px-8 py-4 bg-[var(--accent)] text-white font-semibold rounded-full hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent-glow)] hover:shadow-xl hover:shadow-[var(--accent-glow)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group">
                                {submitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</> : <><Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" /> Send Message</>}
                              </button>
                            </form>
                          </>
                        )}
                      </div>
                    </div>
                  </FadeUp>
                </div>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Trust badges */}
        <section className="py-16 relative bg-[var(--bg-secondary)]/30 border-y border-[var(--border)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <Shield className="w-4 h-4 text-[var(--accent)]" /> End-to-End Encryption
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <Clock className="w-4 h-4 text-[var(--accent)]" /> 24hr Response Time
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <Star className="w-4 h-4 text-[var(--accent)]" /> 98% Client Satisfaction
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <MapPin className="w-4 h-4 text-[var(--accent)]" /> Global Support
              </div>
            </motion.div>
          </div>
        </section>

        {/* CEO Vision */}
        <section className="py-24 md:py-28 relative overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border)] documentary-section">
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
                Every conversation starts with understanding your unique challenges. Through ZPOS and ZEMS, our proprietary automated systems, we map your ecosystem and deliver solutions that create lasting impact.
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
      </main>
      <Footer />
    </>
  );
}
