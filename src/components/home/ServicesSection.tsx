import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, Box, Cloud, Code, Lightbulb, Smartphone, Sparkles } from 'lucide-react';

const services = [
  { name: 'Custom Software Development', icon: Code, accent: true },
  { name: 'Product Engineering', icon: Box },
  { name: 'Web & Mobile Apps', icon: Smartphone },
  { name: 'Cloud & DevOps', icon: Cloud },
  { name: 'Digital Transformation', icon: Sparkles },
  { name: 'Consulting & Strategy', icon: Lightbulb },
];

export default function ServicesSection() {
  return (
    <section className="dvx-services" id="services" aria-labelledby="dvx-services-title">
      <div className="dvx-wrap">
        <div className="dvx-services__head">
          <div data-dvx-reveal style={{ '--dvx-i': 0 } as CSSProperties}>
            <p className="dvx-eyebrow">Our Services</p>
            <h2 className="dvx-h2" id="dvx-services-title">
              End-to-End Digital Solutions
            </h2>
          </div>
          <p className="dvx-section-blurb" data-dvx-reveal style={{ '--dvx-i': 1 } as CSSProperties}>
            From ideation to deployment — we build scalable, secure and future-ready digital solutions.
          </p>
          <Link href="/services" className="dvx-underline-link" data-dvx-reveal style={{ '--dvx-i': 2 } as CSSProperties}>
            View All Services <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <ul className="dvx-services__grid">
          {services.map(({ name, icon: Icon, accent }, index) => (
            <li key={name} data-dvx-reveal style={{ '--dvx-i': index } as CSSProperties}>
              <Link href="/services" className="dvx-service" data-dvx-tilt="7">
                <Icon className={`dvx-service__icon${accent ? ' is-accent' : ''}`} size={26} strokeWidth={1.6} aria-hidden="true" />
                <strong>{name}</strong>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
