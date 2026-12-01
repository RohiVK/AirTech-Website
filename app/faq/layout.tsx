import React from 'react';
import type { Metadata } from 'next';
import { SITE_URL, getFaqPageJsonLd, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers on AirTech Hitachi AC dealership in Chennai, room tonnage sizing (1.0T, 1.5T, 2.0T), coastal corrosion protection, genuine OEM warranty, and AMC servicing.',
  alternates: {
    canonical: '/faq/',
  },
  openGraph: {
    title: 'Frequently Asked Questions | AirTech Hitachi Chennai',
    description:
      'Direct answers on room tonnage sizing, coastal AC protection, genuine Hitachi warranty, and AC maintenance in Chennai.',
    url: `${SITE_URL}/faq/`,
    type: 'website',
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  const faqSchema = getFaqPageJsonLd();
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq/' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
