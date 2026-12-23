'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import BrandMark from './BrandMark';
import { contact, navLinks, products } from './data';

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 16);
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty('--dvx-progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const toggleButton = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';

    const getFocusable = () =>
      menu ? Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')) : [];

    const focusTimer = window.setTimeout(() => getFocusable()[0]?.focus({ preventScroll: true }), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      const target = previousFocus && previousFocus !== document.body ? previousFocus : toggleButton;
      target?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header ref={headerRef} className={`dvx-header${scrolled || open ? ' is-scrolled' : ''}${open ? ' is-menu-open' : ''}`}>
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
              ref={toggleRef}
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
        <span className="dvx-header__progress" aria-hidden="true" />
      </header>

      <div className={`dvx-menu-layer${open ? ' is-open' : ''}`} aria-hidden={!open} inert={open ? undefined : true}>
        <button type="button" className="dvx-menu-layer__scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
        <div ref={menuRef} id="dvx-site-menu" className="dvx-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="dvx-wrap dvx-menu__inner">
            <nav className="dvx-menu__nav" aria-label="Menu">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ '--dvx-i': index } as CSSProperties}
                  onClick={() => setOpen(false)}
                >
                  <small>{String(index + 1).padStart(2, '0')}</small>
                  <span>{link.name}</span>
                  <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <div className="dvx-menu__side" style={{ '--dvx-i': navLinks.length } as CSSProperties}>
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
    </>
  );
}
