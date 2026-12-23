'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImmersiveVisual from '@/components/ImmersiveVisual';
import type { Testimonial } from '@/types';

export default function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetch('/api/testimonials').then(async r => { if (r.ok) { const data = await r.json(); setItems(data.testimonials || []); } }).catch(() => {}).finally(() => setLoading(false)); }, []);
  return <><Navbar /><main className="dv-site"><section className="dv-page-hero brand-light"><div className="dv-shell dv-page-hero__grid"><div><p className="dv-eyebrow">CLIENT PERSPECTIVES</p><h1 className="dv-page-title">Trust is<br /><em>built together.</em></h1><p className="dv-lead">Feedback shared by people who have worked with Devverse.</p></div><ImmersiveVisual label="DEVVERSE / PARTNERSHIPS" /></div></section><section className="dv-testimonials brand-dark"><div className="dv-shell">{loading ? <div className="dv-empty">Loading client feedback…</div> : items.length ? <div className="dv-quote-grid">{items.map((item, i) => <motion.article className="dv-quote" key={item._id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, delay: i * .06 }}><Quote /><p>{item.feedback}</p><footer><strong>{item.name}</strong><small>{item.company || ''}</small></footer></motion.article>)}</div> : <div className="dv-empty">Client feedback will appear here when it has been published. <Link href="/contact">Start a conversation <ArrowUpRight size={15} /></Link></div>}</div></section></main><Footer /></>;
}
