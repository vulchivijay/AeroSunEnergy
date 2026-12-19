import type { SeoMetadataOptions } from '@/lib/seoMetadata'

export type ProductSectionKey =
  | 'residential'
  | 'commercial'
  | 'agricultural'
  | 'offGrid'
  | 'battery'
  | 'wind'
  | 'hybrid'

type ProductDefinition = {
  slug: string
  sectionKey: ProductSectionKey
  seo: SeoMetadataOptions
}

export const products = [
  {
    slug: 'residential-rooftop-solar',
    sectionKey: 'residential',
    seo: {
      canonical: '/products/residential-rooftop-solar',
      title: 'Residential Rooftop Solar Systems | AeroSun Energy',
      description:
        'Explore grid-connected, off-grid and hybrid rooftop solar options for homes. System design depends on energy use, roof suitability, budget and applicable regulations.',
      keywords: [
        'residential rooftop solar',
        'home solar system',
        'rooftop solar installation',
        'grid-connected solar',
        'hybrid solar for homes',
        'AeroSun Energy solar products',
      ],
      openGraphTitle: 'Residential Rooftop Solar Systems | AeroSun Energy',
    },
  },
  {
    slug: 'commercial-industrial-solar',
    sectionKey: 'commercial',
    seo: {
      canonical: '/products/commercial-industrial-solar',
      title: 'Commercial & Industrial Solar Solutions | AeroSun Energy',
      description:
        'Explore rooftop solar and hybrid energy options for businesses and industrial facilities, assessed against energy use, site conditions and applicable requirements.',
      keywords: [
        'commercial rooftop solar',
        'industrial solar systems',
        'business solar installation',
        'commercial hybrid solar',
        'industrial renewable energy',
        'AeroSun Energy solar products',
      ],
      openGraphTitle: 'Commercial & Industrial Solar Solutions | AeroSun Energy',
    },
  },
  {
    slug: 'agricultural-solar-solutions',
    sectionKey: 'agricultural',
    seo: {
      canonical: '/products/agricultural-solar-solutions',
      title: 'Agricultural Solar & Water Pumping Solutions | AeroSun Energy',
      description:
        'Explore solar energy options for irrigation, agricultural water pumping and rural applications, with system selection based on pump, water and site requirements.',
      keywords: [
        'agricultural solar systems',
        'solar water pumping',
        'solar irrigation solutions',
        'farm solar energy',
        'rural solar power',
        'AeroSun Energy solar products',
      ],
      openGraphTitle: 'Agricultural Solar Solutions | AeroSun Energy',
    },
  },
  {
    slug: 'off-grid-solar-systems',
    sectionKey: 'offGrid',
    seo: {
      canonical: '/products/off-grid-solar-systems',
      title: 'Off-Grid Solar Power Systems | AeroSun Energy',
      description:
        'Learn about off-grid solar systems combining PV modules, compatible power conversion and battery storage for remote sites and applications requiring independent power.',
      keywords: [
        'off-grid solar systems',
        'standalone solar power',
        'solar battery backup',
        'remote solar power',
        'off-grid energy storage',
        'AeroSun Energy solar products',
      ],
      openGraphTitle: 'Off-Grid Solar Power Systems | AeroSun Energy',
    },
  },
  {
    slug: 'solar-battery-storage',
    sectionKey: 'battery',
    seo: {
      canonical: '/products/solar-battery-storage',
      title: 'Solar Battery Storage Solutions | AeroSun Energy',
      description:
        'Explore battery storage for suitable solar, hybrid and off-grid systems. Battery selection depends on load profile, backup needs, capacity and inverter compatibility.',
      keywords: [
        'solar battery storage',
        'solar backup batteries',
        'battery energy storage',
        'off-grid battery system',
        'hybrid solar battery',
        'AeroSun Energy energy storage',
      ],
      openGraphTitle: 'Solar Battery Storage Solutions | AeroSun Energy',
    },
  },
  {
    slug: 'small-wind-generators',
    sectionKey: 'wind',
    seo: {
      canonical: '/products/small-wind-generators',
      title: 'Small Wind Generators & Turbines | AeroSun Energy',
      description:
        'Learn about AeroSun Energy’s small wind-generator development programme, including the AS-WG-3000 concept. Performance and operating characteristics remain subject to engineering validation and physical testing.',
      keywords: [
        'small wind generators',
        'small wind turbines',
        'vertical-axis wind turbine',
        'AS-WG-3000',
        'distributed wind energy',
        'AeroSun Energy wind development',
      ],
      openGraphTitle: 'Small Wind Generator Development | AeroSun Energy',
    },
  },
  {
    slug: 'solar-wind-hybrid-systems',
    sectionKey: 'hybrid',
    seo: {
      canonical: '/products/solar-wind-hybrid-systems',
      title: 'Solar-Wind Hybrid Energy Systems | AeroSun Energy',
      description:
        'Explore integrated solar, wind and optional battery storage architectures for suitable sites. Generation and backup depend on resource conditions, system sizing and load management.',
      keywords: [
        'solar wind hybrid systems',
        'hybrid renewable energy',
        'solar wind battery system',
        'hybrid power for farms',
        'off-grid hybrid energy',
        'AeroSun Energy hybrid products',
      ],
      openGraphTitle: 'Solar-Wind Hybrid Energy Systems | AeroSun Energy',
    },
  },
] satisfies readonly ProductDefinition[]
