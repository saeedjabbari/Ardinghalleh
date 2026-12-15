import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { ArticleItem, Language, SiteContent } from '../data/content';
import { PAGE_DATA, PageId } from '../data/pages';
import { ResilientImage } from './ResilientImage';

interface ArticleDetailPageProps {
  lang: Language;
  content: SiteContent;
  article: ArticleItem;
  onNavigate: (page: PageId) => void;
  onOpenArticle: (articleId: number) => void;
}

export function ArticleDetailPage({
  lang,
  content,
  article,
  onNavigate,
  onOpenArticle,
}: ArticleDetailPageProps) {
  const pageData = PAGE_DATA[lang];
  const related = content.news.articles.filter((a) => a.id !== article.id);

  return (
    <>
      {/* Architectural Article Header */}
      <section className="bg-[#133126] text-white pt-28 pb-14 lg:pt-32 lg:pb-16 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/70 mb-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#D8B478] transition-colors cursor-pointer"
            >
              {pageData.pages.home.navLabel}
            </button>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 text-[#C59B57]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="hover:text-[#D8B478] transition-colors cursor-pointer"
            >
              {pageData.pages.news.navLabel}
            </button>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 text-[#C59B57]" aria-hidden="true" />
            <span className="text-[#D8B478] font-medium">{article.category}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8B478] font-medium mb-4">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] tracking-tight text-white max-w-4xl">
            {article.title}
          </h1>
        </div>
      </section>

      {/* Full Article Body */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="mb-8">
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Back to All News & Insights' : 'بازگشت به اخبار و تحلیل‌ها'}
              </span>
            </button>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#133126] mb-10 h-64 sm:h-96">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-lg sm:text-xl font-medium text-[#1C211E] leading-relaxed mb-8 pb-8 border-b border-[#E5E3DC]">
            {article.excerpt}
          </p>

          <div className="space-y-6 text-base sm:text-lg text-[#5A635E] leading-[1.8]">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Related Insights */}
      <section className="py-14 lg:py-20 bg-[#F7F6F2]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="font-display font-bold text-2xl text-[#1C211E] mb-8">
            {lang === 'en' ? 'More Industry Insights' : 'سایر تحلیل‌ها و گزارش‌ها'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {related.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E5E3DC] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A635E] mb-3">
                    <span className="font-semibold text-[#1E4939]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1C211E] mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5A635E] leading-relaxed mb-6">{item.excerpt}</p>
                </div>
                <div className="pt-4 border-t border-[#E5E3DC]">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(item.id)}
                    className="min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors cursor-pointer"
                  >
                    <span>{content.news.readMore}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
