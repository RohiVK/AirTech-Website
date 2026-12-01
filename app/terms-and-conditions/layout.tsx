import React from 'react';
import type { Metadata } from 'next';
import { SITE_URL, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Terms and Conditions governing access to airtechhitachi.in, intellectual property, Hitachi product specifications, and HVAC services by AirTech Chennai.',
  alternates: {
    canonical: '/terms-and-conditions/',
  },
  openGraph: {
    title: 'Terms and Conditions | AirTech Hitachi Chennai',
    description:
      'Website governance, warranty terms, and service conditions for AirTech Hitachi Chennai.',
    url: `${SITE_URL}/terms-and-conditions/`,
    type: 'website',
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions/' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
