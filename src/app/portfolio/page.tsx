'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImmersiveVisual from '@/components/ImmersiveVisual';
import type { Project } from '@/types';

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  useEffect(() => { fetch('/api/projects').then(async r => { if (r.ok) { const data = await r.json(); setProjects(data.projects || []); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.map(p => p.category).filter(Boolean)))], [projects]);
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return <><Navbar /><main className="dv-site"><section className="dv-page-hero brand-light"><div className="dv-shell dv-page-hero__grid"><div><p className="dv-eyebrow">SELECTED WORK / PORTFOLIO</p><h1 className="dv-page-title">Built with<br /><em>intention.</em></h1><p className="dv-lead">A selection of digital products and engineering work published by Devverse.</p></div><ImmersiveVisual label="DEVVERSE / SELECTED WORK" /></div></section><section className="dv-work brand-light"><div className="dv-shell"><div className="dv-filter-row">{categories.map(category => <button key={category} onClick={() => setFilter(category)} className={filter === category ? 'dv-filter is-active' : 'dv-filter'}>{category}</button>)}</div>{loading ? <div className="dv-empty">Loading published projects…</div> : visible.length ? <div className="dv-project-grid">{visible.map((project, index) => <motion.article className="dv-project" key={project._id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .65, delay: Math.min(index * .06, .3) }}><Link href={\`/portfolio/\${project._id}\`} className="dv-project__visual">{project.image ? <img src={project.image} alt={project.title} /> : <div className="dv-project__placeholder"><ImmersiveVisual variant="compact" label={project.category || 'DEVVERSE PROJECT'} /></div>}<span className="dv-project__open"><ArrowUpRight /></span></Link><div className="dv-project__meta"><span>{project.category}</span><span>{project.techStack?.slice(0, 3).join(' · ')}</span></div><Link href={\`/portfolio/\${project._id}\`} className="dv-project__title">{project.title}<ArrowUpRight size={18} /></Link><p className="dv-body">{project.description}</p></motion.article>)}</div> : <div className="dv-empty dv-empty--light">No projects are published in this category yet. <Link href="/contact">Discuss a project <ArrowUpRight size={15} /></Link></div>}</div></section></main><Footer /></>;
}
