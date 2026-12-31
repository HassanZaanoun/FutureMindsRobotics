import fs from 'node:fs';
import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';
import { canonicalUrl, ogImageUrl, pages, type PageSeo } from './src/data/seo';

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    'PORT environment variable is required but was not provided.',
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH || '/';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const sponsorsCrawlableBody = `<div id="root">
      <main>
        <h1>Sponsors by competition</h1>
        <p>Our sponsors support the teams.</p>
        <p>Bioenno Power sponsors our NASA Moon Base Challenge team. <a href="https://www.bioennopower.com">Bioenno Power</a></p>
      </main>
    </div>`;

function applyPageSeo(html: string, page: PageSeo) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = canonicalUrl(page.path);
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${ogImageUrl}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${ogImageUrl}" />`);
}

function applyCrawlableBody(html: string, page: PageSeo) {
  if (page.path !== '/sponsors') return html;
  return html.replace('<div id="root"></div>', sponsorsCrawlableBody);
}

function githubPagesStaticRoutes() {
  return {
    name: 'github-pages-static-routes',
    apply: 'build' as const,
    closeBundle() {
      const outDir = path.resolve(import.meta.dirname, 'dist/public');
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const builtHtml = fs.readFileSync(indexPath, 'utf8');
      const home = pages.find((page) => page.path === '/');
      if (!home) return;
      const homeHtml = applyPageSeo(builtHtml, home);
      fs.writeFileSync(indexPath, homeHtml);
      // GitHub Pages serves 404.html for unknown paths and keeps the URL,
      // so a refresh on a client-side route still loads the app.
      fs.writeFileSync(path.join(outDir, '404.html'), homeHtml);
      for (const page of pages) {
        if (page.path === '/') continue;
        const routeDir = path.join(outDir, page.path.replace(/^\//, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        const routeHtml = applyCrawlableBody(applyPageSeo(builtHtml, page), page);
        fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml);
        // GitHub Pages serves /privacy from privacy.html with HTTP 200.
        // A folder index alone often 301s /privacy to /privacy/.
        fs.writeFileSync(path.join(outDir, `${page.path.replace(/^\//, '')}.html`), routeHtml);
      }
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    githubPagesStaticRoutes(),
    tailwindcss(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
