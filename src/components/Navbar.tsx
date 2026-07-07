'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Vision', href: '/vision' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = stored ? stored === 'dark' : prefersDark;
    setIsDark(dark);
    document.documentElement.classList.toggle('dark', dark);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <>
      {/* Scroll state: floating pill menu */}
      <motion.nav
        className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none"
        initial={false}
        animate={scrolled ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-0.5 rounded-2xl border border-[var(--border)]/40 shadow-lg shadow-black/5 px-1.5 py-1.5" style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(16px)' }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.href)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-scroll"
                      className="absolute inset-0 bg-[var(--accent)] rounded-xl"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {!isActive && hoveredLink === link.href && (
                    <motion.span
                      layoutId="nav-hover-scroll"
                      className="absolute inset-0 bg-[var(--accent-muted)] rounded-xl"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile buttons when scrolled */}
          <div className="flex lg:hidden items-center gap-2 pointer-events-auto">
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg border border-[var(--border)]/40 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all"
              style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(16px)' }}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </motion.button>
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg border border-[var(--border)]/40 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all"
              style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(16px)' }}
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile dropdown when scrolled */}
        <AnimatePresence>
          {isOpen && scrolled && (
            <motion.div
              className="absolute top-full mt-2 left-4 right-4 pointer-events-auto"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="rounded-xl border border-[var(--border)]/40 shadow-xl p-1" style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(16px)' }}>
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-all ${
                          isActive
                            ? 'text-white bg-[var(--accent)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-muted)]'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Top state: full navbar with logo + menu + Get Started */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? '-translate-y-full'
            : 'translate-y-0 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 group relative">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-[var(--accent)] blur-xl opacity-40 group-hover:opacity-70 transition-opacity animate-glow-pulse" />
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--accent)] via-[var(--accent-hover)] to-[var(--accent-dark)] flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-[var(--accent-glow)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  D
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-[var(--text-primary)] tracking-wide group-hover:text-[var(--accent)] transition-colors">
                  Devverse IT
                </span>
                <span className="text-[10px] text-[var(--text-muted)] tracking-[0.2em] uppercase flex items-center gap-1.5">
                  <Sparkles className="w-2.5 h-2.5 text-[var(--accent)]" />
                  Solutions
                </span>
              </div>
            </Link>

            {/* Desktop nav links — visible at top */}
            <div className="hidden lg:flex items-center gap-1 bg-[var(--bg-glass)] border border-[var(--border)] rounded-2xl p-1 shadow-lg">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => setHoveredLink(link.href)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-top"
                        className="absolute inset-0 bg-[var(--accent)] rounded-xl"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    {!isActive && hoveredLink === link.href && (
                      <motion.span
                        layoutId="nav-hover-top"
                        className="absolute inset-0 bg-[var(--accent-muted)] rounded-xl"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden lg:flex relative p-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] hover:shadow-lg hover:shadow-[var(--accent-glow)]/20 transition-all duration-300"
                aria-label="Toggle theme"
              >
                <motion.div
                  key={mounted ? (isDark ? 'dark' : 'light') : 'init'}
                  initial={false}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.div>
              </motion.button>

              <Link
                href="/contact"
                className="hidden lg:inline-flex btn-primary text-sm px-6 py-2.5"
              >
                Get Started
              </Link>

              {/* Mobile toggles */}
              <div className="flex lg:hidden items-center gap-2">
                <motion.button
                  onClick={toggleTheme}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300"
                  aria-label="Toggle theme"
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.button>
                <motion.button
                  onClick={() => setIsOpen(!isOpen)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300"
                >
                  {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu when at top */}
        <AnimatePresence>
          {isOpen && !scrolled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="px-4 py-6 space-y-1 bg-[var(--bg-primary)]/95 backdrop-blur-2xl border-t border-[var(--border)] shadow-2xl">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`block px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                          isActive
                            ? 'text-white bg-[var(--accent)] shadow-lg shadow-[var(--accent-glow)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-glass)]'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4"
                >
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block w-full px-6 py-3.5 text-center text-sm font-semibold text-white rounded-full bg-[var(--accent)] shadow-lg shadow-[var(--accent-glow)] hover:shadow-xl hover:shadow-[var(--accent-glow)] transition-all duration-300 hover:scale-[1.02]"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Scroll indicator dot */}
      {!scrolled && (
        <motion.div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-5 h-9 rounded-full border-2 border-[var(--text-muted)]/30 flex justify-center pt-1.5"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 rounded-full bg-[var(--accent)]"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
