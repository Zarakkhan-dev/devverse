'use client';

import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { useEffect, useState } from 'react';

type SocialLink = { platform: string; url: string; enabled: boolean };
type SiteInfo = { companyName?: string; tagline?: string; description?: string; emails?: string[]; socialLinks?: SocialLink[] };
const icons: Record<string, React.ReactNode> = { github: <Github size={17} />, linkedin: <Linkedin size={17} />, twitter: <Twitter size={17} />, email: <Mail size={17} /> };

export default function Footer() {
  const [info, setInfo] = useState<SiteInfo | null>(null);
  useEffect(() => { fetch('/api/siteinfo').then(r => r.ok ? r.json() : null).then(d => d?.siteInfo && setInfo(d.siteInfo)).catch(() => {}); }, []);
  const socials = info?.socialLinks?.filter(item => item.enabled && item.url) || [];
  return <footer className="dv-footer brand-ink"><div className="dv-shell"><div className="dv-footer__top"><div><Link href="/" className="dv-brand dv-brand--footer"><span className="dv-brand__symbol">D<span>.</span></span><span className="dv-brand__name">{info?.companyName || 'DEVVERSE'}<small>{info?.tagline || 'IT SOLUTION'}</small></span></Link><p>{info?.description || 'Digital engineering and product development built around real business needs.'}</p>{socials.length > 0 && <div className="dv-socials">{socials.map(item => <a key={item.platform} href={item.platform === 'email' ? \`mailto:\${item.url}\` : item.url} target="_blank" rel="noreferrer" aria-label={item.platform}>{icons[item.platform] || <ArrowUpRight size={17} />}</a>)}</div>}</div><div><span className="dv-footer__label">EXPLORE</span><Link href="/portfolio">Selected work <ArrowUpRight size={14} /></Link><Link href="/services">Capabilities <ArrowUpRight size={14} /></Link><Link href="/about">About Devverse <ArrowUpRight size={14} /></Link><Link href="/vision">Our vision <ArrowUpRight size={14} /></Link></div><div><span className="dv-footer__label">CONNECT</span><Link href="/contact">Start a project <ArrowUpRight size={14} /></Link><Link href="/careers">Careers <ArrowUpRight size={14} /></Link>{info?.emails?.filter(Boolean).map(email => <a key={email} href={\`mailto:\${email}\`}>{email} <ArrowUpRight size={14} /></a>)}</div></div><div className="dv-footer__bottom"><span>© {new Date().getFullYear()} {info?.companyName || 'Devverse IT Solution'}. All rights reserved.</span><span>DESIGNED WITH INTENTION · ENGINEERED WITH CARE</span></div></div></footer>;
}
