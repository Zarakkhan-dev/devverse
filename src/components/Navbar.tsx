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
  useEffect(() => { const update = () => setScrolled(window.scrollY > 28); update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  return <>
    <motion.header className={`dv-nav ${scrolled ? 'dv-nav--scrolled' : ''}`} initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .55, ease: [0.22, 1, .36, 1] }}>
      <div className="dv-nav__inner">
        <Link href="/" className="dv-brand" aria-label="Devverse home"><span className="dv-brand__symbol">D<span>.</span></span><span className="dv-brand__name">DEVVERSE<small>IT SOLUTION</small></span></Link>
        <nav className="dv-nav__links" aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href} className={pathname === link.href || (link.href === '/portfolio' && pathname.startsWith('/portfolio/')) ? 'is-active' : ''}>{link.name}</Link>)}</nav>
        <Link href="/contact" className="dv-nav__cta">Start a project <ArrowUpRight size={15} /></Link>
        <button className="dv-nav__toggle" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X size={16} /> : <Menu size={16} />}</button>
      </div>
    </motion.header>
    <AnimatePresence>{open && <motion.div className="dv-mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .22 }}>{links.map((link, i) => <motion.div key={link.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .035 }}><Link href={link.href}>{link.name}<ArrowUpRight size={16} /></Link></motion.div>)}<Link className="dv-mobile-menu__cta" href="/contact">Start a project <ArrowUpRight size={16} /></Link></motion.div>}</AnimatePresence>
  </>;
}
