import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ChevronRight } from 'lucide-react';
import { contactHrefForProduct, type ProductDetail } from '@/lib/products';

export default function ProductHero({ product }: { product: ProductDetail }) {
  return (
    <section className="dvx-pd-hero" aria-labelledby="dvx-product-title">
      <div className="dvx-wrap">
        <nav className="dvx-pd-hero__crumb dvx-rise" aria-label="Breadcrumb">
          <Link href="/products">Products</Link>
          <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="dvx-pd-hero__inner">
          <div>
            <p className="dvx-eyebrow dvx-rise" style={{ animationDelay: '90ms' }}>
              {product.number} / Z Group Product Family
            </p>
            <h1 id="dvx-product-title" className="dvx-pd-hero__title dvx-rise" style={{ animationDelay: '140ms' }}>
              {product.name}
            </h1>
            <span className="dvx-pd-hero__sub dvx-rise" style={{ animationDelay: '200ms' }}>
              {product.domain}
            </span>
            <p className="dvx-pd-hero__lead dvx-rise" style={{ animationDelay: '260ms' }}>
              {product.positioning}
            </p>

            <div className="dvx-pd-hero__actions dvx-rise" style={{ animationDelay: '320ms' }}>
              <Link href={contactHrefForProduct(product.name)} className="dvx-btn dvx-btn--dark">
                Discuss {product.name} <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link href="/products" className="dvx-textlink">
                <ArrowLeft size={16} strokeWidth={1.9} aria-hidden="true" /> All products
              </Link>
            </div>

            <div className="dvx-pd-hero__meta dvx-rise" style={{ animationDelay: '380ms' }}>
              {product.reference && (
                <a href={product.reference.url} target="_blank" rel="noopener noreferrer">
                  Reference site: {product.reference.label}
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              )}
              <span>Part of Z Group of Companies</span>
            </div>
          </div>

          <div className="dvx-pd-media dvx-rise" style={{ animationDelay: '220ms' }}>
            <span className="dvx-ring dvx-ring--lime dvx-pd-media__ring" aria-hidden="true" />
            <div className="dvx-pd-media__frame">
              <img
                src={product.workImage}
                alt={product.workAlt}
                width={1248}
                height={832}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
