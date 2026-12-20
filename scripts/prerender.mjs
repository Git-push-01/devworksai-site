import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { PassThrough } from 'node:stream';
import { createElement } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { createServer } from 'vite';

const dist = resolve('dist');
const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

const escapeHtml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escapeXml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function renderMarkup(App, location) {
  return new Promise((resolveMarkup, rejectMarkup) => {
    const output = new PassThrough();
    const chunks = [];
    let renderError;
    let settled = false;
    const timeout = setTimeout(() => {
      abort();
      rejectMarkup(new Error(`Prerender timed out for ${location}`));
    }, 15_000);

    output.on('data', (chunk) => chunks.push(chunk));
    output.on('error', (error) => {
      clearTimeout(timeout);
      rejectMarkup(error);
    });
    output.on('end', () => {
      clearTimeout(timeout);
      if (renderError) rejectMarkup(renderError);
      else resolveMarkup(Buffer.concat(chunks).toString('utf8'));
    });

    const { pipe, abort } = renderToPipeableStream(
      createElement(StaticRouter, { location }, createElement(App)),
      {
        onAllReady() {
          pipe(output);
        },
        onShellError(error) {
          clearTimeout(timeout);
          if (!settled) {
            settled = true;
            rejectMarkup(error);
          }
        },
        onError(error) {
          renderError = error;
        },
      },
    );

    output.once('end', () => {
      settled = true;
    });
  });
}

function headMarkup(metadata, page, structuredData) {
  const meta = (key, content, attribute = 'name') =>
    `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`;
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    meta('description', metadata.description),
    meta('robots', page === 'notFound' ? 'noindex,follow' : 'index,follow'),
  ];

  if (page !== 'notFound') {
    const canonical = `https://devworksai.io${metadata.path}`;
    tags.push(
      `<link rel="canonical" href="${canonical}" />`,
      meta('og:type', 'website', 'property'),
      meta('og:locale', 'en_US', 'property'),
      meta('og:url', canonical, 'property'),
      meta('og:title', metadata.title, 'property'),
      meta('og:description', metadata.description, 'property'),
      meta('og:site_name', 'DevWorks AI', 'property'),
      meta('og:image', 'https://devworksai.io/og-image.png', 'property'),
      meta('og:image:width', '1200', 'property'),
      meta('og:image:height', '630', 'property'),
      meta('twitter:card', 'summary_large_image'),
      meta('twitter:title', metadata.title),
      meta('twitter:description', metadata.description),
      meta('twitter:image', 'https://devworksai.io/og-image.png'),
    );
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`,
    );
  }

  return tags.join('\n    ');
}

try {
  const [{ default: App }, { PAGE_METADATA, getStructuredData }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/seo.ts'),
  ]);
  const template = await readFile(resolve(dist, 'index.html'), 'utf8');
  if (!template.includes('<!-- route-metadata -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('Production HTML template is missing prerender insertion markers.');
  }

  const routes = [
    { location: '/', page: 'home', file: resolve(dist, 'index.html') },
    { location: '/web', page: 'web', file: resolve(dist, 'web/index.html') },
    { location: '/pharma', page: 'pharma', file: resolve(dist, 'pharma/index.html') },
    { location: '/not-found', page: 'notFound', file: resolve(dist, '404.html') },
  ];

  for (const route of routes) {
    const markup = await renderMarkup(App, route.location);
    const metadata = PAGE_METADATA[route.page];
    const data =
      route.page === 'notFound'
        ? null
        : getStructuredData(route.page);
    const html = template
      .replace('<!-- route-metadata -->', headMarkup(metadata, route.page, data))
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    await mkdir(dirname(route.file), { recursive: true });
    await writeFile(route.file, html);
  }

  for (const route of routes) {
    const html = await readFile(route.file, 'utf8');
    const metadata = PAGE_METADATA[route.page];
    const headingCount = html.match(/<h1\b/g)?.length ?? 0;
    if (!html.includes(`<title>${escapeHtml(metadata.title)}</title>`) || headingCount !== 1) {
      throw new Error(`Prerendered ${route.location} is missing its title or unique H1.`);
    }
    if (
      route.page !== 'notFound' &&
      (metadata.title.length < 50 ||
        metadata.title.length > 60 ||
        metadata.description.length < 140 ||
        metadata.description.length > 160)
    ) {
      throw new Error(`Prerendered ${route.location} has title or description outside the SEO targets.`);
    }
    if (!html.includes('<div id="root"><')) {
      throw new Error(`Prerendered ${route.location} contains an empty application root.`);
    }
    const canonicals = html.match(/<link rel="canonical"/g) ?? [];
    if (route.page === 'notFound') {
      if (!html.includes('content="noindex,follow"') || canonicals.length !== 0) {
        throw new Error('The not-found page must be noindex and must not have a canonical URL.');
      }
    } else {
      if (canonicals.length !== 1 || !html.includes(`href="https://devworksai.io${metadata.path}"`)) {
        throw new Error(`Prerendered ${route.location} must have one self-referencing canonical URL.`);
      }
      const structuredData = [
        ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
      ];
      if (structuredData.length !== 1) {
        throw new Error(`Prerendered ${route.location} must have one JSON-LD script.`);
      }
      JSON.parse(structuredData[0][1]);
    }
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...Object.values(PAGE_METADATA)
      .filter((metadata) => metadata.path)
      .map((metadata) => `  <url><loc>${escapeXml(`https://devworksai.io${metadata.path}`)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(resolve(dist, 'sitemap.xml'), sitemap);
  const generatedSitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
  for (const metadata of Object.values(PAGE_METADATA).filter((entry) => entry.path)) {
    if (!generatedSitemap.includes(`https://devworksai.io${metadata.path}`)) {
      throw new Error(`The sitemap is missing ${metadata.path}.`);
    }
  }
  console.log('Prerendered /, /web, /pharma, and 404.html; generated sitemap.xml.');
} finally {
  await vite.close();
}
