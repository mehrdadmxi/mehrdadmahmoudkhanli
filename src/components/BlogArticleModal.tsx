import React, { useEffect, useRef } from 'react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type BlogContentBlock,
  type BlogInlineSegment,
  getBlogArticleBySlug,
} from '../data/blogArticles';
import { BlogIllustration } from './BlogIllustration';

interface BlogArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onNavigateArticle: (article: BlogArticle) => void;
  onRequestConsultation: (topic: string) => void;
}

export const BlogArticleModal: React.FC<BlogArticleModalProps> = ({
  article,
  onClose,
  onNavigateArticle,
  onRequestConsultation,
}) => {
  const articleScrollRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!article) return;
    articleScrollRef.current?.scrollTo({ top: 0 });
  }, [article?.slug]);

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const currentIndex = BLOG_ARTICLES.findIndex((item) => item.slug === article.slug);
  const prevArticle = currentIndex > 0 ? BLOG_ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < BLOG_ARTICLES.length - 1
      ? BLOG_ARTICLES[currentIndex + 1]
      : null;

  const renderInlineSegments = (segments: BlogInlineSegment[], keyPrefix: string) =>
    segments.map((seg, idx) => {
      const key = `${keyPrefix}-${idx}`;
      if (seg.type === 'text') {
        return <React.Fragment key={key}>{seg.value}</React.Fragment>;
      }
      if (seg.type === 'bold') {
        return (
          <strong key={key} className="text-white font-semibold">
            {seg.value}
          </strong>
        );
      }

      const targetSlug = seg.href.startsWith('/blog/')
        ? seg.href.replace('/blog/', '')
        : null;
      const targetArticle = targetSlug ? getBlogArticleBySlug(targetSlug) : undefined;

      if (targetArticle) {
        return (
          <a
            key={key}
            href={seg.href}
            onClick={(e) => {
              e.preventDefault();
              onNavigateArticle(targetArticle);
            }}
            className="text-[#c4adff] hover:text-white underline underline-offset-4 decoration-[#aa88ff]/60 hover:decoration-white font-medium transition-colors"
          >
            {seg.label}
          </a>
        );
      }

      return (
        <a
          key={key}
          href={seg.href}
          className="text-[#c4adff] hover:text-white underline underline-offset-4"
        >
          {seg.label}
        </a>
      );
    });

  const renderBlock = (block: BlogContentBlock, idx: number) => {
    switch (block.type) {
      case 'h2':
        return (
          <h2
            key={idx}
            className="text-[17px] sm:text-[19px] font-bold text-white mt-8 mb-3 pt-4 border-t border-[#20202a]"
          >
            {block.text}
          </h2>
        );
      case 'h3':
        return (
          <h3
            key={idx}
            className="text-[15px] sm:text-[16px] font-semibold text-[#d8c8ff] mt-5 mb-2"
          >
            {block.text}
          </h3>
        );
      case 'p':
        return (
          <p
            key={idx}
            className="text-[14px] sm:text-[15px] leading-[1.95] text-[#dcdcdc] mb-3.5"
          >
            {renderInlineSegments(block.segments, `p-${idx}`)}
          </p>
        );
      case 'ul':
        return (
          <ul
            key={idx}
            className="space-y-2 mb-4 pr-4 text-[13.5px] sm:text-[14.5px] leading-[1.85] text-[#d4d4d4] list-disc"
          >
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>{renderInlineSegments(item, `ul-${idx}-${itemIdx}`)}</li>
            ))}
          </ul>
        );
      case 'ol':
        return (
          <ol
            key={idx}
            className="space-y-2 mb-4 pr-5 text-[13.5px] sm:text-[14.5px] leading-[1.85] text-[#d4d4d4] list-decimal"
          >
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>{renderInlineSegments(item, `ol-${idx}-${itemIdx}`)}</li>
            ))}
          </ol>
        );
      case 'table':
        return (
          <div key={idx} className="my-5 overflow-x-auto rounded-lg border border-[#2a2a2a]">
            <table className="w-full text-right border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#151520] border-b border-[#2a2a2a]">
                  {block.headers.map((header, hIdx) => (
                    <th
                      key={hIdx}
                      className="px-4 py-2.5 font-semibold text-[#d8c8ff]"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b border-[#1c1c24] last:border-b-0 bg-[#0b0b10]"
                  >
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-2.5 text-[#dddddd]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-black/85 backdrop-blur-md pointer-events-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-article-h1"
    >
      <div
        className="w-full max-w-[820px] max-h-[92vh] rounded-xl bg-[#0a0a0e] border border-[#2a2a38] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        {/* Top Reader Toolbar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#222230] bg-[#0e0e14] flex items-center justify-between gap-3 shrink-0">
          <nav
            aria-label="مسیر صفحه"
            className="flex items-center gap-1.5 text-[11.5px] text-[#9a9aaa] truncate"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
              className="hover:text-white transition-colors"
            >
              صفحه اصلی
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
              className="hover:text-white transition-colors"
            >
              وبلاگ
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#c4adff] truncate">{article.primaryKeyword}</span>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded bg-[#181822] hover:bg-[#232332] text-[#dddddd] hover:text-white text-[11.5px] transition-colors cursor-pointer"
            >
              بازگشت به وبلاگ
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن مقاله"
              className="w-8 h-8 rounded-full bg-[#181822] hover:bg-[#aa88ff] text-[#cfcfcf] hover:text-black flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Scrollable Article Content */}
        <article
          ref={articleScrollRef}
          className="px-5 sm:px-8 py-6 overflow-y-auto text-right"
        >
          <header className="max-w-[740px] mx-auto mb-6">
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#aa88ff] mb-2.5">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9a9aaa]">
                منتشر شده: {article.publishedJalali}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9a9aaa]">
                به‌روزرسانی: {article.updatedJalali}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9a9aaa]">{article.readingTime}</span>
            </div>

            <h1
              id="blog-article-h1"
              className="text-[20px] sm:text-[26px] font-bold text-white leading-[1.45] mb-5"
            >
              {article.h1}
            </h1>

            <BlogIllustration slug={article.slug} alt={article.imageAlt} />
          </header>

          <div className="max-w-[740px] mx-auto">
            {article.blocks.map((block, idx) => renderBlock(block, idx))}

            {/* Primary CTA & E-E-A-T Author Credentials */}
            <section className="mt-8 p-4 sm:p-5 rounded-xl border border-[#aa88ff]/45 bg-[#aa88ff]/[0.06]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[12px] text-[#c4adff] font-medium mb-1">
                    نویسنده و مجری تخصصی: مهرداد محمودخانلی
                  </div>
                  <p className="text-[12.5px] text-[#cfcfcf] leading-[1.75]">
                    مدیر فناوری، دانش‌آموخته مهندسی مکانیک (۱۳۹۳)، توسعه‌دهنده سامانه‌های{' '}
                    <a
                      href="https://botformweb.pages.dev/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      BotForm
                    </a>
                    ،{' '}
                    <a
                      href="https://aurumai-73x.pages.dev/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      AurumAI
                    </a>{' '}
                    و{' '}
                    <a
                      href="https://quotepro.ir/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      QuotePro
                    </a>{' '}
                    و{' '}
                    <a
                      href="https://nerkhnama.ai.studio/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      Nerkhnama
                    </a>{' '}
                    و{' '}
                    <a
                      href="https://meditime.nova-73c9a2.workers.dev/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      MediTime
                    </a>
                    ،{' '}
                    <a
                      href="https://urmia-ai.pages.dev"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      Urmia AI
                    </a>
                    ،{' '}
                    <a
                      href="https://digivcard.mahmudkhanlimehrdad.workers.dev"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      DigiVCard
                    </a>{' '}
                    و{' '}
                    <a
                      href="https://windowsweb.ir"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white underline underline-offset-4 hover:text-[#aa88ff]"
                    >
                      WindowsWeb
                    </a>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestConsultation(article.ctaProjectTopic)}
                  className="px-4 py-2.5 rounded-lg bg-[#aa88ff] hover:bg-white text-black font-semibold text-[12.5px] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {article.ctaText}
                </button>
              </div>
            </section>

            {/* FAQ Section matching FAQPage Schema.org */}
            <section className="mt-8 pt-6 border-t border-[#222230]">
              <h2 className="text-[17px] sm:text-[18px] font-bold text-white mb-4">
                پرسش‌های متداول
              </h2>
              <div className="space-y-3">
                {article.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg border border-[#242430] bg-[#0e0e14]"
                  >
                    <h3 className="text-[14px] font-semibold text-[#e2d4ff] mb-1.5">
                      {faq.question}
                    </h3>
                    <p className="text-[13px] leading-[1.85] text-[#cfcfcf]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SEO Metadata & Previous/Next Navigation */}
            <footer className="mt-8 pt-5 border-t border-[#222230] flex flex-wrap items-center justify-between gap-3 text-[12px]">
              <div className="flex flex-wrap items-center gap-2">
                {prevArticle && (
                  <a
                    href={`/blog/${prevArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateArticle(prevArticle);
                    }}
                    className="px-3 py-1.5 rounded border border-[#2a2a38] hover:border-[#aa88ff] text-[#cfcfcf] hover:text-white transition-colors"
                  >
                    مقاله قبلی: {prevArticle.primaryKeyword} →
                  </a>
                )}
                {nextArticle && (
                  <a
                    href={`/blog/${nextArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateArticle(nextArticle);
                    }}
                    className="px-3 py-1.5 rounded border border-[#2a2a38] hover:border-[#aa88ff] text-[#cfcfcf] hover:text-white transition-colors"
                  >
                    ← مقاله بعدی: {nextArticle.primaryKeyword}
                  </a>
                )}
              </div>

              <span className="font-mono text-[11px] text-[#7c7c8c]" dir="ltr">
                /blog/{article.slug}
              </span>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
};
