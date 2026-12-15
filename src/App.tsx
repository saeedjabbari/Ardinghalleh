import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Cog, Factory, Truck } from 'lucide-react';
import {
  ASSETS,
  DivisionId,
  Language,
  SITE_CONTENT,
} from './data/content';
import { PAGE_DATA, PageId } from './data/pages';
import { Navbar } from './components/Navbar';
import { PageHeader } from './components/PageHeader';
import { HomePage } from './components/HomePage';
import { ResilientImage } from './components/ResilientImage';
import { DivisionBentoSection } from './components/DivisionBentoSection';
import { DivisionDetailPage } from './components/DivisionDetailPage';
import { InfrastructureSection } from './components/InfrastructureSection';
import { ValueChainSection } from './components/ValueChainSection';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { CorporateProfilePage } from './components/CorporateProfilePage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

type RouteState =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'corporate-profile' }
  | { page: 'business'; divisionId?: DivisionId }
  | { page: 'infrastructure' }
  | { page: 'products' }
  | { page: 'news'; articleId?: number }
  | { page: 'contact' };

const VALID_DIVISION_IDS: DivisionId[] = [
  'silos',
  'milling',
  'manufacturing',
  'coldstorage',
  'terminals',
  'logistics',
];

function parseRouteFromHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (!raw) return { page: 'home' };

  const parts = raw.split('/').filter(Boolean);
  const head = parts[0];
  const sub = parts[1];

  if (head === 'about') return { page: 'about' };
  if (head === 'corporate-profile') return { page: 'corporate-profile' };
  if (head === 'business') {
    if (sub && VALID_DIVISION_IDS.includes(sub as DivisionId)) {
      return { page: 'business', divisionId: sub as DivisionId };
    }
    return { page: 'business' };
  }
  if (head === 'infrastructure') return { page: 'infrastructure' };
  if (head === 'products') return { page: 'products' };
  if (head === 'news') {
    if (sub) {
      const id = Number(sub);
      if (Number.isInteger(id) && id >= 1 && id <= 3) {
        return { page: 'news', articleId: id };
      }
    }
    return { page: 'news' };
  }
  if (head === 'contact') return { page: 'contact' };

  return { page: 'home' };
}

