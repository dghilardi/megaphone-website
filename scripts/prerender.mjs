import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const site = 'https://dghilardi.github.io/megaphone-website/';
function metadata({ title, description, path }) {
  const url = new URL(path, site).href;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Megaphone" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${new URL('social.png', site).href}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Megaphone, a self-hosted HTTP broker for backend events" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ');
}

const serverDirectory = await mkdtemp(resolve('.megaphone-ssr-'));
try {
  await build({
    build: { ssr: 'src/entry-server.tsx', outDir: serverDirectory, copyPublicDir: false },
  });
  const { render, routes } = await import(pathToFileURL(resolve(serverDirectory, 'entry-server.js')).href);
  const template = await readFile('dist/index.html', 'utf8');
  const metadataMarker = /<!-- page-metadata:start -->[\s\S]*?<!-- page-metadata:end -->/;
  const rootMarker = '<div id="root"></div>';
  if (!metadataMarker.test(template) || !template.includes(rootMarker)) {
    throw new Error('Prerender requires a fresh Vite build with metadata and root placeholders.');
  }
  for (const page of routes) {
    const html = template
      .replace(metadataMarker, () => metadata(page))
      .replace(rootMarker, () => `<div id="root">${render(page.path)}</div>`);
    const directory = resolve('dist', page.path);
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, 'index.html'), html);
  }

  const urls = routes.map(({ path }) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
} finally {
  await rm(serverDirectory, { recursive: true, force: true });
}
