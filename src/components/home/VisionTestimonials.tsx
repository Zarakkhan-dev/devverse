'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const testimonials = [
  {
    quote: 'Devverse delivered beyond expectations. Their professionalism and innovative approach made all the difference.',
    name: 'Ahmed Raza',
    role: 'CEO, Z Estate',
    avatar: '/home/avatar-ahmed.webp',
  },
  {
    quote: 'ZPOS changed how our teams handle billing, inventory and customer service — every single day.',
    name: 'Sana Malik',
    role: 'Head of Retail, ZPOS',
    avatar: '/home/avatar-sana.webp',
  },
  {
    quote: 'They understood our group’s operations quickly and delivered platforms our teams rely on daily.',
    name: 'Bilal Ahmed',
    role: 'Director, Z Group',
    avatar: '/home/avatar-bilal.webp',
  },
  {
    quote: 'From concept to launch, the process was clear, collaborative and genuinely enjoyable.',
    name: 'Ayesha Khan',
    role: 'Founder, Z Academy',
    avatar: '/home/avatar-ayesha.webp',
  },
];

export default function VisionTestimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];
  const step = (direction: number) => setIndex((value) => (value + direction + testimonials.length) % testimonials.length);

  return (
    <section className="dvx-vision" aria-labelledby="dvx-vision-title">
      <div className="dvx-vision__scene" aria-hidden="true">
        <img
          src="/home/vision-scene.webp"
          alt=""
          width={1536}
          height={640}
          loading="lazy"
          decoding="async"
          data-dvx-parallax="0.3"
          data-dvx-parallax-max="28"
        />
      </div>
      <div className="dvx-vision__fade" aria-hidden="true" />

      <div className="dvx-wrap dvx-vision__inner">
        <div className="dvx-vision__copy" data-dvx-reveal>
          <p className="dvx-eyebrow">Our Vision</p>
          <h2 className="dvx-h2" id="dvx-vision-title">
            Engineering a
            <br />
            smarter tomorrow.
          </h2>
          <p className="dvx-vision__text">
            To be a global technology leader, creating innovative digital solutions that empower people and businesses.
          </p>
          <Link href="/vision" className="dvx-btn dvx-btn--dark">
            Discover Our Vision <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <div className="dvx-vision__spacer" aria-hidden="true" />

        <div className="dvx-testimonials" data-dvx-reveal style={{ '--dvx-i': 1 } as CSSProperties}>
          <p className="dvx-eyebrow">Testimonials</p>
          <h2 className="dvx-testimonials__title">Trusted by visionary clients</h2>

          <figure className="dvx-quote" data-dvx-tilt="4">
            <span className="dvx-quote__mark" aria-hidden="true">
              “
            </span>
            <blockquote key={index}>{active.quote}</blockquote>
          </figure>

          <div className="dvx-testimonials__meta">
            <img key={active.avatar} className="dvx-testimonials__avatar" src={active.avatar} alt={`Portrait of ${active.name}`} width={80} height={80} loading="lazy" decoding="async" />
            <div className="dvx-testimonials__person" key={`${index}-person`}>
              <strong>{active.name}</strong>
              <small>{active.role}</small>
            </div>

            <div className="dvx-testimonials__nav">
              <button type="button" onClick={() => step(-1)} aria-label="Show previous testimonial">
                <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
              </button>
              <span className="dvx-testimonials__count" aria-live="polite">
                {index + 1} <i>/</i> {testimonials.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Show next testimonial">
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
