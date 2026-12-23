import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProductDetail } from '@/lib/products';

export default function EcosystemLinks({ products }: { products: ProductDetail[] }) {
  return (
    <section className="dvx-pd-more" aria-labelledby="dvx-pd-more-title">
      <div className="dvx-wrap">
        <div className="dvx-pd-more__head">
          <div>
            <p className="dvx-eyebrow">The ecosystem</p>
            <h2 className="dvx-h2" id="dvx-pd-more-title">
              Explore the other platforms
            </h2>
          </div>
          <Link href="/products" className="dvx-underline-link">
            View all products <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <ul className="dvx-pd-more__grid">
          {products.map((product) => (
            <li key={product.slug}>
              <Link href={`/products/${product.slug}`} className="dvx-pd-more__card">
                <img src={product.workImage} alt={product.workAlt} width={1248} height={832} loading="lazy" decoding="async" />
                <span className="dvx-pd-more__body">
                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.domain}</small>
                  </span>
                  <span className="dvx-pd-more__go" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
