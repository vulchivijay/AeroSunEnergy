import type { Translations } from '@/lib/LocaleContext'

const REPORT_URL = 'https://aerosunenergy.in/energy-savings-report'
const WEBSITE_ID = 'https://aerosunenergy.in/#website'
const ORGANIZATION_ID = 'https://aerosunenergy.in/#organization'

export function EnergySavingsReportStructuredData({ t }: { t: Translations }) {
  const content = t.energySavingsReport
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${REPORT_URL}#webpage`,
        url: REPORT_URL,
        name: content.metaTitle,
        description: content.metaDescription,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
        breadcrumb: { '@id': `${REPORT_URL}#breadcrumb` },
        mainEntity: { '@id': `${REPORT_URL}#service` },
      },
      {
        '@type': 'Service',
        '@id': `${REPORT_URL}#service`,
        name: content.breadcrumbCurrent,
        serviceType: content.serviceType,
        description: content.metaDescription,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        offers: {
          '@type': 'Offer',
          name: content.limitedOfferHeading,
          price: '0',
          priceCurrency: 'INR',
          url: REPORT_URL,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${REPORT_URL}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: content.breadcrumbHome,
            item: 'https://aerosunenergy.in/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: content.breadcrumbCurrent,
            item: REPORT_URL,
          },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
