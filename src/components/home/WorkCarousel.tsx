'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Z Driver',
    subtitle: 'Mobility Platform',
    image: '/home/work-driver.webp',
    alt: 'A black luxury sedan in a dark studio, the Z Driver mobility platform',
  },
  {
    title: 'Z Estate',
    subtitle: 'Real Estate Platform',
    image: '/home/work-estate.webp',
    alt: 'A modern luxury villa at dusk, the Z Estate real estate platform',
  },
  {
    title: 'ZEMS',
    subtitle: 'Management System',
    image: '/home/work-zems.webp',
    alt: 'Dark analytics dashboards on a desk, the ZEMS management system',
  },
  {
    title: 'ZPOS',
    subtitle: 'Retail & Hospitality OS',
    image: '/home/work-zpos.webp',
    alt: 'A point-of-sale terminal on a cafe counter, the ZPOS retail platform',
  },
  {
    title: 'Z Academy',
    subtitle: 'Learning Platform',
    image: '/home/work-academy.webp',
    alt: 'A laptop showing an online learning dashboard, the Z Academy platform',
  },
  {
    title: 'Z Group',
    subtitle: 'Corporate Ecosystem',
    image: '/home/group-building.webp',
    alt: 'A glass office building at night with a glowing Z, the Z Group corporate ecosystem',
  },
];

const VISIBLE = 3;
const POSITIONS = projects.length - VISIBLE + 1;

export default function WorkCarousel() {
  const [index, setIndex] = useState(0);

  return (
    <section className="dvx-work" id="work" aria-labelledby="dvx-work-title">
      <div className="dvx-wrap dvx-work__inner">
        <div className="dvx-work__copy" data-dvx-reveal>
          <p className="dvx-eyebrow">Our Work</p>
          <h2 className="dvx-h2" id="dvx-work-title">
            Projects that
            <br />
            make an impact.
          </h2>
          <p className="dvx-work__text">
            A selection of our work across industries, from concept to real-world solutions.
          </p>
          <Link href="/portfolio" className="dvx-btn dvx-btn--outline">
            Explore Portfolio <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <div className="dvx-work__viewport" data-dvx-reveal style={{ '--dvx-i': 1 } as CSSProperties}>
          <ul className="dvx-work__track" style={{ '--dvx-work-index': index } as CSSProperties}>
            {projects.map((project) => (
              <li key={project.title} className="dvx-work__slide">
                <Link href="/portfolio" className="dvx-work-card" data-dvx-tilt="7">
                  <img src={project.image} alt={project.alt} width={1248} height={832} loading="lazy" decoding="async" />
                  <span className="dvx-work-card__go" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </span>
                  <span className="dvx-work-card__body">
                    <strong>{project.title}</strong>
                    <small>{project.subtitle}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="dvx-work__nav">
          <div className="dvx-work__arrows">
            <button type="button" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0} aria-label="Show previous projects">
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((value) => Math.min(POSITIONS - 1, value + 1))}
              disabled={index === POSITIONS - 1}
              aria-label="Show next projects"
            >
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <span className="dvx-work__count" aria-live="polite">
            {index + 1} <i>/</i> {POSITIONS}
          </span>
        </div>
      </div>
    </section>
  );
}
