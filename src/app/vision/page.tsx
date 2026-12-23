'use client';

import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Check, CircleDollarSign,
  ClipboardList, CreditCard, Headset, Layers3, Network, PackageCheck, Quote,
  ShieldCheck, ShoppingBag, Sparkles, Store, Users, Workflow, Zap,
} from 'lucide-react';
import SiteHeader from '@/components/home/SiteHeader';
import SiteFooter from '@/components/home/SiteFooter';

const manifesto = [
  'We believe technology should serve people — not the other way around. Every line of code, every architecture decision, every solution we build is driven by one question: does this solve a real problem?',
  "At Devverse IT Solution, we exist to bridge the gap between what businesses need and what technology can deliver. We don't chase trends. We chase impact.",
  'Our two proprietary automated systems — ZPOS and ZEMS — embody this philosophy. They are not just products. They are the operating system of our approach: identify inefficiencies, automate operations, and deliver results that scale.',
];

const zposFeatures = [
  { icon: <CreditCard />, label: 'Billing', desc: 'Automated invoices, tax calculations and flexible payment methods.' },
  { icon: <PackageCheck />, label: 'Inventory', desc: 'Live stock tracking, low-stock alerts and reorder suggestions.' },
  { icon: <BarChart3 />, label: 'Sales analytics', desc: 'Daily, weekly and monthly insights with trend predictions.' },
  { icon: <Users />, label: 'Customer management', desc: 'Customer profiles, purchase history and loyalty programmes.' },
];

const zemsFeatures = [
  { icon: <Users />, label: 'HR management', desc: 'Employee records, payroll, attendance and performance.' },
  { icon: <CircleDollarSign />, label: 'Finance & accounting', desc: 'Invoicing, expenses, profit and loss, and tax preparation.' },
  { icon: <Network />, label: 'Supply chain', desc: 'Procurement, vendor management and logistics coordination.' },
  { icon: <Headset />, label: 'CRM', desc: 'Customer lifecycle, sales pipeline and communication history.' },
];

const zposOperations = [
  'Real-time billing with multi-payment support',
  'Smart inventory with low-stock and reorder alerts',
  'Sales analytics and trend forecasting',
  'Customer profiles and loyalty rewards',
  'Multi-branch management',
  'Offline mode with automatic synchronisation',
];

