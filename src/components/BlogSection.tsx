import React, { useState } from 'react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type BlogCategory,
} from '../data/blogArticles';

interface BlogSectionProps {
  expanded?: boolean;
  activeSlug?: string | null;
  onSelectArticle: (article: BlogArticle) => void;
  onOpenBlogIndex: () => void;
}

const CATEGORIES: Array<'همه' | BlogCategory> = [
  'همه',
  'معرفی و تخصص',
  'طراحی وب و هوش مصنوعی',
  'ربات هوشمند',
  'اتوماسیون و AI',
];

export const BlogSection: React.FC<BlogSectionProps> = ({
  expanded = false,
  activeSlug = null,
  onSelectArticle,
  onOpenBlogIndex,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'همه' | BlogCategory>('همه');

  const filteredArticles =
    selectedCategory === 'همه'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <section aria-labelledby="blog-section-heading">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <h2
          id="blog-section-heading"
          className="text-[12px] font-medium tracking-[0.02em]"
          style={{ color: 'var(--accent)' }}
        >
          [ وبلاگ ]
        </h2>
        {!expanded && (
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onOpenBlogIndex();
            }}
            className="text-[11px] text-[#aa88ff] hover:text-white transition-colors underline underline-offset-4"
          >
            همه مقالات ({BLOG_ARTICLES.length})
          </a>
        )}
      </div>

      <p className="text-[12px] leading-[1.7] text-[#cfcfcf] mb-3">
        مقالات تخصصی سئو و راهنمای کاربردی درباره طراحی سایت، ربات‌های هوشمند تلگرام، اتوماسیون کسب‌وکار با n8n و هوش مصنوعی.
      </p>

      {expanded && (
        <div
          className="flex flex-wrap gap-1.5 mb-3"
          role="tablist"
          aria-label="فیلتر موضوعات وبلاگ"
        >
          {CATEGORIES.map((category) => {
            const isSelected = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#aa88ff] text-black font-semibold'
                    : 'bg-[#141414] text-[#cfcfcf] border border-[#2a2a2a] hover:border-[#aa88ff]/60 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-2.5">
        {filteredArticles.map((article) => {
          const isCurrent = activeSlug === article.slug;
          return (
            <a
              key={article.id}
              href={`/blog/${article.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectArticle(article);
              }}
              className={`group block p-3 rounded border transition-all text-right ${
                isCurrent || article.isPillar
                  ? 'border-[#aa88ff]/55 bg-[#aa88ff]/[0.07] hover:bg-[#aa88ff]/[0.14] hover:border-[#aa88ff]'
                  : 'border-[#2a2a2a] bg-[#0a0a0a]/85 hover:bg-[#101018] hover:border-[#aa88ff]/60'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] text-[#aa88ff] mb-1">
                <span>{article.isPillar ? 'مقاله مرجع' : article.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#8a8a8a]">{article.publishedJalali}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#8a8a8a]">{article.readingTime}</span>
              </div>

              <h3 className="text-[13px] font-semibold text-white group-hover:text-[#e2d4ff] transition-colors leading-[1.55]">
                {article.h1}
              </h3>

              {expanded && (
                <p className="text-[11.5px] text-[#b8b8b8] leading-[1.65] mt-1.5">
                  {article.excerpt}
                </p>
              )}

              <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#8a8a8a] truncate">
                  کلیدواژه: {article.primaryKeyword}
                </span>
                <span className="text-[#aa88ff] group-hover:text-white font-medium shrink-0 transition-colors">
                  مطالعه مقاله ←
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
