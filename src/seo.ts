import { useEffect } from 'react';
import { SITE } from './constants';

const origin = `https://${SITE.domain}`;

export const PAGE_METADATA = {
  home: {
    path: '/',
    title: 'DevWorks AI | AI-First Engineering & Systems Integration',
    description:
      'DevWorks AI builds practical AI workflows, automation, and integrations for engineering teams. Boutique AI-first software engineering and systems integration.',
  },
  web: {
    path: '/web',
    title: 'AI Engineering & Web Development for Teams | DevWorks AI',
    description:
      'AI-first software engineering, modern web development, and systems integration for teams seeking practical automation and dependable delivery.',
  },
  pharma: {
    path: '/pharma',
    title: 'Pharmacovigilance AI & Inspection Readiness | DevWorks AI',
    description:
      'Explore human-reviewed AI workflows for pharmacovigilance, drug safety operations, and inspection readiness, grounded in public FDA and ICH sources.',
  },
  notFound: {
    path: '',
    title: 'Page Not Found | DevWorks AI',
    description: 'The page you requested could not be found.',
  },
} as const;

export type PageMetadataKey = keyof typeof PAGE_METADATA;

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

function applyPageMetadata(page: PageMetadataKey) {
  const metadata = PAGE_METADATA[page];
  document.title = metadata.title;
  setMeta('name', 'description', metadata.description);
  setMeta('name', 'robots', page === 'notFound' ? 'noindex,follow' : 'index,follow');
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (page === 'notFound') {
    canonical?.remove();
    document.head
      .querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]')
      .forEach((element) => element.remove());
    return;
  }

  setMeta('property', 'og:type', 'website');
  setMeta('property', 'og:locale', 'en_US');
  setMeta('property', 'og:url', `${origin}${metadata.path}`);
  setMeta('property', 'og:title', metadata.title);
  setMeta('property', 'og:description', metadata.description);
  setMeta('property', 'og:site_name', SITE.name);
  setMeta('property', 'og:image', `${origin}/og-image.png`);
  setMeta('property', 'og:image:width', '1200');
  setMeta('property', 'og:image:height', '630');
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', metadata.title);
  setMeta('name', 'twitter:description', metadata.description);
  setMeta('name', 'twitter:image', `${origin}/og-image.png`);

  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.append(canonical);
  }
  canonical.href = `${origin}${metadata.path}`;
}

export function PageMetadata({ page }: { page: PageMetadataKey }) {
  useEffect(() => applyPageMetadata(page), [page]);
  return null;
}

export function getStructuredData(page: Exclude<PageMetadataKey, 'notFound'>) {
  const root = {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: SITE.name,
    url: `${origin}/`,
    email: SITE.email,
    logo: `${origin}/favicon.svg`,
  };
  const graph: Record<string, unknown>[] = [
    root,
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: SITE.name,
      url: `${origin}/`,
      publisher: { '@id': `${origin}/#organization` },
    },
  ];

  if (page !== 'home') {
    const metadata = PAGE_METADATA[page];
    graph.push(
      {
        '@type': 'Service',
        name: page === 'web' ? 'AI-first software engineering' : 'AI for pharmacovigilance',
        serviceType: page === 'web' ? 'Software engineering and systems integration' : 'Pharmacovigilance AI workflows',
        description: metadata.description,
        url: `${origin}${metadata.path}`,
        provider: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: page === 'web' ? 'Engineering' : 'Pharma',
            item: `${origin}${metadata.path}`,
          },
        ],
      },
    );
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
