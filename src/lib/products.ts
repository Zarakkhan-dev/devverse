export type ProductFeature = {
  title: string;
  detail: string;
};

export type ProductModule = {
  code: string;
  name: string;
  detail: string;
};

export type ProductReference = {
  label: string;
  url: string;
};

export type ProductDetail = {
  slug: string;
  number: string;
  name: string;
  domain: string;
  tagline: string;
  positioning: string;
  overviewTitle: string;
  overview: string;
  featureSectionTitle: string;
  featureSectionBlurb: string;
  cardImage: string;
  cardAlt: string;
  workImage: string;
  workAlt: string;
  reference?: ProductReference;
  industries?: string[];
  features: ProductFeature[];
  modules?: ProductModule[];
};

export const productCatalog: ProductDetail[] = [
  {
    slug: 'z-driver',
    number: '01',
    name: 'Z Driver',
    domain: 'Mobility & Transportation',
    tagline: 'Mobility & driver workflows',
    positioning: 'A mobility platform designed to connect drivers, vehicles and transportation workflows.',
    overviewTitle: 'Driver and transportation workflows in one platform.',
    overview:
      'Z Driver brings driver, vehicle and transportation workflows together in a single mobility platform. Driver profiles and registration, vehicle records, rides, trips and bookings sit alongside operations dashboards, notifications and administration — so the whole operation can be managed from one place.',
    featureSectionTitle: 'What Z Driver covers',
    featureSectionBlurb: 'The core capability areas that make up the Z Driver mobility platform.',
    cardImage: '/home/card-z-driver.webp',
    cardAlt: 'A black luxury sedan, representing the Z Driver mobility platform',
    workImage: '/home/work-driver.webp',
    workAlt: 'A black luxury sedan in a dark studio, the Z Driver mobility platform',
    features: [
      { title: 'Driver management', detail: 'Driver profiles, registration and accounts' },
      { title: 'Vehicle management', detail: 'Vehicle records kept alongside driver operations' },
      { title: 'Ride & trip workflows', detail: 'The flow of a ride, from booking through to completion' },
      { title: 'Booking management', detail: 'Bookings organised and tracked in one place' },
      { title: 'User accounts & role-based access', detail: 'Accounts and permissions assigned by role' },
      { title: 'Operations dashboard', detail: 'A working view of day-to-day operations' },
      { title: 'Notifications', detail: 'Updates for the people involved in each trip' },
      { title: 'Administration', detail: 'Platform-level controls and oversight' },
    ],
  },
  {
    slug: 'z-academy',
    number: '02',
    name: 'Z Academy',
    domain: 'Online Learning & Education',
    tagline: 'Education & learning platform',
    positioning: 'A complete digital education ecosystem connecting students, teachers and learning experiences.',
    overviewTitle: 'A complete digital education ecosystem.',
    overview:
      'Z Academy is an online learning academy platform that connects students with teachers for live one-to-one and group learning. Students discover teachers, enrol in courses, book classes, pay and leave reviews — while teachers manage their profile, schedule, content and earnings. An admin dashboard keeps the whole academy in view.',
    featureSectionTitle: 'What Z Academy covers',
    featureSectionBlurb:
      'Everything needed to run an online academy — from teacher onboarding and live classes to payments and payouts.',
    cardImage: '/home/card-z-academy.webp',
    cardAlt: 'A black graduation cap, representing the Z Academy learning platform',
    workImage: '/home/work-academy.webp',
    workAlt: 'A laptop showing an online learning dashboard, the Z Academy platform',
    reference: { label: 'roombr.com', url: 'https://roombr.com' },
    features: [
      { title: 'Student accounts', detail: 'Profiles and access for learners' },
      { title: 'Teacher onboarding', detail: 'Teacher registration reviewed and approved by admin' },
      { title: 'Teacher discovery', detail: 'Find the right teacher for a subject or goal' },
      { title: 'Teacher profiles', detail: 'Subjects, experience and class formats at a glance' },
      { title: 'Course management', detail: 'Courses created, organised and published' },
      { title: 'Live one-to-one classes', detail: 'Individual sessions between a student and teacher' },
      { title: 'Group classes', detail: 'Shared sessions for multiple learners' },
      { title: 'Scheduling', detail: 'Class times coordinated across students and teachers' },
      { title: 'Enrolment management', detail: 'Students enrolled and tracked per course' },
      { title: 'Payments', detail: 'Class and course payments handled in-platform' },
      { title: 'Subscriptions', detail: 'Recurring access plans for learners' },
      { title: 'Reviews & ratings', detail: 'Feedback shared after learning experiences' },
      { title: 'Messaging', detail: 'Direct communication between students and teachers' },
      { title: 'Notifications', detail: 'Updates about classes, schedules and payments' },
      { title: 'Content management', detail: 'Learning material organised in one place' },
      { title: 'Teacher earnings & payouts', detail: 'Earnings tracked and paid out to teachers' },
      { title: 'Admin dashboard', detail: 'Central oversight of the academy' },
    ],
  },
  {
    slug: 'z-estate',
    number: '03',
    name: 'Z Estate',
    domain: 'Real Estate & Property Management',
    tagline: 'Real estate solutions',
    positioning:
      'A digital real estate ecosystem for discovering properties and managing property-related business workflows.',
    overviewTitle: 'Real estate discovery and property workflows in one ecosystem.',
    overview:
      'Z Estate is a digital real estate ecosystem built for discovering properties and managing the business behind them. Customers browse the marketplace, explore listings through rich media and connect with dealers, while dealers and administrators manage listings, bookings, deals, payments and content from a single platform.',
    featureSectionTitle: 'What Z Estate covers',
    featureSectionBlurb: 'The capability areas behind property discovery and real estate business workflows.',
    cardImage: '/home/card-z-estate.webp',
    cardAlt: 'A modern luxury villa, representing the Z Estate real estate platform',
    workImage: '/home/work-estate.webp',
    workAlt: 'A modern luxury villa at dusk, the Z Estate real estate platform',
    reference: { label: 'dmproperties.com', url: 'https://dmproperties.com' },
    features: [
      { title: 'Property listings', detail: 'Properties presented with the details buyers look for' },
      { title: 'Property discovery', detail: 'Search and browse properties across the marketplace' },
      { title: 'Property details with media', detail: 'Photo and media galleries for every listing' },
      { title: 'Customer accounts', detail: 'Accounts for people exploring and enquiring about property' },
      { title: 'Dealer management', detail: 'Dealer profiles and the listings they manage' },
      { title: 'Property marketplace', detail: 'A shared space where listings and demand meet' },
      { title: 'Booking management', detail: 'Visits and property appointments organised in one place' },
      { title: 'Deal management', detail: 'Property deals tracked from enquiry to close' },
      { title: 'Payment management', detail: 'Payments recorded against deals' },
      { title: 'Media management', detail: 'Property images and media handled in one place' },
      { title: 'Content management', detail: 'Listings and site content kept current' },
      { title: 'Reviews', detail: 'Feedback from customers about properties and dealers' },
      { title: 'Notifications', detail: 'Updates for customers, dealers and admins' },
      { title: 'Admin panel', detail: 'Central control over the real estate platform' },
    ],
  },
  {
    slug: 'zpos',
    number: '04',
    name: 'ZPOS',
    domain: 'Point of Sale & Business Operations',
    tagline: 'Retail & hospitality OS',
    positioning: 'A centralised POS and operations platform for everyday transactions.',
    overviewTitle: 'One place for every transaction.',
    overview:
      'ZPOS is a centralised point of sale and business operations platform built for everyday transactions. Checkout, products, inventory, sales, orders, customers and payments live in one system, with receipts, reporting and a dashboard that show how the business is performing. It is designed for retail stores, marts, restaurants and similar businesses.',
    featureSectionTitle: 'What ZPOS covers',
    featureSectionBlurb: 'The core areas of a point of sale and day-to-day business operations platform.',
    cardImage: '/home/card-zpos.webp',
    cardAlt: 'A black point-of-sale terminal, representing the ZPOS retail operating system',
    workImage: '/home/work-zpos.webp',
    workAlt: 'A point-of-sale terminal on a cafe counter, the ZPOS retail platform',
    reference: { label: 'denrama.net', url: 'https://denrama.net' },
    industries: ['Retail stores', 'Marts', 'Restaurants', 'Similar businesses'],
    features: [
      { title: 'POS checkout', detail: 'A fast point of sale for counter and table service' },
      { title: 'Product management', detail: 'Products, pricing and categories kept organised' },
      { title: 'Inventory management', detail: 'Stock levels tracked as sales happen' },
      { title: 'Sales management', detail: 'Every sale recorded and easy to review' },
      { title: 'Order management', detail: 'Orders tracked from placement to fulfilment' },
      { title: 'Customer management', detail: 'Customer records attached to their purchases' },
      { title: 'Payment management', detail: 'Payment methods handled at checkout' },
      { title: 'Receipts', detail: 'A receipt issued for every transaction' },
      { title: 'Business reporting', detail: 'Reports that show how the business is performing' },
      { title: 'Staff operations', detail: 'Day-to-day staff activity inside the system' },
      { title: 'Store management', detail: 'Store details and settings in one place' },
      { title: 'Dashboard', detail: 'A central view of the business at a glance' },
    ],
  },
  {
    slug: 'zems',
    number: '05',
    name: 'ZEMS',
    domain: 'Enterprise Management System',
    tagline: 'Enterprise management',
    positioning:
      'An integrated enterprise workspace bringing people, clients, tasks, communication and workflows together.',
    overviewTitle: 'One system. Connected business operations.',
    overview:
      'ZEMS is an enterprise management system built around six connected modules — COMMNET, TASKFORGE, MEETORBIT, ClientOS, PeopleOps and FlowLedger. Communication, tasks, meetings, clients, people and workflows sit inside one workspace, giving the whole organisation a shared view of operations with role-based access and centralised administration.',
    featureSectionTitle: 'Platform capabilities',
    featureSectionBlurb: 'The platform-level capabilities that sit across every ZEMS module.',
    cardImage: '/home/card-zems.webp',
    cardAlt: 'Dark analytics dashboards, representing the ZEMS enterprise management system',
    workImage: '/home/work-zems.webp',
    workAlt: 'Dark analytics dashboards on a desk, the ZEMS management system',
    reference: { label: 'movableacousticwalls.co.uk', url: 'https://movableacousticwalls.co.uk' },
    modules: [
      { code: 'COMMNET', name: 'Business communication', detail: 'Business communication kept in one connected channel.' },
      { code: 'TASKFORGE', name: 'Task management', detail: 'Tasks assigned, tracked and completed across teams.' },
      { code: 'MEETORBIT', name: 'Meeting management', detail: 'Meetings planned, scheduled and followed up.' },
      { code: 'ClientOS', name: 'Client management', detail: 'Client relationships and details kept organised.' },
      { code: 'PeopleOps', name: 'People management', detail: 'People and teams managed across the organisation.' },
      { code: 'FlowLedger', name: 'Business workflows', detail: 'Business workflows kept visible and moving.' },
    ],
    features: [
      { title: 'Centralised business dashboard', detail: 'The whole organisation’s operations in one view' },
      { title: 'User & team management', detail: 'People, roles and teams organised in one place' },
      { title: 'Organisation-wide workflow visibility', detail: 'See how work moves across departments' },
      { title: 'Connected operational modules', detail: 'Modules that share context with each other' },
      { title: 'Role-based access', detail: 'The right access for every role' },
      { title: 'Enterprise administration', detail: 'Top-level controls for the organisation' },
    ],
  },
];

export function getProductBySlug(slug: string) {
  return productCatalog.find((product) => product.slug === slug);
}

export function contactHrefForProduct(name: string) {
  return `/contact?product=${encodeURIComponent(name)}`;
}
