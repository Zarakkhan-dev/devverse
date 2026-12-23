import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from './data';

export default function ProductFamily() {
  return (
    <section className="dvx-products" id="products" aria-labelledby="dvx-products-title">
      <div className="dvx-wrap">
        <div className="dvx-products__head">
          <div>
            <p className="dvx-eyebrow">Our Ecosystem</p>
            <h2 className="dvx-h2" id="dvx-products-title">
              Z Group Product Family
            </h2>
          </div>
          <p className="dvx-section-blurb">
            A powerful ecosystem of digital products, built under the umbrella of Z Group of Companies.
          </p>
          <Link href="/products" className="dvx-underline-link">
            Explore All Products <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <ul className="dvx-products__grid">
          {products.map((product) => (
            <li key={product.name}>
              <Link href={product.href} className="dvx-product">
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
