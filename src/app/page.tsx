'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, ArrowRight, Code2, Layers3, BrainCircuit, Cloud,
  Smartphone, Database, ShieldCheck, Workflow, Box, GraduationCap,
  Building2, ShoppingBag, Network, MoveUpRight, ChevronRight
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImmersiveVisual from '@/components/ImmersiveVisual';
import type { Project, Service, Testimonial, Skill, Perk } from '@/types';

type SiteInfo = { companyName?: string; tagline?: string; description?: string };
const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: .16 },
  transition: { duration: .72, ease: [0.22, 1, 0.36, 1] as const },
};
const serviceIcons: Record<string, React.ReactNode> = {
  Code2: <Code2 />, Smartphone: <Smartphone />, Brain: <BrainCircuit />,
  Cloud: <Cloud />, Database: <Database />, Shield: <ShieldCheck />,
  Server: <Workflow />, Layers: <Layers3 />,
};
const products = [
  { name: 'Z Driver', category: '01 / MOBILITY', description: 'Mobility and driver workflows', icon: <Network />, visual: 'driver', href: '/contact?product=Z%20Driver' },
  { name: 'Z Academy', category: '02 / EDUCATION', description: 'A dedicated digital learning platform', icon: <GraduationCap />, visual: 'academy', href: '/contact?product=Z%20Academy' },
  { name: 'Z Estate', category: '03 / REAL ESTATE', description: 'Real estate experiences and operations', icon: <Building2 />, visual: 'estate', href: '/contact?product=Z%20Estate' },
  { name: 'ZPOS', category: '04 / RETAIL & HOSPITALITY', description: 'Point-of-sale and business operations', icon: <ShoppingBag />, visual: 'zpos', href: '/contact?product=ZPOS' },
  { name: 'ZEMS', category: '05 / ENTERPRISE', description: 'Connected enterprise management', icon: <Layers3 />, visual: 'zems', href: '/contact?product=ZEMS' },
];

