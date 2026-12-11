import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { build as viteBuild, defineConfig, type Plugin } from 'vite';

function prerenderRoutesPlugin(): Plugin {
  let isBuild = false;
  let isSsrBuild = false;
  let outDir = 'dist';

  return {
    name: 'arventa-ssg-prerender',
    apply: 'build',
    configResolved(config) {
      isBuild = config.command === 'build';
      isSsrBuild = Boolean(config.build?.ssr);
      outDir = config.build?.outDir || 'dist';
    },
    async closeBundle() {
      if (!isBuild || isSsrBuild) return;

      const rootDir = __dirname;
      const distDir = path.resolve(rootDir, outDir);
      const ssrOutDir = path.resolve(rootDir, '.ssr-tmp');
      const sitemapPath = path.resolve(rootDir, 'public/sitemap.xml');

      try {
        console.log('\n🚀 Running Build-Time SSR Pre-Rendering for all SEO routes...');

        // 1. Build SSR bundle silently
        await viteBuild({
          configFile: false,
          root: rootDir,
          logLevel: 'silent',
          plugins: [react(), tailwindcss()],
          resolve: {
            alias: {
              '@': path.resolve(rootDir, '.'),
            },
          },
          build: {
            ssr: path.resolve(rootDir, 'src/entry-server.tsx'),
            outDir: ssrOutDir,
            emptyOutDir: true,
            rollupOptions: {
              output: {
                format: 'esm',
              },
            },
          },
        });

        const ssrEntryFile = path.join(ssrOutDir, 'entry-server.js');
        const { renderRoute } = await import(pathToFileURL(ssrEntryFile).href);

        // 2. Collect all routes from sitemap.xml + noindex legal pages
        const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
        const locMatches = [...sitemapXml.matchAll(/<loc>https:\/\/arventaventures\.online([^<]*)<\/loc>/g)];
        const routesSet = new Set<string>(['/', '/privacy', '/terms']);
        for (const m of locMatches) {
          routesSet.add(m[1] || '/');
        }
        const routes = Array.from(routesSet);

        // 3. Prepare base HTML template (strip static data-rh="true" tags so Helmet output replaces them cleanly)
        const baseHtmlPath = path.join(distDir, 'index.html');
        const rawTemplate = fs.readFileSync(baseHtmlPath, 'utf-8');
        const cleanTemplate = rawTemplate
          .replace(/<title[^>]*data-rh="true"[^>]*>[\s\S]*?<\/title>\s*/gi, '')
          .replace(/<(?:meta|link)[^>]*data-rh="true"[^>]*\/?>\s*/gi, '');

        let renderedCount = 0;
        for (const route of routes) {
          const { html, headTags } = await renderRoute(route);

          let pageHtml = cleanTemplate
            .replace('</head>', `    ${headTags}\n  </head>`)
            .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

          const normalized = route === '/' ? '' : route.replace(/^\/+/, '');
          const targetFile = normalized
            ? path.join(distDir, normalized, 'index.html')
            : path.join(distDir, 'index.html');

          fs.mkdirSync(path.dirname(targetFile), { recursive: true });
          fs.writeFileSync(targetFile, pageHtml, 'utf-8');
          renderedCount++;
        }

        console.log(`✅ Pre-rendered ${renderedCount} static HTML pages into ${outDir}/ (with unique <head>, Schema & content)!`);
      } finally {
        if (fs.existsSync(ssrOutDir)) {
          fs.rmSync(ssrOutDir, { recursive: true, force: true });
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), prerenderRoutesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
