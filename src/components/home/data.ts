import { productCatalog } from '@/lib/products';

export type Product = {
  name: string;
  tagline: string;
  cardImage: string;
  cardAlt: string;
  href: string;
};

export const products: Product[] = productCatalog.map((product) => ({
  name: product.name,
  tagline: product.tagline,
  cardImage: product.cardImage,
  cardAlt: product.cardAlt,
  href: `/products/${product.slug}`,
}));

export const navLinks = [
  { name: 'Products', href: '/products' },
  { name: 'Work', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Vision', href: '/vision' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Careers', href: '/careers' },
];

export const contact = {
  email: 'zarak.khan.swe@gmail.com',
  phone: '+92-302-6061031',
  location: 'Remote',
};
