import type { ProductDetail } from '@/lib/products';

export default function ProductFeatures({ product }: { product: ProductDetail }) {
  return (
    <>
      <section className="dvx-pd-features" aria-labelledby="dvx-product-features-title">
        <div className="dvx-wrap">
          <div className="dvx-pd-section-head">
            <div>
              <p className="dvx-eyebrow">{product.modules ? 'Platform capabilities' : 'Feature areas'}</p>
              <h2 className="dvx-h2" id="dvx-product-features-title">
                {product.featureSectionTitle}
              </h2>
            </div>
            <p className="dvx-section-blurb">{product.featureSectionBlurb}</p>
          </div>

          {product.industries && product.industries.length > 0 && (
            <div className="dvx-pd-industries">
              <b>Built for</b>
              {product.industries.map((industry) => (
                <span key={industry}>{industry}</span>
              ))}
            </div>
          )}

          <ul className="dvx-pd-grid">
            {product.features.map((feature) => (
              <li key={feature.title} className="dvx-pd-card">
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {product.modules && product.modules.length > 0 && (
        <section className="dvx-pd-modules" aria-labelledby="dvx-product-modules-title">
          <span className="dvx-ring dvx-ring--lime dvx-pd-modules__ring" aria-hidden="true" />
          <div className="dvx-wrap">
            <div className="dvx-pd-modules__head">
              <div>
                <p className="dvx-eyebrow dvx-eyebrow--on-dark">Modules</p>
                <h2 className="dvx-pd-modules__title" id="dvx-product-modules-title">
                  Six modules. One connected workspace.
                </h2>
              </div>
              <p className="dvx-pd-modules__blurb">
                Communication, tasks, meetings, clients, people and workflows — each module covers a core part of the
                business.
              </p>
            </div>

            <ul className="dvx-pd-module-grid">
              {product.modules.map((module) => (
                <li key={module.code} className="dvx-pd-module">
                  <span className="dvx-pd-module__code">
                    <i aria-hidden="true" />
                    {module.code}
                  </span>
                  <h3>{module.name}</h3>
                  <p>{module.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
