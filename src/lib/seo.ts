export type PageSEO = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export const site = {
  name: 'E.E.I. Família Cata-vento',
// export 'site' removido: não utilizado
};

export function buildHead(seo: PageSEO) {
  const baseUrl = 'https://www.familiacatavento.com.br';
  const url = baseUrl.replace(/\/$/, '') + (seo.path || '/');
  return {
    title: seo.title,
    description: seo.description,
    url,
    image: seo.image || '/logo_full.png',
  };
}

