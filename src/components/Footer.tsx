'use client';

import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { useEffect, useState } from 'react';

type SocialLink = { platform: string; url: string; enabled: boolean };
type SiteInfo = { companyName?: string; tagline?: string; description?: string; emails?: string[]; phone?: string; location?: string; socialLinks?: SocialLink[] };
const icons: Record<string, React.ReactNode> = { github: <Github size={17} />, linkedin: <Linkedin size={17} />, twitter: <Twitter size={17} />, email: <Mail size={17} /> };

export default function Footer() {
  const [info, setInfo] = useState<SiteInfo | null>(null);
  useEffect(() => { fetch('/api/siteinfo').then(r => r.ok ? r.json() : null).then(d => d?.siteInfo && setInfo(d.siteInfo)).catch(() => {}); }, []);
  const socials = info?.socialLinks?.filter(item => item.enabled && item.url) || [];
  const email = info?.emails?.find(Boolean) || 'zarak.khan.swe@gmail.com';
  const phone = info?.phone || '+923101758072';
  const location = info?.location || 'Remote';

  return (
    <footer className="dv-footer brand-ink">
      <div className="dv-shell">
        <div className="dv-footer__top">
          <div>
            <Link href="/" className="dv-brand dv-brand--footer" aria-label="Devverse home">
              <span className="dv-brand__symbol">D<span>.</span></span>
              <span className="dv-brand__name">DEVVERSE<small>IT SOLUTION</small></span>
            </Link>
            <p>Innovate. Build. Scale. Digital engineering and product development within Z Group of Companies.</p>
            {socials.length > 0 && <div className="dv-socials">{socials.map(item => <a key={item.platform} href={item.platform === 'email' ? `mailto:${item.url}` : item.url} target="_blank" rel="noreferrer" aria-label={item.platform}>{icons[item.platform] || <ArrowUpRight size={17} />}</a>)}</div>}
          </div>
          <div><span className="dv-footer__label">QUICK LINKS</span><Link href="/">Home <ArrowUpRight size={13} /></Link><Link href="/about">About <ArrowUpRight size={13} /></Link><Link href="/services">Services <ArrowUpRight size={13} /></Link><Link href="/portfolio">Portfolio <ArrowUpRight size={13} /></Link><Link href="/vision">Vision <ArrowUpRight size={13} /></Link></div>
          <div><span className="dv-footer__label">Z GROUP PRODUCTS</span><Link href="/contact?product=Z%20Driver">Z Driver <ArrowUpRight size={13} /></Link><Link href="/contact?product=Z%20Academy">Z Academy <ArrowUpRight size={13} /></Link><Link href="/contact?product=Z%20Estate">Z Estate <ArrowUpRight size={13} /></Link><Link href="/contact?product=ZPOS">ZPOS <ArrowUpRight size={13} /></Link><Link href="/contact?product=ZEMS">ZEMS <ArrowUpRight size={13} /></Link></div>
          <div><span className="dv-footer__label">CONTACT</span><a href={`mailto:${email}`}><Mail size={14} />{email}</a><a href={`tel:${phone.replace(/\\s/g, '')}`}>☎ {phone}</a><span className="dv-footer__location">⌖ {location}</span><Link href="/contact">Start a project <ArrowUpRight size={13} /></Link></div>
        </div>
        <div className="dv-footer__bottom"><span>© {new Date().getFullYear()} Devverse IT Solution. All rights reserved.</span><span>PART OF Z GROUP OF COMPANIES · ENGINEERED WITH CARE</span></div>
      </div>
    </footer>
  );
}
