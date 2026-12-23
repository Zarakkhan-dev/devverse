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
  const images: Record<string, { src: string; alt: string; position?: string }> = {
    driver: { src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=88', alt: 'Photograph of a premium performance sedan', position: 'center 58%' },
    academy: { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=88', alt: 'Graduates celebrating at a university campus', position: 'center 45%' },
    estate: { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=88', alt: 'Contemporary luxury residential property', position: 'center 55%' },
    zpos: { src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=88', alt: 'Retail checkout payment terminal in use', position: 'center 52%' },
    zems: { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=88', alt: 'Business analytics and enterprise dashboard on screen', position: 'center 50%' },
  };
  const image = images[type] || images.zems;
  return <img className="dv-product-photo" src={image.src} alt={image.alt} style={{ objectPosition: image.position }} loading="lazy" />;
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
              <motion.p className="dv-lead" variants={{ initial: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>'We turn complex business challenges into thoughtful digital products, dependable platforms and technology that works in the real world.'</motion.p>
              <motion.div className="dv-actions" variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
                <Link className="dv-button dv-button--dark" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
                <Link className="dv-text-link" href="/portfolio">Explore our work <ArrowRight size={16} /></Link>
              </motion.div>
              <motion.div className="dv-hero__meta" variants={{ initial: { opacity: 0 }, visible: { opacity: 1 } }}><span>01 — STRATEGY</span><span>02 — ENGINEERING</span><span>03 — PRODUCT</span></motion.div>
            </motion.div>
            <motion.div className="dv-hero__art" initial={{ opacity: 0, scale: .9, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.1, delay: .22 }}>
              <ImmersiveVisual label="DEVVERSE / DIGITAL SYSTEMS" />
              <span className="dv-hero__orbit-note dv-hero__orbit-note--top">DEVVERSE / ENGINEERED TO MOVE</span>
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
