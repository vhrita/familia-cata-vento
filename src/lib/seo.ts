export type PageSEO = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export const site = {
  name: 'E.E.I. Família Cata-vento',
  url: 'https://example.com',
  description:
    'Berçário e Educação Infantil em Campinas com acolhimento, segurança e proposta pedagógica atual.',
};

export function buildHead(seo: PageSEO) {
  const url = site.url.replace(/\/$/, '') + (seo.path || '/');
  return {
    title: seo.title,
    description: seo.description,
    url,
    image: seo.image || '/logo_full.png',
  };
}