function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'about':
      return '#/about';
    case 'corporate-profile':
      return '#/corporate-profile';
    case 'business':
      return route.divisionId ? `#/business/${route.divisionId}` : '#/business';
    case 'infrastructure':
      return '#/infrastructure';
    case 'products':
      return '#/products';
    case 'news':
      return route.articleId ? `#/news/${route.articleId}` : '#/news';
    case 'contact':
      return '#/contact';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [route, setRoute] = useState<RouteState>(parseRouteFromHash);
  const [inquiryCategory, setInquiryCategory] = useState<DivisionId | 'corporate'>('silos');
  const [newsCategoryFilter, setNewsCategoryFilter] = useState<string>('all');

  const content = SITE_CONTENT[lang];
  const pageData = PAGE_DATA[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');
    setNewsCategoryFilter('all');
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateRoute = useCallback((nextRoute: RouteState) => {
    setRoute(nextRoute);
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToPage = useCallback(
    (page: PageId) => {
      navigateRoute({ page });
    },
    [navigateRoute]
  );

  const openDivisionPage = useCallback(
    (divisionId: DivisionId) => {
      navigateRoute({ page: 'business', divisionId });
    },
    [navigateRoute]
  );

  const openArticlePage = useCallback(
    (articleId: number) => {
      navigateRoute({ page: 'news', articleId });
    },
    [navigateRoute]
  );

  const openProfilePage = useCallback(() => {
    navigateRoute({ page: 'corporate-profile' });
  }, [navigateRoute]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'fa' : 'en'));
  };

  const handleInquireCategory = (cat: DivisionId | 'corporate') => {
    setInquiryCategory(cat);
    navigateRoute({ page: 'contact' });
  };

  const renderCapabilityIcon = (key: 'silo' | 'mill' | 'factory' | 'truck') => {
    switch (key) {
      case 'silo':
        return <Building2 className="w-5 h-5 text-[#C59B57]" aria-hidden="true" />;
      case 'mill':
        return <Cog className="w-5 h-5 text-[#C59B57]" aria-hidden="true" />;
      case 'factory':
        return <Factory className="w-5 h-5 text-[#C59B57]" aria-hidden="true" />;
      case 'truck':
        return <Truck className="w-5 h-5 text-[#C59B57]" aria-hidden="true" />;
    }
  };

  const navbarActivePage: PageId =
    route.page === 'corporate-profile' ? 'about' : route.page;

  const newsCategories = Array.from(new Set(content.news.articles.map((a) => a.category)));
  const filteredArticles =
    newsCategoryFilter === 'all'
      ? content.news.articles
      : content.news.articles.filter((a) => a.category === newsCategoryFilter);

  const activeDivision =
    route.page === 'business' && route.divisionId
      ? content.business.divisions.find((d) => d.id === route.divisionId) || null
      : null;

  const activeArticle =
    route.page === 'news' && route.articleId
      ? content.news.articles.find((a) => a.id === route.articleId) || null
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1C211E]">
      <Navbar
        lang={lang}
        content={content}
        currentPage={navbarActivePage}
        onNavigate={navigateToPage}
        onToggleLanguage={toggleLanguage}
      />

      <main className="flex-1">
        {/* ===============================================================
            PAGE 01: HOME
            =============================================================== */}
        {route.page === 'home' && (
          <HomePage
            lang={lang}
            content={content}
            onNavigate={navigateToPage}
            onSelectDivision={(div) => openDivisionPage(div.id)}
            onOpenDossier={openProfilePage}
          />
        )}

        {/* ===============================================================
            PAGE 02: ABOUT US
            =============================================================== */}
        {route.page === 'about' && (
          <>
            <PageHeader lang={lang} pageId="about" onNavigate={navigateToPage} />

            <section className="py-16 lg:py-24 bg-white border-b border-[#E5E3DC]">
              <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
                      {content.about.kicker}
                    </p>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.15] tracking-tight text-[#1C211E] mb-6">
                      {content.about.title}
                    </h2>
                    <p className="text-base sm:text-lg text-[#5A635E] leading-relaxed mb-4">
                      {content.about.p1}
                    </p>
                    <p className="text-base text-[#5A635E] leading-relaxed mb-8">
                      {content.about.p2}
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={openProfilePage}
                        className="min-h-[44px] inline-flex items-center gap-2.5 bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors cursor-pointer"
                      >
                        <span>{content.about.cta}</span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="h-full rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#F7F6F2] flex flex-col">
                      <div className="flex-1 min-h-[340px] sm:min-h-[400px] overflow-hidden bg-[#133126]">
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

                <div className="mt-16 pt-12 border-t border-[#E5E3DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {content.about.capabilities.map((cap) => (
                    <div
                      key={cap.title}
                      className="p-6 rounded-xl bg-[#F7F6F2] border border-[#E5E3DC]"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#1E4939] flex items-center justify-center mb-5">
                        {renderCapabilityIcon(cap.iconKey)}
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#1C211E] mb-2">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-[#5A635E] leading-relaxed">{cap.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Quality & Operational Standards */}
            <section className="py-16 lg:py-24 bg-[#F7F6F2] border-b border-[#E5E3DC]">
              <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
                  <div className="lg:col-span-6 order-2 lg:order-1">
                    <div className="h-full min-h-[380px] sm:min-h-[460px] rounded-2xl overflow-hidden border border-[#E5E3DC] bg-white">
                      <ResilientImage
                        src={ASSETS.images.qualityLab}
                        alt="ARDIN GHALLEH grain and flour quality control analytical laboratory"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
                    <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
                      {content.quality.kicker}
                    </p>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-[#1C211E] mb-5">
                      {content.quality.title}
                    </h2>
                    <p className="text-base text-[#5A635E] leading-relaxed mb-8">
                      {content.quality.intro}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {content.quality.pillars.map((pillar) => (
                        <div
                          key={pillar.index}
                          className="p-6 rounded-xl bg-white border border-[#E5E3DC]"
                        >
                          <div className="text-xs font-mono tabular-nums font-semibold text-[#C59B57] mb-2">
                            {pillar.index}
                          </div>
                          <h3 className="font-display font-bold text-base sm:text-lg text-[#1C211E] mb-2">
                            {pillar.title}
                          </h3>
                          <p className="text-sm text-[#5A635E] leading-relaxed">{pillar.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Corporate Profile Banner */}
            <section className="py-16 lg:py-20 bg-white">
              <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
                <div className="bg-[#1E4939] text-white rounded-2xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                  <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                    <p className="text-xs font-semibold tracking-wider text-[#D8B478] mb-4">
                      {content.profile.kicker}
                    </p>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-white mb-5">
                      {content.profile.title}
                    </h2>
                    <p className="text-base text-white/85 leading-relaxed mb-8 max-w-2xl">
                      {content.profile.desc}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={openProfilePage}
                        className="min-h-[44px] bg-[#C59B57] hover:bg-[#D8B478] text-[#133126] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                      >
                        <span>{content.profile.ctaDossier}</span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleInquireCategory('corporate')}
                        className="min-h-[44px] border border-white/35 hover:border-white hover:bg-white/10 text-white font-medium text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
                      >
                        {content.profile.ctaBriefing}
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#133126]">
                    <ResilientImage
                      src={ASSETS.images.flourMilling}
                      alt="ARDIN GHALLEH industrial food processing facility"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#133126]/35" />
                    <div className="absolute bottom-6 end-6 bg-[#133126]/85 backdrop-blur-xs border border-white/15 rounded-xl p-4">
                      <img
                        src={ASSETS.logos.markOnDark}
                        alt={content.brand.name}
                        referrerPolicy="no-referrer"
                        className="h-10 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ===============================================================
            PAGE 02B: CORPORATE PROFILE (FULL SEPARATE PAGE)
            =============================================================== */}
        {route.page === 'corporate-profile' && (
          <CorporateProfilePage
            lang={lang}
            content={content}
            onNavigate={navigateToPage}
            onOpenDivision={openDivisionPage}
            onRequestBriefing={() => handleInquireCategory('corporate')}
          />
        )}

        {/* ===============================================================
            PAGE 03: BUSINESS AREAS (INDEX OR FULL DIVISION DETAIL PAGE)
            =============================================================== */}
        {route.page === 'business' &&
          (activeDivision ? (
            <DivisionDetailPage
              lang={lang}
              content={content}
              division={activeDivision}
              onNavigate={navigateToPage}
              onOpenDivision={openDivisionPage}
              onInquire={handleInquireCategory}
            />
          ) : (
            <>
              <PageHeader lang={lang} pageId="business" onNavigate={navigateToPage} />
              <DivisionBentoSection
                lang={lang}
                content={content}
                onSelectDivision={(div) => openDivisionPage(div.id)}
              />
            </>
          ))}

        {/* ===============================================================
            PAGE 04: INFRASTRUCTURE
            =============================================================== */}
        {route.page === 'infrastructure' && (
          <>
            <PageHeader lang={lang} pageId="infrastructure" onNavigate={navigateToPage} />
            <InfrastructureSection
              lang={lang}
              content={content}
              onOpenDivision={openDivisionPage}
              onNavigate={navigateToPage}
            />
          </>
        )}

        {/* ===============================================================
            PAGE 05: PRODUCTS & SERVICES
            =============================================================== */}
        {route.page === 'products' && (
          <>
            <PageHeader lang={lang} pageId="products" onNavigate={navigateToPage} />
            <ValueChainSection content={content} />

            {/* Commercial Products & Services Catalog */}
            <section className="py-16 lg:py-24 bg-[#F7F6F2]">
              <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
                <div className="max-w-2xl mb-12">
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1C211E] tracking-tight mb-4">
                    {pageData.productsCatalogTitle}
                  </h2>
                  <p className="text-base text-[#5A635E] leading-relaxed">
                    {pageData.productsCatalogSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                  {pageData.productOfferings.map((offering) => (
                    <div
                      key={offering.index}
                      className="bg-white border border-[#E5E3DC] rounded-2xl p-8 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#5A635E] mb-4">
                          <span className="font-mono tabular-nums text-[#C59B57] font-semibold">
                            {offering.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{offering.category}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-[#1C211E] mb-3">
                          {offering.title}
                        </h3>
                        <p className="text-sm text-[#5A635E] leading-relaxed mb-6">
                          {offering.description}
                        </p>

                        <ul className="space-y-3 mb-8">
                          {offering.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#1C211E]"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-[#C59B57] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-5 border-t border-[#E5E3DC]">
                        <button
                          type="button"
                          onClick={() => handleInquireCategory(offering.divisionId)}
                          className="min-h-[44px] w-full bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>{offering.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ===============================================================
            PAGE 06: NEWS & INSIGHTS (INDEX OR FULL ARTICLE PAGE)
            =============================================================== */}
        {route.page === 'news' &&
          (activeArticle ? (
            <ArticleDetailPage
              lang={lang}
              content={content}
              article={activeArticle}
              onNavigate={navigateToPage}
              onOpenArticle={openArticlePage}
            />
          ) : (
            <>
              <PageHeader lang={lang} pageId="news" onNavigate={navigateToPage} />

              <section className="py-16 lg:py-24 bg-[#F7F6F2]">
                <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-2">
                        {content.news.kicker}
                      </p>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C211E]">
                        {content.news.title}
                      </h2>
                    </div>

                    {/* Category Filter */}
                    <div
                      className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E5E3DC]/70 rounded-xl self-start"
                      role="tablist"
                      aria-label="Filter articles by category"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={newsCategoryFilter === 'all'}
                        onClick={() => setNewsCategoryFilter('all')}
                        className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          newsCategoryFilter === 'all'
                            ? 'bg-white text-[#1E4939] shadow-xs'
                            : 'text-[#5A635E] hover:text-[#1C211E]'
                        }`}
                      >
                        {lang === 'en' ? 'All Insights' : 'همه مطالب'}
                      </button>
                      {newsCategories.map((cat) => {
                        const active = newsCategoryFilter === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setNewsCategoryFilter(cat)}
                            className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-white text-[#1E4939] shadow-xs'
                                : 'text-[#5A635E] hover:text-[#1C211E]'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                    {filteredArticles.map((article) => (
                      <article
                        key={article.id}
                        className="group bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-56 overflow-hidden bg-[#133126]">
                            <ResilientImage
                              src={article.image}
                              alt={article.imageAlt}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="p-7">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A635E] mb-3">
                              <span className="font-semibold text-[#1E4939]">
                                {article.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{article.date}</span>
                              <span aria-hidden="true">·</span>
                              <span>{article.readTime}</span>
                            </div>
                            <h3 className="font-display font-bold text-xl text-[#1C211E] mb-3 group-hover:text-[#1E4939] transition-colors leading-snug">
                              {article.title}
                            </h3>
                            <p className="text-sm text-[#5A635E] leading-relaxed">
                              {article.excerpt}
                            </p>
                          </div>
                        </div>
                        <div className="px-7 pb-7 pt-4 border-t border-[#E5E3DC]">
                          <button
                            type="button"
                            onClick={() => openArticlePage(article.id)}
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
          ))}

        {/* ===============================================================
            PAGE 07: CONTACT
            =============================================================== */}
        {route.page === 'contact' && (
          <>
            <PageHeader lang={lang} pageId="contact" onNavigate={navigateToPage} />
            <ContactSection content={content} selectedCategory={inquiryCategory} />
          </>
        )}
      </main>

      <Footer
        lang={lang}
        content={content}
        onNavigate={navigateToPage}
        onOpenDivision={openDivisionPage}
        onToggleLanguage={toggleLanguage}
      />
    </div>
  );
}
