import { ArrowLeft, ArrowRight, ChevronRight, Printer } from 'lucide-react';
import { ASSETS, DivisionId, Language, SiteContent } from '../data/content';
import { PAGE_DATA, PageId } from '../data/pages';

interface CorporateProfilePageProps {
  lang: Language;
  content: SiteContent;
  onNavigate: (page: PageId) => void;
  onOpenDivision: (divisionId: DivisionId) => void;
  onRequestBriefing: () => void;
}

export function CorporateProfilePage({
  lang,
  content,
  onNavigate,
  onOpenDivision,
  onRequestBriefing,
}: CorporateProfilePageProps) {
  const pageData = PAGE_DATA[lang];

  return (
    <>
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
              onClick={() => onNavigate('about')}
              className="hover:text-[#D8B478] transition-colors cursor-pointer"
            >
              {pageData.pages.about.navLabel}
            </button>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 text-[#C59B57]" aria-hidden="true" />
            <span className="text-[#D8B478] font-medium">{content.profile.kicker}</span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[1.12] tracking-tight text-white mb-4 max-w-3xl">
            {content.profile.title}
          </h1>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
            {content.profile.desc}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E5E3DC]">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                <span>{lang === 'en' ? 'Back to About Us' : 'بازگشت به درباره ما'}</span>
              </button>
              <img
                src={lang === 'fa' ? ASSETS.logos.faFull : ASSETS.logos.enFull}
                alt={content.brand.name}
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain hidden sm:block"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[44px] border border-[#E5E3DC] hover:border-[#1E4939] text-[#1C211E] font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#1E4939]" aria-hidden="true" />
                <span>{content.profile.printLabel}</span>
              </button>

              <button
                type="button"
                onClick={onRequestBriefing}
                className="min-h-[44px] bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{content.profile.ctaBriefing}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Institutional Dossier Pillars */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-16">
            {content.profile.dossierSections.map((sec, idx) => (
              <div
                key={sec.heading}
                className="p-8 rounded-2xl bg-[#F7F6F2] border border-[#E5E3DC] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#C59B57] block mb-3">
                    0{idx + 1}
                  </span>
                  <h2 className="font-display font-bold text-xl text-[#1E4939] mb-4">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed">{sec.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Operational Scale Metrics */}
          <div className="mb-16">
            <h2 className="font-display font-bold text-2xl text-[#1C211E] mb-6">
              {content.infrastructure.kicker}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {content.infrastructure.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-6 rounded-xl border border-[#E5E3DC] bg-white"
                >
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-display font-bold text-3xl text-[#1E4939] tabular-nums">
                      {kpi.value}
                    </span>
                    <span className="text-xs font-semibold text-[#C59B57]">{kpi.unit}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#1C211E] mb-1">{kpi.label}</div>
                  <p className="text-xs text-[#5A635E] leading-relaxed">{kpi.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Divisions Directory */}
          <div>
            <h2 className="font-display font-bold text-2xl text-[#1C211E] mb-6">
              {content.business.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {content.business.divisions.map((div) => (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => onOpenDivision(div.id)}
                  className="text-start p-6 rounded-xl bg-[#F7F6F2] border border-[#E5E3DC] hover:border-[#1E4939] transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-mono tabular-nums text-[#C59B57] font-semibold mb-2">
                      {div.index}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#1C211E] mb-2">
                      {div.title}
                    </h3>
                    <p className="text-sm text-[#5A635E] leading-relaxed mb-4">{div.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E4939]">
                    <span>{content.business.exploreLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
