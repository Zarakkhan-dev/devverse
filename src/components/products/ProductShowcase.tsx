import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { contactHrefForProduct, type ProductDetail } from '@/lib/products';

type Props = {
  product: ProductDetail;
  flipped?: boolean;
};

export default function ProductShowcase({ product, flipped = false }: Props) {
  return (
    <article id={product.slug} className={`dvx-pg-item${flipped ? ' is-flipped' : ''}`} aria-labelledby={`dvx-showcase-${product.slug}`}>
      <div className="dvx-pg-item__media">
        <div className="dvx-pg-item__frame">
          <img src={product.workImage} alt={product.workAlt} width={1248} height={832} loading="lazy" decoding="async" />
          <span className="dvx-pg-item__tag">
            <i aria-hidden="true" />
            {product.name}
          </span>
        </div>
      </div>

      <div className="dvx-pg-item__copy">
        <div className="dvx-pg-item__top">
          <span>
            {product.number} / {product.domain}
          </span>
        </div>

        <div className="dvx-pg-item__title">
          <h2 id={`dvx-showcase-${product.slug}`}>{product.name}</h2>
          <em>{product.tagline}</em>
        </div>

        <p className="dvx-pg-item__position">{product.positioning}</p>
        <p className="dvx-pg-item__desc">{product.overview}</p>

        {product.modules && product.modules.length > 0 && (
          <>
            <h3 className="dvx-pg-item__subhead">Modules</h3>
            <ul className="dvx-pg-modules">
              {product.modules.map((module) => (
                <li key={module.code} className="dvx-pg-module">
                  <b>{module.code}</b>
                  <strong>{module.name}</strong>
                  <small>{module.detail}</small>
                </li>
              ))}
            </ul>
          </>
        )}

        {product.industries && product.industries.length > 0 && (
          <>
            <h3 className="dvx-pg-item__subhead">Industries</h3>
            <div className="dvx-pg-industries">
              {product.industries.map((industry) => (
                <span key={industry}>{industry}</span>
              ))}
            </div>
          </>
        )}

        <h3 className="dvx-pg-item__subhead">{product.modules ? 'Platform capabilities' : 'Feature areas'}</h3>
        <ul className="dvx-pg-features">
          {product.features.map((feature) => (
            <li key={feature.title}>
              <b>{feature.title}</b>
              <span>{feature.detail}</span>
            </li>
          ))}
        </ul>

        <div className="dvx-pg-item__meta">
          {product.reference && (
            <a href={product.reference.url} className="dvx-pg-item__ref" target="_blank" rel="noopener noreferrer">
              Reference site: {product.reference.label}
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
          <span className="dvx-pg-item__note">Part of Z Group of Companies</span>
        </div>

        <div className="dvx-pg-item__actions">
          <Link href={`/products/${product.slug}`} className="dvx-btn dvx-btn--dark dvx-btn--sm">
            Product overview <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
          <Link href={contactHrefForProduct(product.name)} className="dvx-underline-link">
            Discuss {product.name}
          </Link>
        </div>
      </div>
    </article>
  );
}
