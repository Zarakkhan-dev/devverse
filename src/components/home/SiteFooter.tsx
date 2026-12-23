import Link from 'next/link';
import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import BrandMark from './BrandMark';
import { contact, products } from './data';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
];

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: <Linkedin size={20} strokeWidth={1.8} aria-hidden="true" /> },
  { label: 'GitHub', href: 'https://github.com/Zarakkhan-dev', icon: <Github size={20} strokeWidth={1.8} aria-hidden="true" /> },
  {
    label: 'X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
      </svg>
    ),
  },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: <Youtube size={21} strokeWidth={1.8} aria-hidden="true" /> },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: <Instagram size={20} strokeWidth={1.8} aria-hidden="true" /> },
];

export default function SiteFooter() {
  return (
    <footer className="dvx-footer" aria-label="Site footer">
      <div className="dvx-footer__decor" aria-hidden="true">
        <img
          src="/home/footer-leaves-left.webp"
          alt=""
          width={880}
          height={576}
          loading="lazy"
          decoding="async"
          data-dvx-parallax="0.22"
          data-dvx-parallax-max="18"
        />
        <img
          src="/home/footer-leaves-right.webp"
          alt=""
          width={880}
          height={576}
          loading="lazy"
          decoding="async"
          data-dvx-parallax="0.3"
          data-dvx-parallax-max="20"
        />
      </div>

      <div className="dvx-wrap dvx-footer__inner">
        <div className="dvx-footer__top">
          <div className="dvx-footer__brand">
            <BrandMark />
            <p className="dvx-footer__tagline">
              Innovate <i aria-hidden="true" /> Build <i aria-hidden="true" /> Scale
            </p>
          </div>

          <span className="dvx-footer__rule" aria-hidden="true" />

          <nav className="dvx-footer__col" aria-label="Quick links">
            <h3>Quick Links</h3>
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.name}
              </Link>
            ))}
          </nav>

          <nav className="dvx-footer__col" aria-label="Products">
            <h3>Products</h3>
            {products.map((product) => (
              <Link key={product.name} href={product.href}>
                {product.name}
              </Link>
            ))}
            <Link href="/products" className="dvx-footer__all">
              All products
            </Link>
          </nav>

          <div className="dvx-footer__col dvx-footer__contact">
            <h3>Contact</h3>
            <a href={`mailto:${contact.email}`}>
              <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
              {contact.email}
            </a>
            <a href={`tel:${contact.phone}`}>
              <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
              {contact.phone}
            </a>
            <span>
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              {contact.location}
            </span>
          </div>

          <div className="dvx-footer__aside">
            <ul className="dvx-footer__socials">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Devverse on ${social.label}`}>
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
            <p className="dvx-footer__copy">© {new Date().getFullYear()} Devverse IT Solution. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
