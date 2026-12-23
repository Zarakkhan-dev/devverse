import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const products = [
  {
    slug: 'zpos',
    name: 'ZPOS',
    fullName: 'Z Point of Sales',
    description: 'Automated point-of-sale system for mart, restaurant, and vendor businesses.',
  },
  {
    slug: 'zems',
    name: 'ZEMS',
    fullName: 'Z Enterprise Management System',
    description: 'Comprehensive automated platform for all business operations.',
  },
];

export default function ContactVision() {
  return (
    <section className="dvx-ct-vision" aria-labelledby="dvx-contact-vision-title">
      <span className="dvx-ring dvx-ring--lime dvx-ct-vision__ring-a" aria-hidden="true" />
      <span className="dvx-ring dvx-ring--chrome dvx-ct-vision__ring-b" aria-hidden="true" />

      <div className="dvx-wrap dvx-ct-vision__inner">
        <p className="dvx-eyebrow">Documentary</p>
        <h2 className="dvx-h2 dvx-ct-vision__title" id="dvx-contact-vision-title">
          The <em>Vision</em>
        </h2>
        <p className="dvx-ct-vision__text">
          Every conversation starts with understanding your unique challenges. Through ZPOS and ZEMS, our proprietary
          automated systems, we map your ecosystem and deliver solutions that create lasting impact.
        </p>

        <div className="dvx-ct-vision__cards">
          {products.map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}`} className="dvx-ct-vision__card">
              <h3>{product.name}</h3>
              <small>{product.fullName}</small>
              <p>{product.description}</p>
              <span className="dvx-ct-vision__card-link">
                View product <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="dvx-ct-vision__ceo">
          <span className="dvx-ct-vision__avatar" aria-hidden="true">
            ZK
          </span>
          <div>
            <strong>Zarak Khan</strong>
            <span className="dvx-ct-vision__role">CEO &amp; Founder, Devverse IT Solution</span>
          </div>
        </div>
      </div>
    </section>
  );
}
