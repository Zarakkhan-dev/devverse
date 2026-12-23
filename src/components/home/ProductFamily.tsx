import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from './data';

export default function ProductFamily() {
  return (
    <section className="dvx-products" id="products" aria-labelledby="dvx-products-title">
      <div className="dvx-wrap">
        <div className="dvx-products__head">
          <div data-dvx-reveal style={{ '--dvx-i': 0 } as CSSProperties}>
            <p className="dvx-eyebrow">Our Ecosystem</p>
            <h2 className="dvx-h2" id="dvx-products-title">
              Z Group Product Family
            </h2>
          </div>
          <p className="dvx-section-blurb" data-dvx-reveal style={{ '--dvx-i': 1 } as CSSProperties}>
            A powerful ecosystem of digital products, built under the umbrella of Z Group of Companies.
          </p>
          <Link href="/vision" className="dvx-underline-link" data-dvx-reveal style={{ '--dvx-i': 2 } as CSSProperties}>
            Explore All Products <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <ul className="dvx-products__grid">
          {products.map((product, index) => (
            <li key={product.name} data-dvx-reveal style={{ '--dvx-i': index } as CSSProperties}>
              <Link href={product.href} className="dvx-product" data-dvx-tilt="7">
                <img className="dvx-product__img" src={product.cardImage} alt={product.cardAlt} width={916} height={600} loading="lazy" decoding="async" />
                <span className="dvx-product__body">
                  <span className="dvx-product__text">
                    <strong>{product.name}</strong>
                    <small>{product.tagline}</small>
                  </span>
                  <span className="dvx-product__go" aria-hidden="true">
                    <ArrowRight size={16} strokeWidth={2} />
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
