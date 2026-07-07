'use client';

import { useRef, ReactNode, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export function ParallaxSection({ children, className = '', speed = 0.3, offset = 0 }: { children: ReactNode; className?: string; speed?: number; offset?: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="relative z-10">{children}</motion.div>
    </div>
  );
}

export function ParallaxBg({ className = '' }: { className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div style={{ y, scale }} className={`absolute inset-0 ${className}`} />
    </div>
  );
}

export function FloatingOrb({ className, delay = 0, speed = 8 }: { className: string; delay?: number; speed?: number }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.05, 1] }}
      transition={{ duration: speed, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export function FloatingShape({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 7, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export function SectionHeader({ label, title, description, align = 'center' }: { label?: string; title: string; description?: string; align?: 'center' | 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${align === 'left' ? 'text-left' : 'text-center'}`}
    >
      {label && (
        <span className="badge-accent mb-4 inline-flex">{label}</span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-4 leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function TextReveal({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <span ref={ref} className={`inline ${className}`}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={{ y: '100%', rotateX: -90 }}
            animate={isInView ? { y: 0, rotateX: 0 } : { y: '100%', rotateX: -90 }}
            transition={{ duration: 0.6, delay: delay + i * 0.05, ease: [0.175, 0.885, 0.32, 1.275] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Counter({ from = 0, to, suffix = '', prefix = '', className = '' }: { from?: number; to: number; suffix?: string; prefix?: string; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(from);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      const duration = 2000;
      const steps = 60;
      const increment = (to - from) / steps;
      let current = from;
      const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= to) || (increment < 0 && current <= to)) {
          setCount(to);
          clearInterval(timer);
        } else {
          setCount(Math.round(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, from, to, hasAnimated]);

  return <span ref={ref} className={className}>{prefix}{count}{suffix}</span>;
}

export function DiagonalSection({ children, className = '', reverse = false }: { children: ReactNode; className?: string; reverse?: boolean }) {
  return (
    <div className={`${reverse ? 'diagonal-section-reverse' : 'diagonal-section'} ${className}`}>
      {children}
    </div>
  );
}

export function VisionCard({ quote, author, role, badges }: { quote: string; author: string; role: string; badges: { name: string; desc: string }[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="relative">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.175, 0.885, 0.32, 1.275] }}
        className="glass-card-static rounded-3xl p-10 md:p-14 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[var(--accent)]/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl">
          <motion.svg
            className="w-12 h-12 text-[var(--accent)]/30 mb-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </motion.svg>

          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-[var(--text-primary)] leading-relaxed font-medium mb-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {quote}
          </motion.p>

          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-[var(--accent-glow)]">
              {author.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-bold text-[var(--text-primary)]">{author}</p>
              <p className="text-sm text-[var(--text-muted)]">{role}</p>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {badges.map((badge) => (
              <div key={badge.name} className="tech-badge">
                <span className="badge-dot" />
                <span className="font-bold">{badge.name}</span>
                <span className="text-[var(--text-muted)] font-normal hidden sm:inline">— {badge.desc}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export function NumberedFeature({ num, title, description, active = false }: { num: string; title: string; description: string; active?: boolean }) {
  return (
    <div className={`flex gap-6 group cursor-default ${active ? 'opacity-100' : 'opacity-40 hover:opacity-60'} transition-opacity`}>
      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[var(--accent-muted)] flex items-center justify-center">
        <span className="text-lg font-bold text-[var(--accent)]">{num}</span>
      </div>
      <div>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">{title}</h3>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export function SplitSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${className}`}>
      {children}
    </div>
  );
}

export function FloatingBadge({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={`floating-badge cursor-default ${className}`}
      animate={{ y: [0, -8, 0], opacity: [0.85, 1, 0.85] }}
      transition={{ duration: 4 + delay, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

function SyncIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}

function ZapIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function TrendingIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

export function Tech3DShowcase() {
  const [hovered, setHovered] = useState(false);
  const [count, setCount] = useState(0);
  const [activeTab, setActiveTab] = useState<'zpos' | 'zems'>('zpos');

  useEffect(() => {
    const t = setInterval(() => {
      setCount((c) => (c + 1) % 100);
      setActiveTab((prev) => (prev === 'zpos' ? 'zems' : 'zpos'));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const zposData = {
    revenue: '$94.2k',
    orders: '2,847',
    satisfaction: '98.2%',
    bars: [35, 55, 40, 70, 50, 85, 60, 45, 75, 65, 40, 80],
  };

  const zemsData = {
    revenue: '$128.4k',
    orders: '3,521',
    satisfaction: '96.7%',
    bars: [50, 40, 65, 55, 80, 45, 70, 60, 85, 50, 75, 65],
  };

  const current = activeTab === 'zpos' ? zposData : zemsData;

  return (
    <div
      className="relative w-full h-full flex items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/3 via-transparent to-purple-500/3 rounded-3xl" />

      {/* Main product console panel */}
      <motion.div
        className="relative w-full max-w-[520px] rounded-2xl overflow-hidden border shadow-2xl"
        style={{
          background: 'var(--bg-glass)',
          borderColor: 'var(--border)',
          backdropFilter: 'blur(20px)',
        }}
        animate={{
          y: hovered ? -4 : 0,
          boxShadow: hovered
            ? '0 20px 60px rgba(14,165,233,0.15)'
            : '0 8px 32px rgba(0,0,0,0.08)',
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Console header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)]/30">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
            </div>
            <span className="text-xs font-semibold text-[var(--text-primary)]">Product Console</span>
          </div>
          <div className="flex items-center gap-2">
            <motion.div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-medium"
              style={{ background: '#0EA5E920', color: '#0EA5E9' }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Live
            </motion.div>
            <span className="text-[10px] text-[var(--text-muted)] font-mono">
              {String(new Date().getHours()).padStart(2, '0')}:
              {String(new Date().getMinutes()).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Product tabs */}
        <div className="flex border-b border-[var(--border)]/20">
          {(['zpos', 'zems'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab
                  ? 'text-[var(--text-primary)] border-b-2'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
              }`}
              style={{
                borderBottomColor: activeTab === tab ? 'var(--accent)' : 'transparent',
                background: activeTab === tab ? `${tab === 'zpos' ? '#0EA5E9' : '#7C3AED'}12` : 'transparent',
              }}
            >
              {tab === 'zpos' ? 'ZPOS' : 'ZEMS'}
            </button>
          ))}
        </div>

        {/* Console body */}
        <div className="p-5">
          {/* Stats row */}
          <motion.div
            className="grid grid-cols-3 gap-3 mb-5"
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {[
              { label: 'Revenue', value: current.revenue, change: '+12.5%', color: '#0EA5E9' },
              { label: activeTab === 'zpos' ? 'Orders' : 'Processes', value: current.orders, change: '+8.2%', color: '#10B981' },
              { label: 'Satisfaction', value: current.satisfaction, change: '+3.1%', color: '#8B5CF6' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="rounded-xl p-3 border"
                style={{ borderColor: 'var(--border)', background: `${stat.color}08` }}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-[10px] text-[var(--text-muted)] font-medium mb-1">{stat.label}</div>
                <div className="text-sm font-bold text-[var(--text-primary)]">{stat.value}</div>
                <motion.div
                  className="text-[9px] font-semibold flex items-center gap-1"
                  style={{ color: stat.color }}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <TrendingIcon />
                  {stat.change}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Chart area */}
          <div className="rounded-xl p-4 border border-[var(--border)]/30 mb-4" style={{ background: 'var(--bg-primary)/40' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold text-[var(--text-primary)]">Monthly Performance</span>
              <span className="text-[10px] text-[var(--text-muted)]">{activeTab === 'zpos' ? 'POS Network' : 'Enterprise Cloud'}</span>
            </div>
            <div className="flex items-end gap-1.5 h-24">
              {current.bars.map((h, i) => (
                <motion.div
                  key={`${activeTab}-${i}`}
                  className="flex-1 rounded-t-sm"
                  style={{
                    background: activeTab === 'zpos'
                      ? `linear-gradient(180deg, #0EA5E9, #0EA5E960)`
                      : `linear-gradient(180deg, #7C3AED, #7C3AED60)`,
                  }}
                  initial={{ height: '0%' }}
                  animate={{
                    height: `${h}%`,
                    opacity: count > i * 8 ? 1 : 0.3,
                  }}
                  transition={{ duration: 0.5, delay: i * 0.03 }}
                />
              ))}
            </div>
          </div>

          {/* Activity row */}
          <div className="flex items-center gap-3">
            <motion.div
              className="flex-1 rounded-lg px-3 py-2 border border-[var(--border)]/20 flex items-center gap-2"
              animate={{ x: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-[10px] text-[var(--text-muted)] truncate">
                {activeTab === 'zpos' ? (
                  <>Processing <span className="text-[var(--text-primary)] font-medium">ZPOS</span> transactions...</>
                ) : (
                  <>Syncing <span className="text-[var(--text-primary)] font-medium">ZEMS</span> enterprise data...</>
                )}
              </span>
            </motion.div>
            <motion.div
              className="w-8 h-8 rounded-lg border border-[var(--border)]/20 flex items-center justify-center shrink-0"
              style={{ color: activeTab === 'zpos' ? '#0EA5E9' : '#7C3AED' }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <SyncIcon />
            </motion.div>
          </div>

          {/* Bottom status bar */}
          <div className="mt-3 pt-3 border-t border-[var(--border)]/20 flex items-center justify-between text-[9px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-green-400" />
              All systems operational
            </span>
            <span className="font-mono">
              {count}% {activeTab === 'zpos' ? 'processed' : 'synced'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Floating badges */}
      <motion.div
        className="absolute -top-2 -right-2 px-3 py-1.5 rounded-xl border shadow-lg text-[10px] font-bold flex items-center gap-1.5"
        style={{
          background: 'var(--bg-glass)',
          borderColor: 'var(--border)',
          color: '#0EA5E9',
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ZapIcon />
        +24.3% growth
      </motion.div>
      <motion.div
        className="absolute -bottom-1 -left-3 px-3 py-1.5 rounded-xl border shadow-lg text-[10px] font-bold flex items-center gap-1.5"
        style={{
          background: 'var(--bg-glass)',
          borderColor: 'var(--border)',
          color: '#8B5CF6',
        }}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SyncIcon />
        Real-time sync
      </motion.div>

      {/* Product badges */}
      <motion.div
        className="absolute top-[15%] -right-6 w-12 h-12 rounded-xl shadow-lg flex items-center justify-center text-xs font-bold"
        style={{
          background: 'linear-gradient(135deg, #0EA5E9, #0284C7)',
          color: 'white',
        }}
        animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        Z
      </motion.div>
      <motion.div
        className="absolute bottom-[20%] -left-5 w-10 h-10 rounded-xl shadow-lg flex items-center justify-center text-[10px] font-bold"
        style={{
          background: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
          color: 'white',
        }}
        animate={{ y: [0, 6, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        E
      </motion.div>
    </div>
  );
}

export function SkillCategory({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div className="glass-card rounded-xl p-5 group">
      <h4 className="text-sm font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">{title}</h4>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((s, i) => (
          <span key={i} className="skill-item text-xs py-1 px-2.5">{s}</span>
        ))}
      </div>
    </div>
  );
}

export const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.07 } }
};

export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};
