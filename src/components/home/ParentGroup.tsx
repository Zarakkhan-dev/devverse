import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Building2, Globe, Users } from 'lucide-react';

const stats = [
  { icon: Building2, value: '7', label: 'Companies' },
  { icon: Users, value: '100+', label: 'Professionals' },
  { icon: Globe, value: 'Global', label: 'Vision' },
];

export default function ParentGroup() {
  return (
    <section className="dvx-group" aria-labelledby="dvx-group-title">
      <img
        className="dvx-group__bg"
        src="/home/group-building.webp"
        alt=""
        width={1536}
        height={640}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        data-dvx-parallax="0.38"
        data-dvx-parallax-max="30"
      />
      <div className="dvx-group__shade" aria-hidden="true" />
      <span
        className="dvx-ring dvx-ring--lime dvx-group__ribbon dvx-group__ribbon--left"
        aria-hidden="true"
        data-dvx-parallax="0.5"
        data-dvx-parallax-max="78"
      />
      <span
        className="dvx-ring dvx-ring--lime dvx-group__ribbon dvx-group__ribbon--right"
        aria-hidden="true"
        data-dvx-parallax="0.32"
        data-dvx-parallax-max="70"
      />

      <div className="dvx-wrap dvx-group__inner">
        <div className="dvx-group__copy" data-dvx-reveal>
          <p className="dvx-eyebrow dvx-eyebrow--on-dark">Our Parent Group</p>
          <h2 className="dvx-h2 dvx-group__title" id="dvx-group-title">
            Z Group of Companies
          </h2>
          <p className="dvx-group__text">
            A diversified group of companies, driving innovation across multiple industries with a strong focus on
            technology.
          </p>
          <Link href="/about" className="dvx-btn dvx-btn--ghost">
            Learn More <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <div className="dvx-group__side" data-dvx-reveal style={{ '--dvx-i': 1 } as CSSProperties}>
          <p className="dvx-group__lead">Devverse is a proud part of Z Group of Companies.</p>
          <ul className="dvx-group__stats">
            {stats.map(({ icon: Icon, value, label }) => (
              <li key={label}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
