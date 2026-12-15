import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { ASSETS, Language, SiteContent } from '../data/content';
import { PAGE_DATA, PageId } from '../data/pages';

interface NavbarProps {
  lang: Language;
  content: SiteContent;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onToggleLanguage: () => void;
}

const COMPACT_NAV_LABELS: Record<Language, Record<'about' | 'business' | 'infrastructure' | 'products' | 'news', string>> = {
  en: {
    about: 'About',
    business: 'Divisions',
    infrastructure: 'Infrastructure',
    products: 'Products',
    news: 'Insights',
  },
  fa: {
    about: 'درباره ما',
    business: 'کسب‌وکارها',
    infrastructure: 'زیرساخت‌ها',
    products: 'محصولات',
    news: 'اخبار',
  },
};

export function Navbar({
  lang,
  content,
  currentPage,
  onNavigate,
  onToggleLanguage,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pageData = PAGE_DATA[lang];
  const desktopNavOrder: ('about' | 'business' | 'infrastructure' | 'products' | 'news')[] = [
    'about',
    'business',
    'infrastructure',
    'products',
    'news',
  ];

  const mobileNavOrder: PageId[] = [
    'home',
    'about',
    'business',
    'infrastructure',
    'products',
    'news',
    'contact',
  ];

  const handleNavClick = (pageId: PageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'navbar-scrolled-bg backdrop-blur-md text-[#1C211E] border-[#E5E3DC] shadow-2xs'
          : 'navbar-hero-bg text-white border-white/15'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B57]"
          aria-label={content.brand.name}
        >
          {scrolled ? (
            <img
              src={lang === 'fa' ? ASSETS.logos.faFull : ASSETS.logos.enFull}
              alt={content.brand.name}
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain"
            />
          ) : (
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.logos.markOnDark}
                alt=""
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain"
              />
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white whitespace-nowrap shrink-0">
                {content.brand.name}
              </span>
            </div>
          )}
        </button>

        {/* Zone 2: Clean 5-Item Navigation */}
        <nav
          className="hidden lg:flex items-center justify-center gap-7 xl:gap-9 text-sm font-medium"
          aria-label="Primary Navigation"
        >
          {desktopNavOrder.map((pageId) => {
            const isActive = currentPage === pageId;
            return (
              <button
                key={pageId}
                type="button"
                onClick={() => handleNavClick(pageId)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? scrolled
                      ? 'text-[#1E4939] border-[#C59B57] font-semibold'
                      : 'text-[#D8B478] border-[#C59B57] font-semibold'
                    : scrolled
                    ? 'text-[#1C211E]/80 border-transparent hover:text-[#1E4939] hover:border-[#C59B57]/60'
                    : 'text-white/85 border-transparent hover:text-white hover:border-[#C59B57]/60'
                }`}
              >
                {COMPACT_NAV_LABELS[lang][pageId]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Minimal Language Toggle + Contact Action */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className={`min-h-[40px] px-2 py-1.5 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled
                ? 'text-[#5A635E] hover:text-[#1E4939]'
                : 'text-white/85 hover:text-[#D8B478]'
            }`}
            aria-label={lang === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی'}
          >
            <Globe className="w-4 h-4 text-[#C59B57] shrink-0" aria-hidden="true" />
            <span>{lang === 'en' ? 'فارسی' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`min-h-[40px] font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'contact'
                ? 'bg-[#D8B478] text-[#133126]'
                : 'bg-[#C59B57] hover:bg-[#D8B478] text-[#133126]'
            }`}
          >
            {pageData.contactCta}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className={`min-h-[40px] px-2.5 py-2 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled ? 'text-[#1C211E]' : 'text-white'
            }`}
          >
            <Globe className="w-4 h-4 text-[#C59B57] shrink-0" aria-hidden="true" />
            <span>{lang === 'en' ? 'فارسی' : 'EN'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`min-h-[40px] min-w-[40px] p-2 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              scrolled
                ? 'border-[#E5E3DC] text-[#1C211E]'
                : 'border-white/25 text-white'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#1C211E] border-b border-[#E5E3DC] shadow-xl">
          <nav
            className="max-w-[1320px] mx-auto px-6 sm:px-10 py-4 flex flex-col gap-1 text-sm font-medium"
            aria-label="Mobile Navigation"
          >
            {mobileNavOrder.map((pageId) => {
              const isActive = currentPage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => handleNavClick(pageId)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-start flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1E4939] text-white font-semibold'
                      : 'hover:bg-[#F7F6F2] hover:text-[#1E4939]'
                  }`}
                >
                  <span>{pageData.pages[pageId].navLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
