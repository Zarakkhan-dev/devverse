import Link from 'next/link';
import { ArrowUpRight, Send } from 'lucide-react';

type Props = {
  title: string;
  copy: string;
  href?: string;
  ctaLabel?: string;
};

export default function ProductCta({ title, copy, href = '/contact', ctaLabel = 'Start a conversation' }: Props) {
  return (
    <section className="dvx-pg-cta" aria-label="Get in touch">
      <div className="dvx-wrap">
        <div className="dvx-cta__bar">
          <span className="dvx-cta__icon" aria-hidden="true">
            <Send size={24} strokeWidth={1.6} />
          </span>
          <div className="dvx-cta__copy">
            <h2 className="dvx-cta__title">{title}</h2>
            <p>{copy}</p>
          </div>
          <Link href={href} className="dvx-btn dvx-btn--lime dvx-cta__btn">
            {ctaLabel} <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
