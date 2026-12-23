'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  { name: 'Work', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Vision', href: '/vision' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Careers', href: '/careers' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.header
        className={`dv-nav dv-nav--reference ${scrolled ? 'dv-nav--scrolled' : ''}`}
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="dv-nav__inner dv-nav__inner--reference">
          <Link href="/" className="dv-brand dv-brand--reference" aria-label="Devverse home">
            <span className="dv-brand__symbol">D<span>.</span></span>
            <span className="dv-brand__name">DEVVERSE<small>IT SOLUTION</small></span>
          </Link>

          <nav className="dv-nav__links dv-nav__links--reference" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href || (link.href === '/portfolio' && pathname.startsWith('/portfolio/')) ? 'is-active' : ''}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="dv-nav__actions">
            <Link href="/contact" className="dv-nav__cta dv-nav__cta--reference">
              Start a project <ArrowUpRight size={13} strokeWidth={1.8} />
            </Link>
            <button
              className="dv-nav__toggle dv-nav__toggle--reference"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close navigation' : 'Open navigation'}
              aria-expanded={open}
            >
              {open ? <X size={14} strokeWidth={1.6} /> : <Menu size={14} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="dv-mobile-menu dv-mobile-menu--reference"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.035 }}
              >
                <Link href={link.href} className={pathname === link.href ? 'is-active' : ''}>
                  {link.name}<ArrowUpRight size={15} />
                </Link>
              </motion.div>
            ))}
            <Link className="dv-mobile-menu__cta" href="/contact">
              Start a project <ArrowUpRight size={15} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
