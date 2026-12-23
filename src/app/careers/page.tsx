'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Clock, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImmersiveVisual from '@/components/ImmersiveVisual';
import type { Job } from '@/types';

export default function Careers() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetch('/api/jobs').then(async r => { if (r.ok) { const data = await r.json(); setJobs((data.jobs || []).filter((job: Job) => job.isActive)); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  return <><Navbar /><main className="dv-site"><section className="dv-page-hero brand-light"><div className="dv-shell dv-page-hero__grid"><div><p className="dv-eyebrow">CAREERS / WORK WITH DEVVERSE</p><h1 className="dv-page-title">Make useful<br /><em>things happen.</em></h1><p className="dv-lead">Explore opportunities to work on meaningful software, digital products and engineering challenges.</p></div><ImmersiveVisual label="DEVVERSE / PEOPLE & ENGINEERING" /></div></section><section className="dv-capabilities brand-dark"><div className="dv-shell"><div className="dv-section-head"><div><p className="dv-eyebrow">OPEN POSITIONS</p><h2 className="dv-heading">Find your next <em>challenge.</em></h2></div></div>{loading ? <div className="dv-empty">Loading current openings…</div> : jobs.length ? <div className="dv-service-list">{jobs.map((job, i) => <motion.article className="dv-job-row" key={job._id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }}><span className="dv-index">0{i + 1}</span><div><h3>{job.title}</h3><p>{job.description}</p><div className="dv-job-meta"><span><Briefcase size={14} />{job.type}</span><span><MapPin size={14} />{job.location}</span>{job.salary && <span>{job.salary}</span>}</div></div><Link href={\`/careers/\${job._id}\`} className="dv-row-arrow" aria-label={\`View \${job.title}\`}><ArrowUpRight /></Link></motion.article>)}</div> : <div className="dv-empty">There are no active openings at the moment. You can still <Link href="/contact">get in touch</Link> with Devverse.</div>}</div></section></main><Footer /></>;
}
