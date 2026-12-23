import type { Metadata } from 'next';
import SiteHeader from '@/components/home/SiteHeader';
import SiteFooter from '@/components/home/SiteFooter';
import ProductsHero from '@/components/products/ProductsHero';
import ProductShowcase from '@/components/products/ProductShowcase';
import ProductCta from '@/components/products/ProductCta';
import { productCatalog } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Products — Z Group Product Family | Devverse IT Solution',
  description:
    'Explore the Z Group Product Family: Z Driver, Z Academy, Z Estate, ZPOS and ZEMS — five specialised platforms for mobility, education, property, commerce and enterprise.',
  openGraph: {
    title: 'Z Group Product Family — Devverse IT Solution',
    description: 'Mobility. Education. Property. Commerce. Enterprise. One ecosystem, five specialised platforms.',
    type: 'website',
  },
};

export default function ProductsPage() {
  return (
    <div className="dvx">
      <SiteHeader />
      <main>
        <ProductsHero />

        <section className="dvx-pg-list" id="ecosystem" aria-label="Z Group product platforms">
          <div className="dvx-wrap">
            {productCatalog.map((product, index) => (
              <ProductShowcase key={product.slug} product={product} flipped={index % 2 === 1} />
            ))}
          </div>
        </section>

        <ProductCta
          title="Not sure which platform fits your workflow?"
          copy="Tell us how your business works today and we’ll help you find the right starting point."
        />
      </main>
      <SiteFooter />
    </div>
  );
}
