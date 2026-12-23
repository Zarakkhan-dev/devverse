import { ArrowUpRight } from 'lucide-react';
import type { ProductDetail } from '@/lib/products';

export default function ProductOverview({ product }: { product: ProductDetail }) {
  return (
    <section className="dvx-pd-overview" aria-labelledby="dvx-product-overview-title">
      <span className="dvx-ring dvx-ring--lime dvx-pd-overview__ring-a" aria-hidden="true" />
      <span className="dvx-ring dvx-ring--chrome dvx-pd-overview__ring-b" aria-hidden="true" />

      <div className="dvx-wrap dvx-pd-overview__grid">
        <div>
          <p className="dvx-eyebrow dvx-eyebrow--on-dark">Product overview</p>
          <h2 className="dvx-pd-overview__title" id="dvx-product-overview-title">
            {product.overviewTitle}
          </h2>
        </div>

        <div>
          <p className="dvx-pd-overview__text">{product.overview}</p>

          <dl className="dvx-pd-facts">
            <div>
              <dt>Domain</dt>
              <dd>{product.domain}</dd>
            </div>
            {product.modules ? (
              <div>
                <dt>Modules</dt>
                <dd>{product.modules.length} connected modules</dd>
              </div>
            ) : (
              <div>
                <dt>Feature areas</dt>
                <dd>{product.features.length} capability areas</dd>
              </div>
            )}
            {product.reference && (
              <div>
                <dt>Reference</dt>
                <dd>
                  <a href={product.reference.url} target="_blank" rel="noopener noreferrer">
                    {product.reference.label}
                    <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt>Platform</dt>
              <dd>Z Group of Companies</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
