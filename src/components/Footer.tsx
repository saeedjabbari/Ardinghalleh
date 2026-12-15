import { Globe } from 'lucide-react';
import { ASSETS, DivisionId, Language, SiteContent } from '../data/content';
import { PAGE_DATA, PageId } from '../data/pages';

interface FooterProps {
  lang: Language;
  content: SiteContent;
  onNavigate: (page: PageId) => void;
  onOpenDivision: (divisionId: DivisionId) => void;
  onToggleLanguage: () => void;
}

export function Footer({
  lang,
  content,
  onNavigate,
  onOpenDivision,
  onToggleLanguage,
}: FooterProps) {
  const pageData = PAGE_DATA[lang];
  const navOrder: PageId[] = [
    'home',
    'about',
    'business',
    'infrastructure',
    'products',
    'news',
    'contact',
  ];

  return (
    <footer className="bg-[#133126] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3.5 mb-5 text-start cursor-pointer"
            >
              <img
                src={ASSETS.logos.markOnDark}
                alt={content.brand.name}
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg tracking-tight text-white">
                  {content.brand.name}
                </span>
                <span className="text-xs text-white/70 mt-0.5">{content.brand.tagline}</span>
              </div>
            </button>

            <p className="text-sm text-white/75 leading-relaxed max-w-sm mb-6">
              {content.footer.desc}
            </p>

            <button
              type="button"
              onClick={onToggleLanguage}
              className="min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold border border-white/25 hover:border-[#C59B57] hover:text-[#D8B478] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#C59B57]" aria-hidden="true" />
              <span>{pageData.switchLabel}</span>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-[#D8B478] mb-4">
              {content.footer.navTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {navOrder.map((pageId) => (
                <li key={pageId}>
                  <button
                    type="button"
                    onClick={() => onNavigate(pageId)}
                    className="hover:text-[#D8B478] transition-colors cursor-pointer text-start"
                  >
                    {pageData.pages[pageId].navLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Divisions */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold text-[#D8B478] mb-4">
              {content.footer.divisionsTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {content.business.divisions.map((div) => (
                <li key={div.id}>
                  <button
                    type="button"
                    onClick={() => onOpenDivision(div.id)}
                    className="hover:text-[#D8B478] transition-colors cursor-pointer text-start"
                  >
                    {div.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold text-[#D8B478] mb-4">
              {content.footer.contactTitle}
            </h4>
            <div className="space-y-3 text-sm text-white/80">
              <p className="leading-relaxed">{content.contact.hqAddress}</p>
              <p className="font-mono text-xs tabular-nums" dir="ltr">
                {content.contact.phoneValue}
              </p>
              <p className="font-mono text-xs" dir="ltr">
                {content.contact.emailValue}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>{content.footer.copyright}</p>
          <p>{content.footer.taglineBottom}</p>
        </div>
      </div>
    </footer>
  );
}
