import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { productCatalog } from '@/lib/products';

export default function ProductsHero() {
  return (
    <section className="dvx-pg-hero" aria-labelledby="dvx-products-page-title">
      <div className="dvx-pg-hero__decor" aria-hidden="true">
        <span className="dvx-ring dvx-ring--lime dvx-pg-hero__ring-a" />
        <span className="dvx-ring dvx-ring--chrome dvx-pg-hero__ring-b" />
      </div>

      <div className="dvx-wrap dvx-pg-hero__inner">
        <div>
          <p className="dvx-eyebrow dvx-rise">Z Group Product Family</p>
          <h1 id="dvx-products-page-title" className="dvx-pg-hero__title dvx-rise" style={{ animationDelay: '120ms' }}>
            One ecosystem.
            <em>Five platforms.</em>
          </h1>
          <p className="dvx-pg-hero__lead dvx-rise" style={{ animationDelay: '220ms' }}>
            Mobility. Education. Property. Commerce. Enterprise. Five specialised platforms built under Z Group of
            Companies, each designed around a different kind of everyday work.
          </p>
          <div className="dvx-pg-hero__actions dvx-rise" style={{ animationDelay: '300ms' }}>
            <Link href="/contact" className="dvx-btn dvx-btn--dark">
              Start a conversation <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
            <a href="#ecosystem" className="dvx-textlink">
              Explore the platforms <ArrowDown size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="dvx-pg-index dvx-rise" aria-label="Product platforms" style={{ animationDelay: '260ms' }}>
          {productCatalog.map((product) => (
            <a key={product.slug} href={`#${product.slug}`}>
              <small aria-hidden="true">{product.number}</small>
              <span>
                <b>{product.name}</b>
                <span>{product.domain}</span>
              </span>
              <ArrowUpRight size={17} strokeWidth={1.9} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
