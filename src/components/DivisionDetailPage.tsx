import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { DivisionId, DivisionItem, Language, SiteContent } from '../data/content';
import { PAGE_DATA, PageId } from '../data/pages';
import { ResilientImage } from './ResilientImage';
import { ColdStorageSchematic } from './ColdStorageSchematic';

interface DivisionDetailPageProps {
  lang: Language;
  content: SiteContent;
  division: DivisionItem;
  onNavigate: (page: PageId) => void;
  onOpenDivision: (divisionId: DivisionId) => void;
  onInquire: (divisionId: DivisionId) => void;
}

export function DivisionDetailPage({
  lang,
  content,
  division,
  onNavigate,
  onOpenDivision,
  onInquire,
}: DivisionDetailPageProps) {
  const pageData = PAGE_DATA[lang];
  const otherDivisions = content.business.divisions.filter((d) => d.id !== division.id);

  return (
    <>
      {/* Architectural Subpage Banner */}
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
              onClick={() => onNavigate('business')}
              className="hover:text-[#D8B478] transition-colors cursor-pointer"
            >
              {pageData.pages.business.navLabel}
            </button>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 text-[#C59B57]" aria-hidden="true" />
            <span className="text-[#D8B478] font-medium">{division.title}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#D8B478] font-medium mb-3">
            <span className="font-mono tabular-nums font-semibold">{division.index}</span>
            <span aria-hidden="true">·</span>
            <span>{division.meta}</span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[1.12] tracking-tight text-white mb-4 max-w-3xl">
            {division.title}
          </h1>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
            {division.summary}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-10">
            <button
              type="button"
              onClick={() => onNavigate('business')}
              className="min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Back to All Business Areas' : 'بازگشت به حوزه‌های کسب‌وکار'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative & Standards */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-display font-bold text-2xl text-[#1C211E] mb-5">
                  {lang === 'en' ? 'Operational Scope & Engineering' : 'حوزه عملیاتی و مهندسی'}
                </h2>
                <div className="space-y-4 text-base text-[#5A635E] leading-relaxed">
                  {division.details.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-[#E5E3DC]">
                <h3 className="text-xs font-semibold text-[#1E4939] mb-4">
                  {content.modal.standardsHeading}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {division.standards.map((std) => (
                    <li
                      key={std}
                      className="p-4 rounded-xl bg-[#F7F6F2] border border-[#E5E3DC] flex items-center gap-3 text-sm text-[#1C211E]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C59B57] shrink-0" aria-hidden="true" />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onInquire(division.id)}
                  className="min-h-[44px] bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>{content.modal.inquireDivision}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Visual + Specs */}
            <div className="lg:col-span-5 space-y-7">
              <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#133126]">
                {division.id === 'coldstorage' ? (
                  <ColdStorageSchematic lang={lang} />
                ) : (
                  <div className="h-72 sm:h-80">
                    <ResilientImage
                      src={division.image || ''}
                      alt={division.imageAlt}
                      fallbackTitle={division.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="border border-[#E5E3DC] rounded-2xl bg-[#F7F6F2] p-6 sm:p-7">
                <h3 className="text-xs font-semibold text-[#1E4939] mb-4">
                  {content.modal.specsHeading}
                </h3>
                <div className="divide-y divide-[#E5E3DC]">
                  {division.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                    >
                      <span className="text-[#5A635E]">{spec.label}</span>
                      <span className="font-semibold text-[#1C211E] tabular-nums">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Divisions Navigation */}
      <section className="py-14 lg:py-20 bg-[#F7F6F2]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1C211E] mb-7">
            {lang === 'en' ? 'Other Business Divisions' : 'سایر بخش‌های کسب‌وکار'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherDivisions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenDivision(item.id)}
                className="text-start bg-white border border-[#E5E3DC] hover:border-[#1E4939] rounded-xl p-5 flex flex-col justify-between transition-colors cursor-pointer"
              >
                <div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#C59B57] block mb-2">
                    {item.index}
                  </span>
                  <h3 className="font-display font-bold text-sm text-[#1C211E] mb-3">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4939]">
                  <span>{content.business.exploreLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
