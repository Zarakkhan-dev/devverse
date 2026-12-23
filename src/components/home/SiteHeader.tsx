'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import BrandMark from './BrandMark';
import { contact, navLinks, products } from './data';

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className={`dvx-header${scrolled || open ? ' is-scrolled' : ''}`}>
        <div className="dvx-wrap dvx-header__inner">
          <BrandMark />

          <nav className="dvx-nav" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(`${link.href}/`));
              return (
                <Link key={link.href} href={link.href} className={isActive ? 'is-active' : undefined} aria-current={isActive ? 'page' : undefined}>
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="dvx-header__actions">
            <Link href="/contact" className="dvx-btn dvx-btn--dark dvx-btn--sm dvx-header__cta">
              Start a project <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className={`dvx-burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="dvx-site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="dvx-menu-layer">
          <button type="button" className="dvx-menu-layer__scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
          <div id="dvx-site-menu" className="dvx-menu" role="dialog" aria-modal="true" aria-label="Site menu">
            <div className="dvx-wrap dvx-menu__inner">
              <nav className="dvx-menu__nav" aria-label="Menu">
                {navLinks.map((link, index) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                    <small>{String(index + 1).padStart(2, '0')}</small>
                    <span>{link.name}</span>
                    <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                ))}
              </nav>

              <div className="dvx-menu__side">
                <div>
                  <span className="dvx-menu__label">Product ecosystem</span>
                  <div className="dvx-menu__products">
                    {products.map((product) => (
                      <Link key={product.name} href={product.href} onClick={() => setOpen(false)}>
                        <b>{product.name}</b>
                        <small>{product.tagline}</small>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="dvx-menu__contact">
                  <span className="dvx-menu__label">Get in touch</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                  <p>Remote — working with teams worldwide.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
