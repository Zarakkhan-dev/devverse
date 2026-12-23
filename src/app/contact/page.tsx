import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContactExperience from '@/components/contact/ContactExperience';
import { getSiteInfo } from '@/lib/siteInfo';

export const metadata: Metadata = {
  title: 'Contact — Devverse IT Solution',
  description:
    'Get in touch with Devverse IT Solution. Have a project in mind? Send us a message and we will respond as soon as possible.',
  openGraph: {
    title: 'Contact — Devverse IT Solution',
    description: 'We would love to hear from you. Send us a message and we will respond as soon as possible.',
    type: 'website',
  },
};

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const siteInfo = await getSiteInfo();

  return (
    <Suspense fallback={<div className="dvx" aria-hidden="true" />}>
      <ContactExperience siteInfo={siteInfo} />
    </Suspense>
  );
}
