'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SocialLink {
  platform: string;
  url: string;
  enabled: boolean;
}

interface SiteInfo {
  companyName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
}

const platformIcons: Record<string, React.ReactNode> = {
  github: <Github className="w-5 h-5" />,
  twitter: <Twitter className="w-5 h-5" />,
  linkedin: <Linkedin className="w-5 h-5" />,
  email: <Mail className="w-5 h-5" />,
};

export default function Footer() {
  const [siteInfo, setSiteInfo] = useState<SiteInfo | null>(null);

  useEffect(() => {
    fetchSiteInfo();
  }, []);

  const fetchSiteInfo = async () => {
    try {
      const res = await fetch('/api/siteinfo');
      if (res.ok) {
        const data = await res.json();
        setSiteInfo(data.siteInfo);
      }
    } catch (error) {
      console.error('Failed to fetch site info:', error);
    }
  };

  const enabledSocialLinks = siteInfo?.socialLinks?.filter(link => link.enabled && link.url) || [];

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center font-bold text-[#0F172A] text-xl shadow-lg shadow-[var(--accent-glow)] group-hover:scale-110 transition-transform">
                D
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[var(--text-primary)] tracking-wide">
                  {siteInfo?.companyName || 'Devverse IT Solution'}
                </span>
                <span className="text-[10px] text-[var(--text-muted)] tracking-widest uppercase">
                  {siteInfo?.tagline || 'Innovation Hub'}
                </span>
              </div>
            </Link>
            <p className="text-[var(--text-secondary)] mb-8 max-w-md leading-relaxed text-sm">
              {siteInfo?.description || 'Building exceptional digital experiences with cutting-edge technology. We transform ideas into powerful, scalable solutions that drive business growth.'}
            </p>
            {enabledSocialLinks.length > 0 && (
              <div className="flex gap-3">
                {enabledSocialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.platform === 'email' ? `mailto:${link.url}` : link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--accent-glow)]"
                  >
                    {platformIcons[link.platform]}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[var(--text-primary)] font-semibold mb-6 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Services', href: '/services' },
                { name: 'Portfolio', href: '/portfolio' },
                { name: 'Careers', href: '/careers' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200 text-sm flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-[var(--text-primary)] font-semibold mb-6 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-3">
              {['Web Development', 'Mobile Apps', 'AI Solutions', 'Cloud Services'].map((service) => (
                <li key={service}>
                  <span className="text-[var(--text-secondary)] text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)] mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[var(--text-muted)] text-sm" suppressHydrationWarning>
              &copy; {new Date().getFullYear()} {siteInfo?.companyName || 'Devverse IT Solution'}. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
