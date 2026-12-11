import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import App, { type Page } from '../src/App';
import { business, services } from '../src/content';

const template = await readFile('dist/index.html', 'utf8');
const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const descriptions: Record<Page, { title: string; description: string; path: string }> = {
  home: { title: business.serviceArea ? `Drywall Contractor in ${business.serviceArea} | Acadia Drywall` : 'Acadia Drywall | Drywall, Framing & Interior Finishing', description: `Acadia Drywall provides drywall, framing, taping, ceilings and interior finishing${business.serviceArea ? ` in ${business.serviceArea}` : ''}. Explore our work and request an estimate.`, path: '/' },
  estimate: { title: 'Request an Estimate | Acadia Drywall', description: 'Tell Acadia Drywall about your project. Share a few details to start a conversation about your interior finishing estimate.', path: '/estimate/' },
  privacy: { title: 'Privacy Policy | Acadia Drywall', description: 'How Acadia Drywall uses the information you share when requesting an interior finishing estimate.', path: '/privacy/' },
  'thank-you': { title: 'Thank You for Your Inquiry | Acadia Drywall', description: 'Your project inquiry has been received. Acadia Drywall will review your details and get in touch.', path: '/thank-you/' },
  'not-found': { title: 'Page Not Found | Acadia Drywall', description: 'Find your way back to Acadia Drywall’s services, project portfolio and estimate form.', path: '/404.html' },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'HomeAndConstructionBusiness', '@id': `${business.url}/#business`, name: business.name, url: business.url, telephone: business.telephone, image: `${business.url}/images/social.jpg`, logo: `${business.url}/images/acadialogo.png`, description: descriptions.home.description, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Interior finishing services', itemListElement: services.map(service => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.title, description: service.description } })) }, ...(business.serviceArea ? { areaServed: business.serviceArea } : {}) },
    { '@type': 'WebSite', '@id': `${business.url}/#website`, url: business.url, name: business.name, inLanguage: 'en-CA', publisher: { '@id': `${business.url}/#business` } },
  ],
};

for (const page of ['home', 'estimate', 'privacy', 'thank-you', 'not-found'] as Page[]) {
  const meta = descriptions[page];
  const robots = page === 'estimate' || page === 'thank-you' || page === 'not-found' ? 'noindex, follow' : 'index, follow';
  const seo = `<title>${escape(meta.title)}</title>
    <meta name="description" content="${escape(meta.description)}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${business.url}${meta.path}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Acadia Drywall" />
    <meta property="og:locale" content="en_CA" />
    <meta property="og:title" content="${escape(meta.title)}" />
    <meta property="og:description" content="${escape(meta.description)}" />
    <meta property="og:url" content="${business.url}${meta.path}" />
    <meta property="og:image" content="${business.url}/images/social.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Acadia Drywall — The finish is everything." />
    <meta name="twitter:card" content="summary_large_image" />
    ${page === 'home' ? `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>` : ''}`;
  const html = template.replace('<!--seo-->', seo).replace('<!--app-->', renderToString(<App page={page}/>));
  const output = page === 'home' ? 'dist/index.html' : page === 'not-found' ? 'dist/404.html' : `dist/${meta.path.slice(1)}index.html`;
  if (page === 'estimate' || page === 'privacy' || page === 'thank-you') await mkdir(`dist/${meta.path.slice(1)}`, { recursive: true });
  await writeFile(output, html);
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${business.url}/</loc></url><url><loc>${business.url}/privacy/</loc></url></urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${business.url}/sitemap.xml\n`);
console.log('Prerendered homepage, estimate, privacy, thank-you and 404. Generated SEO metadata, schema, sitemap and robots.txt.');
