import {
  BLOG_ARTICLES,
  BLOG_INDEX_SEO,
  type BlogArticle,
  type BlogContentBlock,
  type BlogInlineSegment,
  extractBlogSlugFromPath,
  getBlogArticleBySlug,
  isBlogPath,
} from '../data/blogArticles';

export const SITE_ORIGIN = 'https://mehrdadmahmoudkhanli.ir';
export const SITE_NAME = 'مهرداد محمودخانلی | فناوری، هوش مصنوعی و اتوماسیون';
export const PERSON_NAME = 'مهرداد محمودخانلی';

export const HOME_SEO = {
  title: 'مهرداد محمودخانلی | مدیر فناوری، توسعه‌دهنده وب و هوش مصنوعی',
  description:
    'وب‌سایت رسمی و رزومه مهرداد محمودخانلی: مدیر فناوری، توسعه‌دهنده وب و ربات‌های هوشمند تلگرام، متخصص اتوماسیون کسب‌وکار با n8n و تحلیل بازارهای مالی.',
  keywords: [
    'مهرداد محمودخانلی',
    'مدیر فناوری',
    'توسعه‌دهنده وب',
    'ساخت ربات تلگرام',
    'اتوماسیون کسب‌وکار با n8n',
    'طراحی سایت با هوش مصنوعی',
    'طراحی ربات هوشمند',
  ],
};

export interface RouteSeoMetadata {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

function buildPersonEntity() {
  return {
    '@type': 'Person',
    '@id': `${SITE_ORIGIN}/#person`,
    name: PERSON_NAME,
    alternateName: 'Mehrdad Mahmoodkhanli',
    url: `${SITE_ORIGIN}/`,
    jobTitle: 'مدیر فناوری، توسعه‌دهنده وب و متخصص اتوماسیون و هوش مصنوعی',
    telephone: '+989147960679',
    email: 'mailto:mehrdadmahmoodkhanli@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'ارومیه',
      addressCountry: 'IR',
    },
    knowsAbout: [
      'طراحی و توسعه وب',
      'هوش مصنوعی',
      'ربات تلگرام',
      'اتوماسیون با n8n',
      'Three.js و وب‌سایت سه‌بعدی',
      'تحلیل تکنیکال بازارهای مالی',
    ],
    sameAs: [
      'https://botformweb.pages.dev/',
      'https://aurumai-73x.pages.dev/',
      'https://quotepro.ir/',
      'https://nerkhnama.ai.studio/',
      'https://meditime.nova-73c9a2.workers.dev/',
      'https://urmia-ai.pages.dev',
      'https://digivcard.mahmudkhanlimehrdad.workers.dev',
      'https://windowsweb.ir',
      'https://t.me/CustomerrServiceBot',
    ],
  };
}

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPersonEntity(),
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: SITE_NAME,
        inLanguage: 'fa-IR',
        publisher: { '@id': `${SITE_ORIGIN}/#person` },
      },
      {
        '@type': 'Blog',
        '@id': `${SITE_ORIGIN}/blog#blog`,
        url: `${SITE_ORIGIN}/blog`,
        name: 'وبلاگ تخصصی مهرداد محمودخانلی',
        inLanguage: 'fa-IR',
        author: { '@id': `${SITE_ORIGIN}/#person` },
      },
    ],
  };
}

export function buildBlogIndexJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPersonEntity(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'صفحه اصلی',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'وبلاگ',
            item: `${SITE_ORIGIN}/blog`,
          },
        ],
      },
      {
        '@type': 'Blog',
        name: BLOG_INDEX_SEO.title,
        description: BLOG_INDEX_SEO.description,
        url: `${SITE_ORIGIN}/blog`,
        inLanguage: 'fa-IR',
        author: { '@id': `${SITE_ORIGIN}/#person` },
        blogPost: BLOG_ARTICLES.map((article) => ({
          '@type': 'BlogPosting',
          headline: article.h1,
          url: `${SITE_ORIGIN}/blog/${article.slug}`,
          datePublished: article.publishedIso,
          dateModified: article.updatedIso,
        })),
      },
    ],
  };
}

