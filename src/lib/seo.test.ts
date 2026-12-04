import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLOG_ARTICLES,
  extractBlogSlugFromPath,
  getBlogArticleBySlug,
} from '../data/blogArticles';
import {
  SITE_ORIGIN,
  renderStaticArticleHtml,
  renderStaticBlogIndexHtml,
  resolveRouteSeo,
} from './seo';

test('all 7 blog articles have unique slugs and valid internal cross-links', () => {
  assert.equal(BLOG_ARTICLES.length, 7);
  const slugs = new Set(BLOG_ARTICLES.map((a) => a.slug));
  assert.equal(slugs.size, 7);

  for (const article of BLOG_ARTICLES) {
    assert.ok(article.seoTitle.length >= 25);
    assert.ok(article.metaDescription.length >= 60);
    assert.ok(article.faqs.length >= 2);
    for (const block of article.blocks) {
      if (block.type === 'p') {
        for (const seg of block.segments) {
          if (seg.type === 'link' && seg.href.startsWith('/blog/')) {
            const targetSlug = seg.href.replace('/blog/', '');
            assert.ok(
              slugs.has(targetSlug),
              `Broken internal blog link "${seg.href}" in article "${article.slug}"`
            );
          }
        }
      }
    }
  }
});

test('extractBlogSlugFromPath and resolveRouteSeo return article metadata and FAQPage JSON-LD', () => {
  assert.equal(extractBlogSlugFromPath('/blog/mehrdad-mahmoudkhanli'), 'mehrdad-mahmoudkhanli');
  assert.equal(extractBlogSlugFromPath('/blog/ai-website-design/'), 'ai-website-design');
  assert.equal(extractBlogSlugFromPath('/blog'), null);

  const seo = resolveRouteSeo('/blog/telegram-bot-development');
  assert.equal(seo.canonicalUrl, `${SITE_ORIGIN}/blog/telegram-bot-development`);
  assert.equal(seo.ogType, 'article');
  assert.match(seo.title, /ربات تلگرام/);

  const graph = (seo.jsonLd['@graph'] as Array<Record<string, unknown>>) || [];
  assert.ok(graph.some((node) => node['@type'] === 'BlogPosting'));
  assert.ok(graph.some((node) => node['@type'] === 'FAQPage'));
  assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'));
});

test('resolveRouteSeo handles blog index and homepage cleanly', () => {
  const blogIndexSeo = resolveRouteSeo('/blog');
  assert.equal(blogIndexSeo.canonicalUrl, `${SITE_ORIGIN}/blog`);
  assert.equal(blogIndexSeo.ogType, 'website');

  const homeSeo = resolveRouteSeo('/');
  assert.equal(homeSeo.canonicalUrl, `${SITE_ORIGIN}/`);
  assert.match(homeSeo.title, /مهرداد محمودخانلی/);
});

test('static HTML prerender outputs semantic h1, headings, table, and canonical links', () => {
  const article7 = getBlogArticleBySlug('website-and-app-design');
  assert.ok(article7);
  const html = renderStaticArticleHtml(article7);
  assert.match(html, /<h1>طراحی سایت و اپلیکیشن/);
  assert.match(html, /<table><thead>/);
  assert.match(html, /پرسش‌های متداول/);

  const indexHtml = renderStaticBlogIndexHtml();
  assert.match(indexHtml, /\/blog\/mehrdad-mahmoudkhanli/);
  assert.match(indexHtml, /\/blog\/website-and-app-design/);
});