function ProductArtwork({ type }: { type: string }) {
  if (type === 'driver') return <svg viewBox="0 0 260 120" role="img" aria-label="Z Driver mobility vehicle illustration"><defs><linearGradient id="carPaint" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#59665a"/><stop offset=".55" stopColor="#202923"/><stop offset="1" stopColor="#899187"/></linearGradient><linearGradient id="glass" x1="0" x2="1"><stop stopColor="#dce5dc"/><stop offset="1" stopColor="#77877e"/></linearGradient></defs><ellipse cx="132" cy="101" rx="102" ry="9" fill="#6d775f" opacity=".18"/><path d="M33 77 49 57q9-11 29-13l45-21q16-8 34 2l34 24q18 3 29 18l9 10-8 13H35z" fill="url(#carPaint)" stroke="#283329" strokeWidth="2"/><path d="m83 45 42-17q14-6 27 1l29 21H72z" fill="url(#glass)" stroke="#59675d" strokeWidth="2"/><path d="m128 30-4 21m30-20 24 19" stroke="#8e9a8d" strokeWidth="2"/><path d="M39 76h183" stroke="#c8f169" strokeWidth="2" opacity=".8"/><circle cx="72" cy="87" r="17" fill="#20251f"/><circle cx="72" cy="87" r="8" fill="#aeb7a9"/><circle cx="190" cy="87" r="17" fill="#20251f"/><circle cx="190" cy="87" r="8" fill="#aeb7a9"/><path d="m218 66 9 4-3 7h-12" fill="#d8e5bc"/></svg>;
  if (type === 'academy') return <svg viewBox="0 0 260 120" role="img" aria-label="Z Academy graduation cap illustration"><path d="m36 45 92-31 96 31-96 32z" fill="#242a23" stroke="#68735d" strokeWidth="2"/><path d="m74 58 54 19 55-19v26q-53 31-109 0z" fill="#4b5748"/><path d="m223 45v38" stroke="#a4bf5a" strokeWidth="3"/><circle cx="223" cy="86" r="5" fill="#c8f169"/><path d="M92 83v13q36 24 74 0V83" fill="none" stroke="#c6d0bb" strokeWidth="3"/><path d="M117 44h26" stroke="#dce4d6" strokeWidth="2" opacity=".8"/></svg>;
  if (type === 'estate') return <svg viewBox="0 0 260 120" role="img" aria-label="Z Estate modern property illustration"><path d="m35 58 90-48 103 48v52H35z" fill="#d8ded1" stroke="#596453" strokeWidth="2"/><path d="m35 58 90-48 103 48" fill="none" stroke="#303a30" strokeWidth="5"/><path d="M53 58h151v52H53z" fill="#aeb9a8"/><path d="M68 72h32v38H68zm48-1h34v39h-34zm52 0h25v39h-25z" fill="#53685f"/><path d="M70 77h28m-28 8h28m-28 8h28m24-21h30m-30 8h30m-30 8h30" stroke="#cbd9c8" strokeWidth="2"/><path d="m35 110 90-14 103 14" fill="none" stroke="#455044" strokeWidth="2"/><path d="M19 111h222" stroke="#87947e" strokeWidth="3"/></svg>;
  if (type === 'zpos') return <svg viewBox="0 0 260 120" role="img" aria-label="ZPOS point of sale terminal illustration"><path d="m67 27 96-15q10-2 13 8l14 66q2 10-8 13l-96 14q-10 2-13-8L59 39q-2-10 8-12z" fill="#27302a" stroke="#7c8877" strokeWidth="3"/><path d="m79 35 78-12 10 48-78 12z" fill="#aab9aa"/><path d="m88 41 61-9 6 33-61 9z" fill="#24332c"/><path d="m95 48 45-7m-43 15 26-4" stroke="#c8f169" strokeWidth="3" strokeLinecap="round"/><path d="m180 92 30 16 18-9-29-18" fill="#a7b29e" stroke="#39443a" strokeWidth="2"/><circle cx="106" cy="88" r="4" fill="#c8f169"/></svg>;
  return <svg viewBox="0 0 260 120" role="img" aria-label="ZEMS enterprise management dashboard illustration"><rect x="28" y="12" width="204" height="96" rx="8" fill="#252c25" stroke="#74816b" strokeWidth="3"/><rect x="38" y="23" width="184" height="74" rx="3" fill="#111811"/><rect x="48" y="32" width="48" height="55" rx="3" fill="#303b30"/><rect x="105" y="32" width="48" height="24" rx="3" fill="#394b35"/><rect x="162" y="32" width="49" height="24" rx="3" fill="#3a4936"/><rect x="105" y="63" width="106" height="24" rx="3" fill="#263329"/><path d="M55 74V61h6v13zm10 0V51h6v23zm10 0V43h6v31zm10 0V55h6v19z" fill="#c8f169"/><path d="M113 49h31m-31 7h20m37-7h31m-31 7h22m-92 24h85" stroke="#c8f169" strokeWidth="2" opacity=".8"/></svg>;
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [perks, setPerks] = useState<Perk[]>([]);
  const [siteInfo, setSiteInfo] = useState<SiteInfo | null>(null);

  useEffect(() => {
    const load = async <T,>(url: string, key: string, setter: (value: T[]) => void) => {
      try {
        const response = await fetch(url);
        if (!response.ok) return;
        const data = await response.json();
        setter(Array.isArray(data[key]) ? data[key] : []);
      } catch { /* Keep the public homepage usable if an endpoint is unavailable. */ }
    };
    void load<Project>('/api/projects', 'projects', setProjects);
    void load<Service>('/api/services', 'services', setServices);
    void load<Testimonial>('/api/testimonials', 'testimonials', setTestimonials);
    void load<Skill>('/api/skills', 'skills', setSkills);
    void load<Perk>('/api/perks', 'perks', setPerks);
    fetch('/api/siteinfo').then(r => r.ok ? r.json() : null).then(d => d?.siteInfo && setSiteInfo(d.siteInfo)).catch(() => {});
  }, []);

  const skillGroups = useMemo(
    () => skills.reduce<Record<string, string[]>>((groups, skill) => {
      (groups[skill.category] ||= []).push(skill.name);
      return groups;
    }, {}),
    [skills],
  );

  return (
    <>
      <Navbar />
      <main className="dv-site dv-homepage">
        <section className="dv-hero brand-light">
          <div className="dv-hero__ambient" aria-hidden="true" />
          <div className="dv-shell dv-hero__inner">
            <motion.div className="dv-hero__copy" initial="initial" animate="visible" variants={{ initial: {}, visible: { transition: { staggerChildren: .09, delayChildren: .18 } } }}>
              <motion.p className="dv-eyebrow" variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}><span className="dv-live-dot" /> DIGITAL ENGINEERING &amp; PRODUCT STUDIO</motion.p>
              <motion.h1 variants={{ initial: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: .85 } } }}>Technology built<br /><em>around your</em><br />business<span className="dv-heading-dot">.</span></motion.h1>
              <motion.p className="dv-lead" variants={{ initial: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>{siteInfo?.description || 'We turn complex business challenges into thoughtful digital products, dependable platforms and technology that works in the real world.'}</motion.p>
              <motion.div className="dv-actions" variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
                <Link className="dv-button dv-button--dark" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
                <Link className="dv-text-link" href="/portfolio">Explore our work <ArrowRight size={16} /></Link>
              </motion.div>
              <motion.div className="dv-hero__meta" variants={{ initial: { opacity: 0 }, visible: { opacity: 1 } }}><span>01 — STRATEGY</span><span>02 — ENGINEERING</span><span>03 — PRODUCT</span></motion.div>
            </motion.div>
            <motion.div className="dv-hero__art" initial={{ opacity: 0, scale: .9, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.1, delay: .22 }}>
              <ImmersiveVisual label="DEVVERSE / DIGITAL SYSTEMS" />
              <span className="dv-hero__orbit-note dv-hero__orbit-note--top">INNOVATE / BUILD / SCALE</span>
              <span className="dv-hero__orbit-note dv-hero__orbit-note--side">01&nbsp;&nbsp; 02&nbsp;&nbsp; 03</span>
            </motion.div>
          </div>
          <div className="dv-hero__bottom"><span><span className="dv-mouse-icon" /> SCROLL TO EXPLORE</span><span className="dv-scroll-line" /><span>LAHORE · WORKING GLOBALLY</span></div>
        </section>

        <section className="dv-products brand-light" id="products">
          <div className="dv-shell">
            <div className="dv-products__intro">
              <div><p className="dv-eyebrow"><span className="dv-live-dot" /> OUR ECOSYSTEM</p><h2 className="dv-heading">Z Group Product <em>Family.</em></h2></div>
              <div className="dv-products__intro-copy"><p className="dv-body">A growing ecosystem of digital products, built under the umbrella of Z Group of Companies.</p><Link href="/vision" className="dv-text-link">Explore the ecosystem <ArrowUpRight size={15} /></Link></div>
            </div>
            <div className="dv-product-grid">
              {products.map((product, index) => <motion.div key={product.name} {...reveal} transition={{ duration: .65, delay: index * .07 }}>
                <Link href={product.href} className={`dv-product-card dv-product-card--visual dv-product-card--${product.visual}`}>
                  <div className="dv-product-art" aria-hidden="true"><div className="dv-product-art__halo" /><div className="dv-product-art__object"><ProductArtwork type={product.visual} /></div><div className="dv-product-art__orbit" /></div>
                  <span className="dv-product-card__number">{product.category}</span><strong>{product.name}</strong><span>{product.description}</span><b aria-hidden="true"><ArrowUpRight size={15} /></b>
                </Link>
              </motion.div>)}
            </div>
          </div>
        </section>

        <section className="dv-group brand-dark" aria-labelledby="dv-group-title">
          <div className="dv-group__ribbons" aria-hidden="true"><i /><i /><i /></div>
          <div className="dv-shell dv-group__inner">
            <motion.div className="dv-group__identity" {...reveal}>
              <p className="dv-eyebrow"><span className="dv-live-dot" /> OUR PARENT GROUP</p>
              <h2 className="dv-heading" id="dv-group-title">Z Group of <em>Companies.</em></h2>
              <p className="dv-body">A diversified group of companies, driving innovation across multiple industries with a strong focus on technology.</p>
              <Link href="/about" className="dv-button dv-button--outline">Learn more <ArrowUpRight size={16} /></Link>
            </motion.div>
            <div className="dv-group__architecture" aria-label="Abstract architectural representation of Z Group">
              <div className="dv-group-building"><span>Z</span><i /><i /><i /><i /><i /><i /></div>
            </div>
            <div className="dv-group__facts"><p>Devverse is a technology and product engineering company within Z Group.</p><div><strong>07</strong><span>Companies</span></div><div><strong>05</strong><span>Digital products</span></div><div><strong>Global</strong><span>Vision</span></div></div>
          </div>
        </section>

        <section className="dv-capabilities brand-light">
          <div className="dv-shell">
            <div className="dv-section-head"><div><p className="dv-eyebrow"><span className="dv-live-dot" /> OUR SERVICES</p><h2 className="dv-heading">End-to-end digital <em>solutions.</em></h2></div><p className="dv-body">From idea to deployment — we build scalable, secure and future-ready digital solutions.</p><Link href="/services" className="dv-text-link">View all services <ArrowUpRight size={15} /></Link></div>
            {services.length ? <div className="dv-service-grid">{services.slice(0, 6).map((service, index) => <Link href="/services" className="dv-service-tile" key={service._id}><span className="dv-service-tile__icon">{serviceIcons[service.icon] || <Layers3 />}</span><strong>{service.title}</strong><span>{service.description}</span><small>0{index + 1} <ArrowUpRight size={14} /></small></Link>)}</div> : <div className="dv-empty dv-empty--light">Service offerings are being updated. <Link href="/contact">Contact Devverse <ArrowUpRight size={14} /></Link></div>}
          </div>
        </section>

        <section className="dv-work brand-light">
          <div className="dv-shell">
            <div className="dv-section-head"><div><p className="dv-eyebrow"><span className="dv-live-dot" /> OUR WORK</p><h2 className="dv-heading">Projects that<br /><em>make an impact.</em></h2><p className="dv-body">A selection of our work across industries, from concept to real-world solutions.</p><Link href="/portfolio" className="dv-button dv-button--outline-dark">Explore portfolio <ArrowUpRight size={15} /></Link></div><div className="dv-work__list">{projects.length ? projects.slice(0, 3).map((project, index) => <motion.article className={`dv-project dv-project--${index + 1}`} key={project._id} {...reveal} transition={{ duration: .7, delay: index * .08 }}><Link href={`/portfolio/${project._id}`} className="dv-project__visual">{project.image ? <img src={project.image} alt={project.title} /> : <div className="dv-project__placeholder"><ImmersiveVisual variant="compact" label={project.category.toUpperCase()} /></div>}<span className="dv-project__open"><ArrowUpRight /></span><span className="dv-project__overlay"><small>{project.category}</small><strong>{project.title}</strong></span></Link></motion.article>) : <div className="dv-empty dv-empty--light">Published projects will appear here. <Link href="/contact">Discuss a project <ArrowUpRight size={14} /></Link></div>}</div></div>
          </div>
        </section>

        <section className="dv-vision brand-light">
          <div className="dv-shell dv-vision__inner">
            <motion.div className="dv-vision__copy" {...reveal}><p className="dv-eyebrow"><span className="dv-live-dot" /> OUR VISION</p><h2 className="dv-heading">Engineering a<br /><em>smarter tomorrow.</em></h2><p className="dv-body">To be a global technology leader, creating innovative digital solutions that empower people and businesses.</p><Link href="/vision" className="dv-button dv-button--dark">Discover our vision <ArrowUpRight size={16} /></Link></motion.div>
            <div className="dv-vision__visual"><ImmersiveVisual label="A VISION BUILT TO SCALE" /></div>
            <div className="dv-vision__testimonial">{testimonials.length ? <><p className="dv-eyebrow">CLIENT PERSPECTIVES</p><h3>Trusted by visionary clients.</h3><article><span>“</span><p>{testimonials[0].feedback}</p><footer><strong>{testimonials[0].name}</strong><small>{testimonials[0].company || 'Client'}</small></footer></article><Link href="/testimonials" className="dv-text-link">Read testimonials <ArrowUpRight size={14} /></Link></> : <><p className="dv-eyebrow">OUR COMMITMENT</p><h3>Thoughtful engineering.<br />Lasting partnerships.</h3><p className="dv-body">We believe great technology comes from listening closely, building deliberately and improving continuously.</p><Link href="/about" className="dv-text-link">Meet Devverse <ArrowUpRight size={14} /></Link></>}</div>
          </div>
        </section>

        {(Object.keys(skillGroups).length > 0 || perks.length > 0) && <section className="dv-toolkit brand-light"><div className="dv-shell"><div className="dv-section-head"><div><p className="dv-eyebrow">ENGINEERING TOOLKIT</p><h2 className="dv-heading">The right tools for <em>the right problem.</em></h2></div></div>{Object.entries(skillGroups).map(([category, names]) => <div className="dv-skill-group" key={category}><span>{category}</span><div>{names.map(name => <span className="dv-skill" key={name}>{name}</span>)}</div></div>)}{perks.length > 0 && <div className="dv-perk-line">{perks.map(perk => <div key={perk._id}><strong>{perk.title}</strong><span>{perk.description}</span></div>)}</div>}</div></section>}

        <section className="dv-final brand-dark"><div className="dv-shell dv-final__inner"><div><p className="dv-eyebrow"><span className="dv-live-dot" /> HAVE A PROJECT IN MIND?</p><h2 className="dv-heading">Let's build something<br /><em>exceptional together.</em></h2><p className="dv-body">Have a challenge worth solving? Tell us what you want to make possible.</p></div><Link href="/contact" className="dv-button dv-button--lime">Start a project <ArrowUpRight size={17} /></Link></div></section>
      </main>
      <Footer />
    </>
  );
}
