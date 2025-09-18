export type PageSEO = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  type?: 'website' | 'article' | 'profile';
};

export const site = {
  name: 'E.E.I. Família Cata-vento',
  description: 'Escola de Educação Infantil em Campinas - Ambiente acolhedor e pedagógico inovador para o desenvolvimento integral de crianças',
  url: 'https://www.familiacatavento.com.br',
  logo: '/logo_full.png',
  locale: 'pt_BR',
  telephone: '+551933057146',
  whatsapp: '+5519983290921',
  email: 'contato@familiacatavento.com.br',
  address: {
    streetAddress: 'R. Anhanga, 314 - Parque Dom Pedro II',
    addressLocality: 'Campinas',
    addressRegion: 'SP',
    postalCode: '13056-448',
    addressCountry: 'BR'
  },
  social: {
    whatsapp: 'https://wa.me/5519983290921',
    instagram: 'https://www.instagram.com/e.e.i_familiacatavento'
  },
  keywords: [
    'escola educação infantil',
    'berçário campinas',
    'maternal campinas',
    'infantil campinas',
    'creche campinas',
    'parque dom pedro ii',
    'educação infantil'
  ]
};

export function buildHead(seo: PageSEO) {
  const url = site.url.replace(/\/$/, '') + (seo.path || '/');
  const title = seo.title.includes(site.name) ? seo.title : `${seo.title} | ${site.name}`;

  return {
    title,
    description: seo.description,
    url,
    image: seo.image || site.logo,
    type: seo.type || 'website',
    locale: site.locale,
    siteName: site.name,
    keywords: seo.keywords?.join(', ') || site.keywords.join(', '),
    // Structured data for local business
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'School',
      name: site.name,
      description: site.description,
      url: site.url,
      logo: `${site.url}${site.logo}`,
      image: `${site.url}${seo.image || site.logo}`,
      telephone: [site.telephone, site.whatsapp],
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        ...site.address
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -22.9700084,
        longitude: -47.1439844
      },
      priceRange: '$$',
      openingHours: 'Mo-Fr 07:00-18:00',
      sameAs: [site.social.whatsapp, site.social.instagram]
    }
  };
}

// Default SEO for homepage
export const defaultSEO: PageSEO = {
  title: site.name,
  description: site.description,
  keywords: site.keywords,
  type: 'website'
};