export function buildArticleJsonLd(article: BlogArticle): Record<string, unknown> {
  const articleUrl = `${SITE_ORIGIN}/blog/${article.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPersonEntity(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'صفحه اصلی',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'وبلاگ',
            item: `${SITE_ORIGIN}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.h1,
            item: articleUrl,
          },
        ],
      },
      {
        '@type': 'BlogPosting',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
        headline: article.h1,
        name: article.seoTitle,
        description: article.metaDescription,
        keywords: [article.primaryKeyword, ...article.secondaryKeywords].join('، '),
        inLanguage: 'fa-IR',
        datePublished: article.publishedIso,
        dateModified: article.updatedIso,
        author: { '@id': `${SITE_ORIGIN}/#person` },
        publisher: { '@id': `${SITE_ORIGIN}/#person` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function resolveRouteSeo(pathname: string): RouteSeoMetadata {
  const slug = extractBlogSlugFromPath(pathname);
  if (slug) {
    const article = getBlogArticleBySlug(slug);
    if (article) {
      return {
        title: article.seoTitle,
        description: article.metaDescription,
        keywords: [article.primaryKeyword, ...article.secondaryKeywords].join('، '),
        canonicalUrl: `${SITE_ORIGIN}/blog/${article.slug}`,
        ogType: 'article',
        jsonLd: buildArticleJsonLd(article),
      };
    }
  }

  if (isBlogPath(pathname)) {
    return {
      title: BLOG_INDEX_SEO.title,
      description: BLOG_INDEX_SEO.description,
      keywords: BLOG_INDEX_SEO.keywords.join('، '),
      canonicalUrl: `${SITE_ORIGIN}/blog`,
      ogType: 'website',
      jsonLd: buildBlogIndexJsonLd(),
    };
  }

  return {
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    keywords: HOME_SEO.keywords.join('، '),
    canonicalUrl: `${SITE_ORIGIN}/`,
    ogType: 'website',
    jsonLd: buildHomeJsonLd(),
  };
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function syncDocumentSeo(pathname: string): void {
  if (typeof document === 'undefined') {
    return;
  }

  const seo = resolveRouteSeo(pathname);
  document.title = seo.title;

  upsertMetaTag('name', 'description', seo.description);
  upsertMetaTag('name', 'keywords', seo.keywords);
  upsertMetaTag('property', 'og:type', seo.ogType);
  upsertMetaTag('property', 'og:title', seo.title);
  upsertMetaTag('property', 'og:description', seo.description);
  upsertMetaTag('property', 'og:url', seo.canonicalUrl);
  upsertMetaTag('name', 'twitter:title', seo.title);
  upsertMetaTag('name', 'twitter:description', seo.description);
  upsertCanonical(seo.canonicalUrl);

  let script = document.getElementById('dynamic-seo-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'dynamic-seo-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(seo.jsonLd);
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSegmentsHtml(segments: BlogInlineSegment[]): string {
  return segments
    .map((seg) => {
      if (seg.type === 'text') return escapeHtml(seg.value);
      if (seg.type === 'bold') return `<strong>${escapeHtml(seg.value)}</strong>`;
      return `<a href="${escapeHtml(seg.href)}">${escapeHtml(seg.label)}</a>`;
    })
    .join('');
}

function renderBlockHtml(block: BlogContentBlock): string {
  switch (block.type) {
    case 'h2':
      return `<h2>${escapeHtml(block.text)}</h2>`;
    case 'h3':
      return `<h3>${escapeHtml(block.text)}</h3>`;
    case 'p':
      return `<p>${renderSegmentsHtml(block.segments)}</p>`;
    case 'ul':
      return `<ul>${block.items.map((item) => `<li>${renderSegmentsHtml(item)}</li>`).join('')}</ul>`;
    case 'ol':
      return `<ol>${block.items.map((item) => `<li>${renderSegmentsHtml(item)}</li>`).join('')}</ol>`;
    case 'table':
      return `<table><thead><tr>${block.headers
        .map((h) => `<th>${escapeHtml(h)}</th>`)
        .join('')}</tr></thead><tbody>${block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody></table>`;
  }
}

export function renderStaticBlogIndexHtml(): string {
  const linksHtml = BLOG_ARTICLES.map(
    (article) =>
      `<li><a href="/blog/${escapeHtml(article.slug)}"><h2>${escapeHtml(article.h1)}</h2></a><p>${escapeHtml(article.metaDescription)}</p></li>`
  ).join('');

  return `<main dir="rtl" lang="fa"><header><a href="/">بازگشت به صفحه اصلی مهرداد محمودخانلی</a><h1>وبلاگ مهرداد محمودخانلی؛ مقالات سئو، طراحی وب، ربات هوشمند و اتوماسیون n8n</h1><p>${escapeHtml(BLOG_INDEX_SEO.description)}</p></header><section><ul>${linksHtml}</ul></section></main>`;
}

export function renderStaticArticleHtml(article: BlogArticle): string {
  const blocksHtml = article.blocks.map(renderBlockHtml).join('\n');
  const faqsHtml = article.faqs
    .map(
      (faq) =>
        `<div><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></div>`
    )
    .join('\n');

  return `<main dir="rtl" lang="fa"><nav aria-label="breadcrumb"><a href="/">صفحه اصلی</a> / <a href="/blog">وبلاگ</a> / <span>${escapeHtml(article.h1)}</span></nav><article><h1>${escapeHtml(article.h1)}</h1><p>منتشر شده: ${escapeHtml(article.publishedJalali)} | به‌روزرسانی: ${escapeHtml(article.updatedJalali)} | نویسنده: ${PERSON_NAME}</p>${blocksHtml}<section><p><a href="${SITE_ORIGIN}/">${escapeHtml(article.ctaText)}</a></p></section><section><h2>پرسش‌های متداول</h2>${faqsHtml}</section></article></main>`;
}
