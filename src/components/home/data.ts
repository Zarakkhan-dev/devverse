export type Product = {
  name: string;
  tagline: string;
  cardImage: string;
  cardAlt: string;
  href: string;
};

export const products: Product[] = [
  {
    name: 'Z Driver',
    tagline: 'Mobility & driver workflows',
    cardImage: '/home/card-z-driver.webp',
    cardAlt: 'A black luxury sedan, representing the Z Driver mobility platform',
    href: '/contact?product=Z%20Driver',
  },
  {
    name: 'Z Academy',
    tagline: 'Education & learning platform',
    cardImage: '/home/card-z-academy.webp',
    cardAlt: 'A black graduation cap, representing the Z Academy learning platform',
    href: '/contact?product=Z%20Academy',
  },
  {
    name: 'Z Estate',
    tagline: 'Real estate solutions',
    cardImage: '/home/card-z-estate.webp',
    cardAlt: 'A modern luxury villa, representing the Z Estate real estate platform',
    href: '/contact?product=Z%20Estate',
  },
  {
    name: 'ZPOS',
    tagline: 'Retail & hospitality OS',
    cardImage: '/home/card-zpos.webp',
    cardAlt: 'A black point-of-sale terminal, representing the ZPOS retail operating system',
    href: '/contact?product=ZPOS',
  },
  {
    name: 'ZEMS',
    tagline: 'Enterprise management',
    cardImage: '/home/card-zems.webp',
    cardAlt: 'Dark analytics dashboards, representing the ZEMS enterprise management system',
    href: '/contact?product=ZEMS',
  },
];

export const navLinks = [
  { name: 'Work', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Vision', href: '/vision' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Careers', href: '/careers' },
];

export const contact = {
  email: 'zarak.khan.swe@gmail.com',
  phone: '+923101758072',
  location: 'Remote',
};
