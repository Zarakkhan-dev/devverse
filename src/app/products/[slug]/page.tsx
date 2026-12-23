import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/home/SiteHeader';
import SiteFooter from '@/components/home/SiteFooter';
import ProductHero from '@/components/products/ProductHero';
import ProductOverview from '@/components/products/ProductOverview';
import ProductFeatures from '@/components/products/ProductFeatures';
import EcosystemLinks from '@/components/products/EcosystemLinks';
import ProductCta from '@/components/products/ProductCta';
import { contactHrefForProduct, getProductBySlug, productCatalog } from '@/lib/products';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return productCatalog.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: 'Product not found — Devverse IT Solution' };
  }

  return {
    title: `${product.name} — ${product.domain} | Devverse IT Solution`,
    description: product.positioning,
    openGraph: {
      title: `${product.name} — ${product.domain}`,
      description: product.positioning,
      images: [product.workImage],
      type: 'website',
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const otherProducts = productCatalog.filter((item) => item.slug !== product.slug);

  return (
    <div className="dvx">
      <SiteHeader />
      <main>
        <ProductHero product={product} />
        <ProductOverview product={product} />
        <ProductFeatures product={product} />
        <EcosystemLinks products={otherProducts} />
        <ProductCta
          title={`Let’s talk about ${product.name}.`}
          copy="Tell us about the workflow you want to improve and we’ll show you how this platform could fit."
          href={contactHrefForProduct(product.name)}
          ctaLabel="Start a conversation"
        />
      </main>
      <SiteFooter />
    </div>
  );
}
