'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Smartphone, BrainCircuit, Cloud, Database, ShieldCheck, Workflow, Layers3 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImmersiveVisual from '@/components/ImmersiveVisual';
import type { Service } from '@/types';

const icons: Record<string, React.ReactNode> = { Code2: <Code2 />, Smartphone: <Smartphone />, Brain: <BrainCircuit />, Cloud: <Cloud />, Database: <Database />, Shield: <ShieldCheck />, Server: <Workflow />, Layers: <Layers3 /> };

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetch('/api/services').then(async r => { if (r.ok) { const data = await r.json(); setServices(data.services || []); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  return <><Navbar /><main className="dv-site"><section className="dv-page-hero brand-light"><div className="dv-shell dv-page-hero__grid"><div><p className="dv-eyebrow">CAPABILITIES / SERVICES</p><h1 className="dv-page-title">Technology for<br /><em>real work.</em></h1><p className="dv-lead">We combine product thinking, engineering and practical delivery to build digital solutions around your business.</p><Link href="/contact" className="dv-button dv-button--dark">Discuss your requirements <ArrowUpRight size={17} /></Link></div><ImmersiveVisual label="DEVVERSE / CAPABILITY SYSTEM" /></div></section><section className="dv-capabilities brand-dark"><div className="dv-shell"><div className="dv-section-head"><div><p className="dv-eyebrow">WHAT WE CAN BUILD</p><h2 className="dv-heading">Our capabilities.</h2></div><p className="dv-body">Each engagement starts with understanding the problem, then selecting the right technology and delivery approach.</p></div>{loading ? <div className="dv-empty">Loading published services…</div> : services.length ? <div className="dv-service-list">{services.map((service, i) => <article className="dv-service-detail" key={service._id}><span className="dv-index">0{i + 1}</span><div className="dv-service-icon">{icons[service.icon] || <Layers3 />}</div><div><h3>{service.title}</h3><p>{service.description}</p>{service.features?.length > 0 && <div className="dv-feature-tags">{service.features.map(feature => <span key={feature}>{feature}</span>)}</div>}</div><ArrowUpRight className="dv-row-arrow" /></article>)}</div> : <div className="dv-empty">Our service catalogue is being updated. <Link href="/contact">Contact us to discuss your project.</Link></div>}<div className="dv-inline-cta"><span>Have a specific challenge?</span><Link href="/contact" className="dv-text-link dv-text-link--light">Talk to our team <ArrowUpRight size={16} /></Link></div></div></section></main><Footer /></>;
}
