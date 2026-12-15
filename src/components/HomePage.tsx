import { ArrowRight } from 'lucide-react';
import { ASSETS, DivisionItem, Language, SiteContent } from '../data/content';
import { PAGE_DATA, PageId } from '../data/pages';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  lang: Language;
  content: SiteContent;
  onNavigate: (page: PageId) => void;
  onSelectDivision: (division: DivisionItem) => void;
  onOpenDossier: () => void;
}

export function HomePage({
  lang,
  content,
  onNavigate,
  onSelectDivision,
  onOpenDossier,
}: HomePageProps) {
  const pageData = PAGE_DATA[lang];
  const featuredDivisions = content.business.divisions.filter((d) =>
    ['silos', 'milling', 'manufacturing', 'terminals'].includes(d.id)
  );

  return (
    <>
      {/* 1. HERO — Matches Industrial Warehouse Reference & Generous Edge Whitespace */}
      <section className="relative min-h-[88vh] lg:min-h-screen flex items-center bg-[#133126] text-white pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={ASSETS.images.heroWarehouse}
            alt="ARDIN GHALLEH industrial food logistics and storage warehouse infrastructure"
            loading="eager"
            className="w-full h-full object-cover object-center brightness-90"
          />
          <div className="absolute inset-0 hero-scrim-directional" />
          <div className="absolute inset-0 hero-scrim-vertical" />
        </div>

        {/* Subtle Architectural Grid Lines */}
        <div className="absolute inset-0 z-0 pointer-events-none hero-grid-overlay" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 w-full">
          <div className="max-w-2xl lg:max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#D8B478] mb-6">
              {content.hero.kicker}
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[62px] leading-[1.08] tracking-tight text-white mb-6">
              {content.hero.title}
            </h1>

            <p className="text-base sm:text-xl text-[#EEF2EF] font-normal leading-relaxed max-w-xl lg:max-w-2xl mb-10">
              {content.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('business')}
                className="min-h-[48px] bg-[#C59B57] hover:bg-[#D8B478] text-[#133126] font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl transition-colors inline-flex items-center gap-3 whitespace-nowrap cursor-pointer"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[48px] bg-transparent hover:bg-white/10 text-white border border-white/45 hover:border-white font-medium text-sm sm:text-base px-8 py-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                {pageData.contactCta}
              </button>
            </div>
          </div>

          {/* Bottom 4-Pillar Strip */}
          <div className="mt-16 lg:mt-24 pt-8 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-xs sm:text-sm text-white/90">
            {content.hero.pillars.map((pillar, idx) => {
              const targetPage: PageId = idx === 3 ? 'infrastructure' : 'business';
              return (
                <button
                  key={pillar.index}
                  type="button"
                  onClick={() => onNavigate(targetPage)}
                  className="flex items-center gap-3 text-start hover:text-[#D8B478] transition-colors cursor-pointer"
                >
                  <span className="font-mono tabular-nums text-[#D8B478] font-semibold">
                    {pillar.index}
                  </span>
                  <span>{pillar.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. CORPORATE SNAPSHOT & ENGINEERING SCALE STRIP */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
                {content.about.kicker}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.15] tracking-tight text-[#1C211E] mb-5">
                {content.about.title}
              </h2>
              <p className="text-base text-[#5A635E] leading-relaxed mb-4">
                {content.about.p1}
              </p>
              <p className="text-base text-[#5A635E] leading-relaxed mb-8">
                {content.about.p2}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="min-h-[44px] inline-flex items-center gap-2.5 bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors cursor-pointer"
                >
                  <span>{pageData.pages.about.navLabel}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] px-3 py-2 transition-colors cursor-pointer"
                >
                  <span>{pageData.pages.products.navLabel}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#F7F6F2] flex flex-col">
                <div className="flex-1 min-h-[300px] sm:min-h-[380px] overflow-hidden bg-[#133126]">
                  <ResilientImage
                    src={ASSETS.images.siloTowers}
                    alt={content.about.imageCaption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 py-4 border-t border-[#E5E3DC] flex items-center justify-between gap-4 text-xs">
                  <span className="font-medium text-[#1E4939]">
                    {content.about.imageCaption}
                  </span>
                  <span className="font-mono text-[#C59B57] font-semibold shrink-0">
                    {content.brand.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Metric Operational Scale Strip */}
          <div className="mt-16 pt-12 border-t border-[#E5E3DC]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {content.infrastructure.kpis.map((kpi) => (
                <button
                  key={kpi.label}
                  type="button"
                  onClick={() => onNavigate('infrastructure')}
                  className="text-start p-6 rounded-xl bg-[#F7F6F2] border border-[#E5E3DC] hover:border-[#1E4939] transition-colors cursor-pointer"
                >
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="font-display font-bold text-2xl sm:text-3xl text-[#1E4939] tabular-nums">
                      {kpi.value}
                    </span>
                    <span className="text-xs font-semibold text-[#C59B57]">{kpi.unit}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-[#1C211E]">
                    {kpi.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE DIVISIONS PREVIEW */}
      <section className="py-20 lg:py-28 bg-[#F7F6F2] border-b border-[#E5E3DC]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
                {content.business.kicker}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1C211E] tracking-tight">
                {content.business.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('business')}
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-end"
            >
              <span>{lang === 'en' ? 'Explore All 6 Business Areas' : 'مشاهده هر ۶ حوزه کسب‌وکار'}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            {featuredDivisions.map((division) => {
              const spanClass =
                division.id === 'silos'
                  ? 'lg:col-span-7'
                  : division.id === 'milling'
                  ? 'lg:col-span-5'
                  : 'lg:col-span-6';

              return (
                <article
                  key={division.id}
                  className={`${spanClass} group bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden flex flex-col justify-between`}
                >
                  <div>
                    <div className="h-64 overflow-hidden bg-[#133126]">
                      <ResilientImage
                        src={division.image || ''}
                        alt={division.imageAlt}
                        fallbackTitle={division.title}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          division.id === 'terminals' ? 'object-[75%_55%]' : 'object-center'
                        }`}
                      />
                    </div>
                    <div className="p-8">
                      <div className="text-xs font-medium text-[#5A635E] mb-2.5 flex items-center gap-2">
                        <span className="font-mono tabular-nums text-[#C59B57] font-semibold">
                          {division.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{division.meta}</span>
                      </div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1C211E] mb-3 group-hover:text-[#1E4939] transition-colors">
                        {division.title}
                      </h3>
                      <p className="text-sm text-[#5A635E] leading-relaxed">
                        {division.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-8 pb-7 pt-4 border-t border-[#E5E3DC] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectDivision(division)}
                      className="min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors cursor-pointer"
                    >
                      <span>{content.business.exploreLabel}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INSTITUTIONAL DOSSIER & B2B CALLOUT */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="bg-[#1E4939] text-white rounded-2xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D8B478] mb-3">
                {content.profile.kicker}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
                {content.profile.title}
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {content.profile.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={onOpenDossier}
                className="min-h-[44px] bg-[#C59B57] hover:bg-[#D8B478] text-[#133126] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                {content.profile.ctaDossier}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[44px] border border-white/40 hover:border-white hover:bg-white/10 text-white font-medium text-sm px-6 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>{pageData.contactCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
