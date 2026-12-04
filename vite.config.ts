import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { BLOG_ARTICLES } from './src/data/blogArticles';
import {
  renderStaticArticleHtml,
  renderStaticBlogIndexHtml,
  resolveRouteSeo,
} from './src/lib/seo';

function escapeAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildPrerenderedPage(
  templateHtml: string,
  routePath: string,
  bodyContentHtml: string
): string {
  const seo = resolveRouteSeo(routePath);
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(seo.title)}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeAttr(seo.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<script\s+id="dynamic-seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="dynamic-seo-jsonld" type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`
  );
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${bodyContentHtml}</div>`
  );

  return html;
}

function seoPrerenderBlogPlugin(): Plugin {
  return {
    name: 'seo-prerender-blog',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const templateHtml = fs.readFileSync(indexPath, 'utf-8');

      // 1. Pre-render /blog/index.html
      const blogDir = path.join(distDir, 'blog');
      fs.mkdirSync(blogDir, { recursive: true });
      fs.writeFileSync(
        path.join(blogDir, 'index.html'),
        buildPrerenderedPage(templateHtml, '/blog', renderStaticBlogIndexHtml()),
        'utf-8'
      );

      // 2. Pre-render /blog/<slug>/index.html for every SEO article
      for (const article of BLOG_ARTICLES) {
        const articleDir = path.join(blogDir, article.slug);
        fs.mkdirSync(articleDir, { recursive: true });
        fs.writeFileSync(
          path.join(articleDir, 'index.html'),
          buildPrerenderedPage(
            templateHtml,
            `/blog/${article.slug}`,
            renderStaticArticleHtml(article)
          ),
          'utf-8'
        );
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoPrerenderBlogPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true as const,
    },
  };
});
