import Link from 'next/link';
import { ArrowUpRight, Send } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="dvx-cta" aria-labelledby="dvx-cta-title">
      <div className="dvx-wrap">
        <div className="dvx-cta__bar" data-dvx-reveal>
          <span className="dvx-cta__icon" aria-hidden="true">
            <Send size={24} strokeWidth={1.6} />
          </span>
          <div className="dvx-cta__copy">
            <h2 className="dvx-cta__title" id="dvx-cta-title">
              Let’s build something exceptional together.
            </h2>
            <p>Have a project in mind? Get in touch with our team.</p>
          </div>
          <Link href="/contact" className="dvx-btn dvx-btn--lime dvx-cta__btn">
            Start a project <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
