'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const links = [
  { name: 'Work', href: '/portfolio', number: '01' },
  { name: 'Services', href: '/services', number: '02' },
  { name: 'About', href: '/about', number: '03' },
  { name: 'Vision', href: '/vision', number: '04' },
  { name: 'Testimonials', href: '/testimonials', number: '05' },
  { name: 'Careers', href: '/careers', number: '06' },
];

const products = [
  { name: 'Z Driver', detail: 'Mobility' },
  { name: 'Z Academy', detail: 'Education' },
  { name: 'Z Estate', detail: 'Property' },
  { name: 'ZPOS', detail: 'Retail OS' },
  { name: 'ZEMS', detail: 'Enterprise' },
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

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <motion.header
        className={`dv-nav dv-nav--reference ${scrolled ? 'dv-nav--scrolled' : ''} ${open ? 'dv-nav--menu-open' : ''}`}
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
              className={`dv-nav__toggle dv-nav__toggle--reference ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close navigation' : 'Open navigation'}
              aria-expanded={open}
              aria-controls="dv-mobile-navigation"
              type="button"
            >
              <span className="dv-menu-glyph" aria-hidden="true"><i /><i /><i /></span>
              <span className="dv-menu-toggle-label">{open ? 'CLOSE' : 'MENU'}</span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="dv-menu-backdrop"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: .3 }}
            />
            <motion.nav
              id="dv-mobile-navigation"
              className="dv-mobile-menu dv-mobile-menu--reference"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 0 0 22px 22px)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0 round 0 0 22px 22px)' }}
              exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 0 0 22px 22px)' }}
              transition={{ duration: .58, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="dv-mobile-menu__visual" aria-hidden="true">
                <div className="dv-mobile-menu__visual-orbit dv-mobile-menu__visual-orbit--one" />
                <div className="dv-mobile-menu__visual-orbit dv-mobile-menu__visual-orbit--two" />
                <div className="dv-mobile-menu__visual-core"><span>D<span>.</span></span><small>ENGINEERED<br />TO MOVE</small></div>
                <span className="dv-mobile-menu__visual-label">DEVVERSE / DIGITAL SYSTEMS</span>
                <span className="dv-mobile-menu__visual-index">01 — 06</span>
              </div>

              <div className="dv-mobile-menu__content">
                <div className="dv-mobile-menu__heading">
                  <span><i className="dv-live-dot" /> EXPLORE DEVVERSE</span>
                  <p>Navigate<br /><em>with purpose.</em></p>
                </div>
                <div className="dv-mobile-menu__links">
                  {links.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: .18 + index * .055, duration: .42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={pathname === link.href || (link.href === '/portfolio' && pathname.startsWith('/portfolio/')) ? 'is-active' : ''}
                      >
                        <small>{link.number}</small><strong>{link.name}</strong><ArrowUpRight size={17} />
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="dv-mobile-menu__bottom">
                  <div className="dv-mobile-menu__products">
                    <span>PRODUCT ECOSYSTEM</span>
                    <div>{products.map((product) => <span key={product.name}><b>{product.name}</b><small>{product.detail}</small></span>)}</div>
                  </div>
                  <Link className="dv-mobile-menu__cta" href="/contact" onClick={() => setOpen(false)}>
                    Start a project <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
