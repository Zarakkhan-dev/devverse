'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Code2, Layers3, BrainCircuit, Cloud, Smartphone, Database, ShieldCheck, Workflow, MoveUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImmersiveVisual from '@/components/ImmersiveVisual';
import type { Project, Service, Testimonial, Skill, Perk } from '@/types';

type SiteInfo = { companyName?: string; tagline?: string; description?: string };
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 }, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] as const } };
const serviceIcons: Record<string, React.ReactNode> = { Code2: <Code2 />, Smartphone: <Smartphone />, Brain: <BrainCircuit />, Cloud: <Cloud />, Database: <Database />, Shield: <ShieldCheck />, Server: <Workflow />, Layers: <Layers3 /> };

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [perks, setPerks] = useState<Perk[]>([]);
  const [siteInfo, setSiteInfo] = useState<SiteInfo | null>(null);

  useEffect(() => {
    const load = async <T,>(url: string, key: string, setter: (value: T[]) => void) => {
      try { const response = await fetch(url); if (!response.ok) return; const data = await response.json(); setter(Array.isArray(data[key]) ? data[key] : []); } catch { /* Keep the public page usable when an endpoint is unavailable. */ }
    };
    void load<Project>('/api/projects', 'projects', setProjects);
    void load<Service>('/api/services', 'services', setServices);
    void load<Testimonial>('/api/testimonials', 'testimonials', setTestimonials);
    void load<Skill>('/api/skills', 'skills', setSkills);
    void load<Perk>('/api/perks', 'perks', setPerks);
    fetch('/api/siteinfo').then(r => r.ok ? r.json() : null).then(d => d?.siteInfo && setSiteInfo(d.siteInfo)).catch(() => {});
  }, []);

  const skillGroups = useMemo(() => skills.reduce<Record<string, string[]>>((groups, skill) => { (groups[skill.category] ||= []).push(skill.name); return groups; }, {}), [skills]);
  const company = siteInfo?.companyName || 'Devverse IT Solution';

  return (
    <>
      <Navbar />
      <main className="dv-site">
        <section className="dv-hero brand-light">
          <div className="dv-shell dv-hero__inner">
            <motion.div className="dv-hero__copy" initial="initial" animate="visible" variants={{ initial: {}, visible: { transition: { staggerChildren: .09, delayChildren: .15 } } }}>
              <motion.p className="dv-eyebrow" variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}><span className="dv-live-dot" /> DIGITAL ENGINEERING & PRODUCT STUDIO</motion.p>
              <motion.h1 variants={{ initial: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: .8 } } }}>Technology built<br /><em>around your</em> business.</motion.h1>
              <motion.p className="dv-lead" variants={{ initial: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>{siteInfo?.description || 'We turn complex business challenges into thoughtful digital products, dependable platforms and technology that works in the real world.'}</motion.p>
              <motion.div className="dv-actions" variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
                <Link className="dv-button dv-button--dark" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
                <Link className="dv-text-link" href="/portfolio">Explore selected work <ArrowRight size={16} /></Link>
              </motion.div>
              <motion.div className="dv-hero__meta" variants={{ initial: { opacity: 0 }, visible: { opacity: 1 } }}>
                <span>01 — STRATEGY</span><span>02 — ENGINEERING</span><span>03 — PRODUCT</span>
              </motion.div>
            </motion.div>
            <motion.div className="dv-hero__art" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .25 }}>
              <ImmersiveVisual />
            </motion.div>
          </div>
          <div className="dv-hero__bottom"><span>SCROLL TO EXPLORE</span><span className="dv-scroll-line" /><span>LAHORE · WORKING GLOBALLY</span></div>
        </section>

        <section className="dv-intro brand-light">
          <div className="dv-shell dv-intro__grid">
            <motion.p className="dv-eyebrow" {...reveal}>A TECHNOLOGY PARTNER, NOT JUST A VENDOR</motion.p>
            <motion.div {...reveal}><h2 className="dv-heading">We make complex technology feel <em>clear, useful and human.</em></h2><p className="dv-body">From custom software and business platforms to connected digital experiences, Devverse brings product thinking and engineering together around the outcomes that matter to your business.</p><Link href="/vision" className="dv-text-link">Discover our vision <ArrowUpRight size={16} /></Link></motion.div>
          </div>
        </section>

        <section className="dv-capabilities brand-dark">
          <div className="dv-shell">
            <div className="dv-section-head"><div><p className="dv-eyebrow">WHAT WE DO / CAPABILITIES</p><h2 className="dv-heading">Engineering for the <em>next move.</em></h2></div><p className="dv-body">Purpose-built digital solutions, designed around your operations and built to evolve with them.</p></div>
            {services.length ? <div className="dv-service-list">{services.map((service, index) => <Link href="/services" className="dv-service-row" key={service._id}><span className="dv-index">0{index + 1}</span><span className="dv-service-icon">{serviceIcons[service.icon] || <Layers3 />}</span><span className="dv-service-title">{service.title}</span><span className="dv-service-description">{service.description}</span><ArrowUpRight className="dv-row-arrow" /></Link>)}</div> : <div className="dv-empty">Service offerings are being updated. Contact Devverse to discuss your requirements.</div>}
            <Link href="/services" className="dv-button dv-button--outline">View all capabilities <ArrowRight size={16} /></Link>
          </div>
        </section>

        <section className="dv-work brand-light">
          <div className="dv-shell">
            <div className="dv-section-head"><div><p className="dv-eyebrow">SELECTED WORK / BUILT WITH PURPOSE</p><h2 className="dv-heading">Ideas made <em>real.</em></h2></div><Link href="/portfolio" className="dv-text-link">All projects <ArrowUpRight size={16} /></Link></div>
            {projects.length ? <div className="dv-project-grid">{projects.slice(0, 4).map((project, index) => <motion.article className="dv-project" key={project._id} {...reveal} transition={{ duration: .7, delay: index * .08 }}><Link href={`/portfolio/${project._id}`} className="dv-project__visual">{project.image ? <img src={project.image} alt={project.title} /> : <div className="dv-project__placeholder"><ImmersiveVisual variant="compact" label={project.category.toUpperCase()} /></div>}<span className="dv-project__open"><ArrowUpRight /></span></Link><div className="dv-project__meta"><span>{project.category}</span><span>{project.techStack?.slice(0, 3).join(' · ')}</span></div><Link href={`/portfolio/${project._id}`} className="dv-project__title">{project.title}<ArrowUpRight size={18} /></Link><p className="dv-body">{project.description}</p></motion.article>)}</div> : <div className="dv-empty dv-empty--light">New work will appear here as projects are published. <Link href="/contact">Discuss a project <ArrowUpRight size={15} /></Link></div>}
          </div>
        </section>

        <section className="dv-group brand-light" aria-labelledby="dv-group-title">
          <div className="dv-shell dv-group__inner">
            <div className="dv-group__identity">
              <p className="dv-eyebrow">PART OF A BIGGER VISION / Z GROUP OF COMPANIES</p>
              <h2 className="dv-heading" id="dv-group-title">Built within <em>Z Group.</em><br />Engineered by Devverse.</h2>
              <p className="dv-body">Z Group of Companies is the wider business group. Devverse IT Solution is its technology and digital product engineering company — building and evolving the platforms that serve businesses, teams and communities across the group and beyond.</p>
              <Link href="/about" className="dv-text-link">Discover Devverse <ArrowUpRight size={16} /></Link>
              <div className="dv-group__relationship"><span>Z GROUP OF COMPANIES</span><i /><strong>DEVVERSE IT SOLUTION</strong><small>Technology &amp; Product Engineering</small></div>
            </div>
            <div className="dv-group__visual"><ImmersiveVisual label="Z GROUP / DIGITAL ECOSYSTEM" /></div>
          </div>
        </section>

        <section className="dv-products brand-ink" id="products">
          <div className="dv-shell">
            <div className="dv-products__intro">
              <div><p className="dv-eyebrow">THE Z GROUP PRODUCT ECOSYSTEM</p><h2 className="dv-heading">One group. Different products.<br /><em>One engineering mindset.</em></h2></div>
              <p className="dv-body">Devverse builds and supports a growing family of digital products. Each product has its own purpose, identity and audience — connected by a shared focus on useful technology.</p>
            </div>
            <div className="dv-product-grid">
              <Link href="/contact?product=Z%20Driver" className="dv-product-card dv-product-card--featured"><span className="dv-product-card__number">01 / MOBILITY</span><strong>Z Driver</strong><span>Digital platform for driver and mobility workflows.</span><b>Discuss product <ArrowUpRight size={15} /></b></Link>
              <Link href="/contact?product=Z%20Academy" className="dv-product-card"><span className="dv-product-card__number">02 / EDUCATION</span><strong>Z Academy</strong><span>A dedicated digital learning and education platform.</span><b>Discuss product <ArrowUpRight size={15} /></b></Link>
              <Link href="/contact?product=Z%20Estate" className="dv-product-card"><span className="dv-product-card__number">03 / REAL ESTATE</span><strong>Z Estate</strong><span>Digital experiences and management for real estate.</span><b>Discuss product <ArrowUpRight size={15} /></b></Link>
              <Link href="/contact?product=ZPOS" className="dv-product-card"><span className="dv-product-card__number">04 / RETAIL &amp; HOSPITALITY</span><strong>ZPOS</strong><span>Point-of-sale and day-to-day business operations.</span><b>Discuss product <ArrowUpRight size={15} /></b></Link>
              <Link href="/contact?product=ZEMS" className="dv-product-card"><span className="dv-product-card__number">05 / ENTERPRISE</span><strong>ZEMS</strong><span>Connected enterprise workflows and management.</span><b>Discuss product <ArrowUpRight size={15} /></b></Link>
            </div>
          </div>
        </section>

        {(Object.keys(skillGroups).length > 0 || perks.length > 0) && <section className="dv-capabilities brand-light"><div className="dv-shell"><div className="dv-section-head"><div><p className="dv-eyebrow">OUR ENGINEERING TOOLKIT</p><h2 className="dv-heading">The right tools for <em>the right problem.</em></h2></div></div>{Object.entries(skillGroups).map(([category, names]) => <div className="dv-skill-group" key={category}><span>{category}</span><div>{names.map(name => <span className="dv-skill" key={name}>{name}</span>)}</div></div>)}{perks.length > 0 && <div className="dv-perk-line">{perks.map(perk => <div key={perk._id}><strong>{perk.title}</strong><span>{perk.description}</span></div>)}</div>}</div></section>}

        {testimonials.length > 0 && <section className="dv-testimonials brand-dark"><div className="dv-shell"><p className="dv-eyebrow">CLIENT PERSPECTIVES</p><h2 className="dv-heading">Built together.<br /><em>Experienced together.</em></h2><div className="dv-quote-grid">{testimonials.slice(0, 3).map(item => <article className="dv-quote" key={item._id}><span>“</span><p>{item.feedback}</p><footer><strong>{item.name}</strong><small>{item.company || ''}</small></footer></article>)}</div><Link href="/testimonials" className="dv-text-link dv-text-link--light">Read client perspectives <ArrowUpRight size={16} /></Link></div></section>}

        <section className="dv-final brand-light"><div className="dv-shell dv-final__inner"><div><p className="dv-eyebrow">HAVE A CHALLENGE WORTH SOLVING?</p><h2 className="dv-heading">Let's build what<br /><em>comes next.</em></h2></div><div><p className="dv-body">Tell us what you are trying to achieve. We will help shape the right technical approach and next steps.</p><Link href="/contact" className="dv-button dv-button--dark">Start a project <MoveUpRight size={17} /></Link></div></div><div className="dv-final__mark">DV / 01</div></section>
      </main>
      <Footer />
    </>
  );
}
