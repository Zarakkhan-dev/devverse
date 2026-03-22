'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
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
    <footer className="bg-black/60 backdrop-blur-xl border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-50 group-hover:opacity-75 transition-opacity" />
                <Image
                  src="/D.png"
                  alt="Devverse Logo"
                  width={44}
                  height={44}
                  className="relative w-11 h-11 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent tracking-wide">
                  {siteInfo?.companyName || 'Devverse IT Solution'}
                </span>
                <span className="text-[10px] text-gray-500 tracking-widest uppercase">
                  {siteInfo?.tagline || 'Innovation Hub'}
                </span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              {siteInfo?.description || 'Building exceptional digital experiences with cutting-edge technology. We transform ideas into powerful, scalable solutions that drive business growth.'}
            </p>
            {enabledSocialLinks.length > 0 && (
              <div className="flex gap-4">
                {enabledSocialLinks.map((link) => (
                  <a 
                    key={link.platform} 
                    href={link.platform === 'email' ? `mailto:${link.url}` : link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 hover:bg-purple-500/20 text-gray-400 hover:text-purple-400 transition-all duration-300"
                  >
                    {platformIcons[link.platform]}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-gray-400 hover:text-purple-400 transition-colors block">Services</Link></li>
              <li><Link href="/portfolio" className="text-gray-400 hover:text-purple-400 transition-colors block">Portfolio</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-purple-400 transition-colors block">Careers</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-purple-400 transition-colors block">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><span className="text-gray-400 block">Web Development</span></li>
              <li><span className="text-gray-400 block">Mobile Apps</span></li>
              <li><span className="text-gray-400 block">AI Solutions</span></li>
              <li><span className="text-gray-400 block">Cloud Services</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm" suppressHydrationWarning>
              © {new Date().getFullYear()} {siteInfo?.companyName || 'Devverse IT Solution'}. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
