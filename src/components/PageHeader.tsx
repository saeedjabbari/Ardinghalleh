import { ChevronRight } from 'lucide-react';
import { Language } from '../data/content';
import { PAGE_DATA, PageId } from '../data/pages';

interface PageHeaderProps {
  lang: Language;
  pageId: PageId;
  onNavigate: (page: PageId) => void;
}

export function PageHeader({ lang, pageId, onNavigate }: PageHeaderProps) {
  const data = PAGE_DATA[lang];
  const meta = data.pages[pageId];
  const homeLabel = data.pages.home.navLabel;

  return (
    <section className="bg-[#133126] text-white pt-28 pb-14 lg:pt-32 lg:pb-16 border-b border-white/10">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-2 text-xs text-white/70 mb-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#D8B478] transition-colors cursor-pointer"
          >
            {homeLabel}
          </button>
          <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 text-[#C59B57]" aria-hidden="true" />
          <span className="text-[#D8B478] font-medium">{meta.breadcrumb}</span>
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[1.12] tracking-tight text-white mb-4 max-w-3xl">
          {meta.title}
        </h1>

        <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
          {meta.subtitle}
        </p>
      </div>
    </section>
  );
}