const zemsOperations = [
  'HR: payroll, attendance and performance',
  'Finance: invoicing, expenses and P&L',
  'Supply chain: procurement, vendors and logistics',
  'CRM: leads, pipeline and communications',
  'Reporting: custom dashboards and exports',
  'Role-based access control',
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: '-55px' });
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={visible ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function ProductVisual({ kind }: { kind: 'zpos' | 'zems' }) {
  const isPos = kind === 'zpos';
  return (
    <div className={`vision-visual vision-visual--${kind}`} aria-hidden="true">
      <div className="vision-visual__topline"><span><i /> {isPos ? 'LIVE SALES OVERVIEW' : 'WORKSPACE OVERVIEW'}</span><span>DEMO / 01</span></div>
      <div className="vision-visual__brand"><span className="vision-visual__symbol">{isPos ? <ShoppingBag /> : <Layers3 />}</span><div><b>{isPos ? 'ZPOS' : 'ZEMS'}</b><small>{isPos ? 'POINT OF SALES' : 'ENTERPRISE MANAGEMENT'}</small></div><span className="vision-visual__status">● SYSTEM ACTIVE</span></div>
      <div className="vision-visual__metric"><div><small>{isPos ? 'TODAY’S REVENUE' : 'BUSINESS WORKSPACE'}</small><strong>{isPos ? '$12,480.00' : 'All systems'}<em>{isPos ? '+18.6%' : 'connected'}</em></strong></div><span className="vision-visual__metric-icon">{isPos ? <BarChart3 /> : <Workflow />}</span></div>
      <div className="vision-visual__body">
        <div className="vision-visual__chart"><div className="vision-visual__chart-head"><b>{isPos ? 'Sales activity' : 'Operational flow'}</b><small>{isPos ? 'THIS WEEK' : 'LIVE STATUS'}</small></div>{isPos ? <div className="vision-bars">{[34, 52, 43, 76, 58, 88, 68, 100, 74, 91, 62, 82].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}</div> : <div className="vision-flow">{['People', 'Finance', 'Operations'].map((v, i) => <span key={v}><i>{i + 1}</i><b>{v}</b><Check /></span>)}</div>}</div>
        <div className="vision-visual__side"><small>{isPos ? 'QUICK ACTIONS' : 'MODULES'}</small>{(isPos ? ['New sale', 'Inventory', 'Customers'] : ['PeopleOps', 'FlowLedger', 'ClientOS']).map((v, i) => <span key={v}><i>{i + 1}</i>{v}<ArrowUpRight /></span>)}</div>
      </div>
      <div className="vision-visual__foot"><span>DEVVERSE PRODUCT ECOSYSTEM</span><span>{isPos ? 'RETAIL · MARTS · RESTAURANTS' : 'PEOPLE · FINANCE · WORKFLOWS'}</span></div>
    </div>
  );
}

function ProductSection({
  kind, number, title, subtitle, description, detail, features, operations, reverse = false,
}: {
  kind: 'zpos' | 'zems'; number: string; title: string; subtitle: string; description: string;
  detail: string; features: typeof zposFeatures; operations: string[]; reverse?: boolean;
}) {
  return (
    <section className={`vision-product vision-product--${kind}`} id={kind} aria-labelledby={`${kind}-title`}>
      <div className="dvx-wrap">
        <div className={`vision-product__grid${reverse ? ' is-reversed' : ''}`}>
          <Reveal className="vision-product__copy">
            <p className="dvx-eyebrow"><span>{number}</span> / PRODUCT SYSTEM</p>
            <h2 id={`${kind}-title`}>{title}<i>.</i></h2>
            <p className="vision-product__subtitle">{subtitle}</p>
            <p className="vision-product__description">{description}</p>
            <p className="vision-product__detail">{detail}</p>
            <div className="vision-feature-grid">
              {features.map((feature) => <article key={feature.label}><span>{feature.icon}</span><div><h3>{feature.label}</h3><p>{feature.desc}</p></div></article>)}
            </div>
          </Reveal>
          <Reveal delay={0.12} className="vision-product__art"><ProductVisual kind={kind} /></Reveal>
        </div>
        <Reveal className="vision-operations">
          <div><p className="dvx-eyebrow">BUILT FOR THE WAY BUSINESS WORKS</p><h3>{kind === 'zpos' ? 'Automated sales operations' : 'Unified business operations'}</h3></div>
          <ul>{operations.map((item) => <li key={item}><Check />{item}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  );
}

export default function Vision() {
  return (
    <div className="dvx vision-page">
      <SiteHeader />
      <main>
        <section className="vision-hero" aria-labelledby="vision-title">
          <div className="vision-hero__ambient" aria-hidden="true"><i /><i /><i /></div>
          <div className="dvx-wrap vision-hero__inner">
            <div className="vision-hero__copy">
              <Reveal><p className="dvx-eyebrow"><span className="dvx-live-dot" /> OUR VISION / THE DEVVERSE APPROACH</p></Reveal>
              <Reveal delay={0.08}><h1 id="vision-title">Technology with <em>purpose.</em><br />Built for <em>progress.</em></h1></Reveal>
              <Reveal delay={0.16}><p className="vision-hero__lead">Technology that works as hard as you do. That's the Devverse promise.</p></Reveal>
              <Reveal delay={0.22}><a href="#our-belief" className="dvx-textlink">Explore our vision <ArrowDownRight size={16} /></a></Reveal>
            </div>
            <Reveal delay={0.12} className="vision-hero__art">
              <div className="vision-hero__orbit vision-hero__orbit--one" />
              <div className="vision-hero__orbit vision-hero__orbit--two" />
              <div className="vision-hero__core"><span>DV</span><i /><small>IDEAS INTO<br />IMPACT</small></div>
              <div className="vision-hero__float vision-hero__float--one"><Zap /><span>Purposeful<br />technology</span></div>
              <div className="vision-hero__float vision-hero__float--two"><Workflow /><span>Connected<br />operations</span></div>
              <div className="vision-hero__art-note">STRATEGY / ENGINEERING / IMPACT</div>
            </Reveal>
          </div>
          <div className="dvx-wrap vision-hero__bottom"><span>01 — OUR BELIEF</span><span>DESIGNED AROUND REAL BUSINESS NEEDS</span></div>
        </section>

        <section className="vision-belief" id="our-belief">
          <div className="dvx-wrap">
            <div className="vision-belief__head"><Reveal><p className="dvx-eyebrow">THE THINKING BEHIND THE WORK</p><h2>Technology should move <em>people forward.</em></h2></Reveal></div>
            <div className="vision-belief__content">
              <div className="vision-belief__index"><span>OUR<br />MANIFESTO</span><i /><b>01—03</b></div>
              <div className="vision-belief__statements">{manifesto.map((text, i) => <Reveal key={text} delay={i * 0.08}><article><span>0{i + 1}</span><p>{text}</p></article></Reveal>)}</div>
            </div>
            <Reveal className="vision-founder">
              <div className="vision-founder__mark"><Quote /></div>
              <div className="vision-founder__quote"><p>“We don't build software for the sake of building. We build it to transform how businesses operate. ZPOS and ZEMS are the engines of that transformation.”</p><div className="vision-founder__person"><span>ZK</span><div><b>Zarak Khan</b><small>CEO &amp; Founder, Devverse IT Solution</small></div></div></div>
              <div className="vision-founder__aside"><span>FOUNDER’S NOTE</span><b>Built with intent.<br /><em>Driven by impact.</em></b></div>
            </Reveal>
          </div>
        </section>

        <ProductSection kind="zpos" number="SYSTEM 01" title="ZPOS" subtitle="Z Point of Sales" description="An automated point-of-sale system purpose-built for mart, restaurant, and vendor businesses. ZPOS handles the complete sales lifecycle — from billing and inventory to customer management and analytics — in real time, without manual intervention." detail="Designed for high-volume retail environments, ZPOS eliminates checkout bottlenecks, prevents stockouts, and gives business owners full visibility into their operations from any device." features={zposFeatures} operations={zposOperations} />

        <ProductSection kind="zems" number="SYSTEM 02" title="ZEMS" subtitle="Z Enterprise Management System" description="A comprehensive automated platform that runs every aspect of business operations — from HR and finance to supply chain and customer relationships. ZEMS unifies all workflows into a single intelligent system, eliminating silos and driving efficiency across the organization." detail="Built for growing businesses, ZEMS scales with you. Start with the modules you need and expand as your operations grow — all within one cohesive platform." features={zemsFeatures} operations={zemsOperations} reverse />

        <section className="vision-ecosystem">
          <div className="dvx-wrap">
            <Reveal><p className="dvx-eyebrow"><span className="dvx-live-dot" /> ONE CONNECTED APPROACH</p><h2>Two systems.<br /><em>One ecosystem.</em></h2><p className="vision-ecosystem__lead">ZPOS and ZEMS are designed to work together or independently. A retail business might use ZPOS for the storefront and ZEMS for back-office operations — seamlessly integrated, fully automated. The result? A business that runs itself.</p></Reveal>
            <Reveal delay={0.12} className="vision-ecosystem__diagram">
              <div className="vision-ecosystem__node"><ShoppingBag /><b>ZPOS</b><small>SALES & RETAIL</small></div>
              <div className="vision-ecosystem__connection"><i /><span>CONNECTED WORKFLOWS</span><i /></div>
              <div className="vision-ecosystem__node"><Layers3 /><b>ZEMS</b><small>BUSINESS OPERATIONS</small></div>
            </Reveal>
            <Reveal delay={0.18} className="vision-ecosystem__cta"><div><span>HAVE A BUSINESS CHALLENGE?</span><h3>Let’s build a better way forward.</h3></div><Link href="/contact" className="dvx-btn dvx-btn--lime">Discuss your project <ArrowUpRight size={16} /></Link></Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
