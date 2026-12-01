export const SITE_URL = 'https://airtechhitachi.in';
export const BUSINESS_NAME = 'AirTech';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/AirTech+Hitachi/@13.0480192,80.1752344,862m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a52613683e8acc3:0xcd4bef41d8e051ac!8m2!3d13.0480192!4d80.1778093!16s%2Fg%2F1tdg1m__';

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How many years has AirTech been in business in Chennai?',
    answer:
      "AirTech was founded in Chennai in 2003 as Airtech Services, and officially partnered with Hitachi as an Authorized Dealer in 2004. Over the past two decades, we have been a key contributor to Tamil Nadu's HVAC development, delivering precision cooling solutions across luxury villas, apartments, and commercial projects under the direct engineering leadership of our founder, P.V. Kumar.",
  },
  {
    question: 'Which areas in Chennai do you service for sales and installation?',
    answer:
      'We handle projects across all major Chennai regions, including ECR, OMR, Adyar, Besant Nagar, Poes Garden, Boat Club, Anna Nagar, T. Nagar, Alwarpet, Nungambakkam, Velachery, Guindy, Kilpauk, Mylapore, K.K. Nagar, Valasaravakkam, and surrounding suburban areas. Our team visits your site directly to evaluate your layout.',
  },
  {
    question: 'How do I determine the right AC tonnage for my room?',
    answer:
      "As a general rule of thumb: up to 120 sq. ft requires a 1.0 Ton Inverter AC, 120 to 180 sq. ft requires a 1.5 Ton Inverter AC, and 180 to 260 sq. ft requires a 2.0 Ton Inverter AC. Rooms with direct west-facing afternoon sun, top-floor terrace ceilings, or large glass windows absorb more thermal load, so we evaluate room volume and heat gain before quoting.",
  },
  {
    question: 'Are your air conditioners genuine Hitachi with official warranty?',
    answer:
      "Yes, 100%. Because AirTech is an official authorized Hitachi dealer, all units arrive directly from Hitachi's factory in sealed packaging, and each unit's serial number is officially registered for full manufacturer warranty coverage including compressor and PCB protection.",
  },
  {
    question: "How do you protect outdoor AC units from Chennai's coastal corrosion?",
    answer:
      "Chennai's coastal belt carries salt humidity that corrodes ordinary condensers. We supply and install Hitachi systems with factory anti-corrosive hydrophilic fin coatings, use heavy-gauge copper lines with UV-treated insulation, and mount condensers on elevated heavy-duty brackets with rubber vibration dampers.",
  },
  {
    question: 'Do you provide maintenance and Annual Maintenance Contracts (AMC)?',
    answer:
      'Yes. We provide Comprehensive and Non-Comprehensive AMCs for residences, villas, clinics, offices, and commercial properties, covering scheduled chemical servicing, filter sterilization, refrigerant pressure checks, and priority breakdown support with 100% genuine Hitachi OEM spare parts.',
  },
  {
    question: 'How do I request a site inspection or get a quote?',
    answer:
      'You can call our Chennai office directly at +91 98418 06967 or +91 98412 53976, message us on WhatsApp at +91 98418 06967, or submit an enquiry through the consultation form on https://airtechhitachi.in/#contact for an itemized quotation.',
  },
];

export function getLocalBusinessGraphJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HVACBusiness',
        '@id': `${SITE_URL}/#organization`,
        name: BUSINESS_NAME,
        alternateName: ['AirTech Hitachi', 'AirTech Air Conditioning Chennai'],
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/images/airtech-logo.png`,
        },
        image: [
          `${SITE_URL}/assets/images/hero-landing.jpg`,
          `${SITE_URL}/assets/images/about-company.jpg`,
          `${SITE_URL}/assets/images/residential-ac.jpg`,
          `${SITE_URL}/assets/images/commercial-hvac.jpg`,
        ],
        description:
          'AirTech is an Exclusive Authorized Hitachi Air Conditioning Dealer in Chennai founded in 2003, specializing in residential inverter split/cassette ACs, commercial VRF/chiller HVAC systems, precision installation, and AMC maintenance across Tamil Nadu.',
        foundingDate: '2003',
        founder: {
          '@type': 'Person',
          name: 'P.V. Kumar',
          jobTitle: 'Founder & Proprietor',
        },
        telephone: ['+91-98418-06967', '+91-98412-53976'],
        email: 'airtech.admin@gmail.com',
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '17A, 2nd Street, Muralikrishna Nagar, Valasaravakkam',
          addressLocality: 'Chennai',
          addressRegion: 'Tamil Nadu',
          postalCode: '600087',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 13.0480192,
          longitude: 80.1778093,
        },
        hasMap: GOOGLE_MAPS_URL,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '19:30',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Chennai' },
          { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
        ],
        brand: {
          '@type': 'Brand',
          name: 'Hitachi',
        },
        knowsAbout: [
          'Hitachi Inverter Split Air Conditioners',
          'Hitachi Cassette Air Conditioners',
          'Hitachi Set-Free VRF Central HVAC Systems',
          'Commercial Ductable AC Systems',
          'Commercial Chillers and Air Handling Units',
          'Room Heat Load Sizing',
          'Annual Maintenance Contracts (AMC)',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'AirTech Hitachi Cooling & HVAC Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Residential Hitachi AC Sales & Installation',
                description:
                  'Energy-efficient Hitachi inverter split, multi-split, and concealed residential AC systems with scientific tonnage sizing and neat copper piping in Chennai.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Commercial VRF, Ductable & Cassette HVAC Engineering',
                description:
                  'End-to-end commercial air-conditioning design, Hitachi Set-Free VRF, chillers, AHUs, and multi-floor cassette installations for offices, hospitals, factories, and IT parks.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'AC Servicing, Diagnostics & Annual Maintenance Contracts (AMC)',
                description:
                  'Scheduled preventive maintenance, leak/cooling diagnostics, and 100% genuine Hitachi OEM spare parts across Chennai.',
              },
            },
          ],
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-98418-06967',
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Tamil'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'AirTech | Authorized Hitachi AC Dealer Chennai',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        inLanguage: 'en-IN',
      },
    ],
  };
}

export function getFaqPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
