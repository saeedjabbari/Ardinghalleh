import { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Cog, Snowflake, Truck } from 'lucide-react';
import { ASSETS, DivisionId, Language, SiteContent } from '../data/content';
import { PageId } from '../data/pages';
import { ColdStorageSchematic } from './ColdStorageSchematic';
import { ResilientImage } from './ResilientImage';

interface InfrastructureSectionProps {
  lang: Language;
  content: SiteContent;
  onOpenDivision: (divisionId: DivisionId) => void;
  onNavigate: (page: PageId) => void;
}

const FACILITY_META: Record<
  string,
  { index: string; divisionId: DivisionId; image?: string; imageAltFa: string; imageAltEn: string }
> = {
  'silo-complex': {
    index: '01',
    divisionId: 'silos',
    image: ASSETS.images.siloTowers,
    imageAltFa: 'مجتمع سیلوهای صنعتی غلات و نوار نقاله‌های انتقال مکانیزه',
    imageAltEn: 'Industrial grain silo towers and enclosed overhead conveyor bridges',
  },
  'milling-hub': {
    index: '02',
    divisionId: 'milling',
    image: ASSETS.images.flourMilling,
    imageAltFa: 'خطوط تمام‌اتوماتیک آسیابانی آرد صنعتی و سمولینا',
    imageAltEn: 'Automated roller-milling and industrial food processing lines',
  },
  'cold-chain': {
    index: '03',
    divisionId: 'coldstorage',
    imageAltFa: 'شماتیک سالن‌های سردخانه چنددمایی و زنجیره سرد',
    imageAltEn: 'Multi-temperature cold storage and warehousing architecture',
  },
  'export-hub': {
    index: '04',
    divisionId: 'terminals',
    image: ASSETS.images.exportTerminal,
    imageAltFa: 'پایانه صادراتی غلات با اتصال مستقیم ریلی و جاده‌ای',
    imageAltEn: 'Multimodal bulk grain export terminal with rail spurs and gantry handling',
  },
};

export function InfrastructureSection({
  lang,
  content,
  onOpenDivision,
  onNavigate,
}: InfrastructureSectionProps) {
  const [activeTabId, setActiveTabId] = useState(content.infrastructure.facilities[0].id);

  const activeFacility =
    content.infrastructure.facilities.find((f) => f.id === activeTabId) ||
    content.infrastructure.facilities[0];

  const activeMeta = FACILITY_META[activeFacility.id] || FACILITY_META['silo-complex'];
  const kpis = content.infrastructure.kpis;
  const anchorKpi = kpis[0];
  const millingKpi = kpis[1];
  const coldKpi = kpis[2];
  const hubKpi = kpis[3];

  const uiText =
    lang === 'fa'
      ? {
          anchorBadge: 'ظرفیت محوری شبکه',
          divisionCta: 'مشاهده پرونده کامل این بخش',
          inquiryCta: 'استعلام مهندسی و ظرفیت',
          corridorKicker: 'آمادگی شبکه و زنجیره تأمین',
          corridorTitle: 'اتصال مستقیم زیرساخت‌ها به بازارهای صنعتی و صادراتی',
          corridorDesc:
            'ترکیب سیلوهای پرظرفیت، کارخانجات فرآوری، زنجیره سرد و خطوط ریلی اختصاصی این امکان را فراهم می‌کند که کالاهای فله و محصولات بسته‌بندی بدون گسست میان بخش‌ها جابه‌جا شوند.',
          corridorCtaPrimary: 'مشاهده زنجیره ارزش و محصولات',
          corridorCtaSecondary: 'ارتباط با واحد لجستیک',
          corridorStats: [
            { value: '۲۴/۷', label: 'پایش آنلاین دما و موجودی' },
            { value: 'ریل + جاده', label: 'حمل‌ونقل ترکیبی مستقیم' },
            { value: 'ISO 22000', label: 'تضمین استاندارد ایمنی غذا' },
          ],
        }
      : {
          anchorBadge: 'Flagship Storage Footprint',
          divisionCta: 'Explore Full Division Specs',
          inquiryCta: 'Request Capacity Inquiry',
          corridorKicker: 'Network Readiness & Integration',
          corridorTitle: 'Direct Physical Links From Inland Silos to Export Corridors',
          corridorDesc:
            'Synchronizing high-capacity silos, automated flour mills, multi-zone cold storage, and dedicated rail spurs eliminates double-handling across domestic and export supply chains.',
          corridorCtaPrimary: 'Explore Value Chain & Products',
          corridorCtaSecondary: 'Contact Logistics Desk',
          corridorStats: [
            { value: '24/7', label: 'Thermal & WMS Telemetry' },
            { value: 'Rail + Road', label: 'Direct Intermodal Spurs' },
            { value: 'ISO 22000', label: 'Certified Food Safety' },
          ],
        };

  return (
    <div id="infrastructure">
      {/* =====================================================================
          BAND 1: ASYMMETRIC SCALE & CAPACITY BENTO (HIGH-CONTRAST LIGHT CANVAS)
          ===================================================================== */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
                {content.infrastructure.kicker}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-tight text-[#1C211E]">
                {content.infrastructure.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed max-w-xl">
              {content.infrastructure.subtitle}
            </p>
          </div>

          {/* 12-Col Asymmetric Engineering Matrix: Dark Forest + Photography + Warm Stone + Burnished Gold + Crisp White */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* KPI 0: Dominant Anchor Card with Architectural Silo Image */}
            {anchorKpi && (
              <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-[#133126] text-white grid grid-cols-1 sm:grid-cols-12 border border-[#133126]">
                <div className="sm:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#D8B478] font-medium mb-6">
                      <span className="font-mono tabular-nums font-semibold">
                        {lang === 'fa' ? '۰۱' : '01'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{uiText.anchorBadge}</span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2.5 mb-3">
                      <span className="font-display font-bold text-5xl sm:text-[54px] leading-none text-white tabular-nums tracking-tight">
                        {anchorKpi.value}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#D8B478]">
                        {anchorKpi.unit}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                      {anchorKpi.label}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed pt-5 border-t border-white/15">
                    {anchorKpi.note}
                  </p>
                </div>

                <div className="sm:col-span-5 relative min-h-[220px] sm:min-h-full bg-[#1E4939]">
                  <ResilientImage
                    src={ASSETS.images.heroSilos}
                    alt={anchorKpi.label}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-[#133126]/20" />
                </div>
              </div>
            )}

            {/* KPIs 1, 2, 3: Nested Asymmetric Contrast Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* KPI 1: Wide Warm Stone Card */}
              {millingKpi && (
                <div className="sm:col-span-2 p-7 sm:p-8 rounded-2xl bg-[#F7F6F2] border border-[#E5E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-display font-bold text-4xl sm:text-[42px] leading-none text-[#1E4939] tabular-nums tracking-tight">
                        {millingKpi.value}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#C59B57]">
                        {millingKpi.unit}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#1C211E] mb-1.5">
                      {millingKpi.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A635E] leading-relaxed max-w-md">
                      {millingKpi.note}
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-[#1E4939] text-[#C59B57] flex items-center justify-center shrink-0 self-start sm:self-center">
                    <Cog className="w-7 h-7" aria-hidden="true" />
                  </div>
                </div>
              )}

              {/* KPI 2: Rich Burnished Gold Contrast Card */}
              {coldKpi && (
                <div className="p-7 rounded-2xl bg-[#C59B57] text-[#133126] flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs font-mono tabular-nums font-semibold text-[#133126]/75">
                        {lang === 'fa' ? '۰۳' : '03'}
                      </span>
                      <Snowflake className="w-5 h-5 text-[#133126]/80" aria-hidden="true" />
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-display font-bold text-3xl sm:text-4xl leading-none text-[#133126] tabular-nums tracking-tight">
                        {coldKpi.value}
                      </span>
                      <span className="text-xs font-bold text-[#133126]/85">{coldKpi.unit}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#133126] leading-snug">
                      {coldKpi.label}
                    </h3>
                  </div>

                  <p className="text-xs text-[#133126]/85 leading-relaxed pt-4 border-t border-[#133126]/15">
                    {coldKpi.note}
                  </p>
                </div>
              )}

              {/* KPI 3: Crisp White Architectural Card with Dark Emerald Accent */}
              {hubKpi && (
                <div className="p-7 rounded-2xl bg-white border border-[#1E4939]/25 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs font-mono tabular-nums font-semibold text-[#C59B57]">
                        {lang === 'fa' ? '۰۴' : '04'}
                      </span>
                      <Building2 className="w-5 h-5 text-[#1E4939]" aria-hidden="true" />
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-display font-bold text-3xl sm:text-4xl leading-none text-[#1E4939] tabular-nums tracking-tight">
                        {hubKpi.value}
                      </span>
                      <span className="text-xs font-semibold text-[#C59B57]">{hubKpi.unit}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#1C211E] leading-snug">
                      {hubKpi.label}
                    </h3>
                  </div>

                  <p className="text-xs text-[#5A635E] leading-relaxed pt-4 border-t border-[#E5E3DC]">
                    {hubKpi.note}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 2: INTERACTIVE FACILITY EXPLORER (PHOTO + SCHEMATIC SPLIT)
          ===================================================================== */}
      <section className="py-16 lg:py-24 bg-[#F7F6F2] border-b border-[#E5E3DC]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-2">
                {lang === 'fa' ? 'بررسی مهندسی تأسیسات' : 'Facility Engineering Explorer'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#1C211E] tracking-tight">
                {lang === 'fa'
                  ? 'مشخصات فنی بخش‌های زیرساختی'
                  : 'Technical Capabilities by Facility Class'}
              </h2>
            </div>

            {/* High-Contrast Segmented Tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E5E3DC]/80 rounded-xl self-start lg:self-end"
              role="tablist"
              aria-label="Facility engineering capabilities"
            >
              {content.infrastructure.facilities.map((facility) => {
                const isActive = facility.id === activeFacility.id;
                return (
                  <button
                    key={facility.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(facility.id)}
                    className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1E4939] text-white shadow-xs'
                        : 'text-[#1C211E]/75 hover:text-[#1C211E] hover:bg-white/60'
                    }`}
                  >
                    {facility.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Facility Split Card */}
          <div className="bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Dynamic Visual Panel (Photo or Cold-Chain Schematic) */}
            <div className="lg:col-span-6 bg-[#133126] flex flex-col justify-between min-h-[340px] lg:min-h-[490px]">
              {activeFacility.id === 'cold-chain' ? (
                <ColdStorageSchematic
                  lang={lang}
                  className="flex-1 min-h-[340px] lg:min-h-[420px]"
                />
              ) : (
                <div className="relative flex-1 min-h-[300px] lg:min-h-[420px] overflow-hidden">
                  <ResilientImage
                    src={activeMeta.image || ASSETS.images.siloTowers}
                    alt={lang === 'fa' ? activeMeta.imageAltFa : activeMeta.imageAltEn}
                    className={`w-full h-full object-cover ${
                      activeFacility.id === 'export-hub' ? 'object-[75%_55%]' : 'object-center'
                    }`}
                  />
                </div>
              )}

              <div className="px-6 py-4 bg-[#133126] border-t border-white/15 flex items-center justify-between gap-4 text-xs text-white/85">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono tabular-nums text-[#D8B478] font-semibold shrink-0">
                    {activeMeta.index}
                  </span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="truncate">{activeFacility.label}</span>
                </div>
                <span className="font-mono text-[#D8B478] font-semibold shrink-0">
                  {content.brand.name}
                </span>
              </div>
            </div>

            {/* Structured Technical Breakdown */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#5A635E] mb-3">
                  <span className="font-mono tabular-nums text-[#C59B57] font-semibold">
                    {activeMeta.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeFacility.label}</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#1C211E] leading-snug mb-3">
                  {activeFacility.title}
                </h3>

                <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed mb-7">
                  {activeFacility.description}
                </p>

                {/* Metrics Table */}
                <div className="bg-[#F7F6F2] border border-[#E5E3DC] rounded-xl divide-y divide-[#E5E3DC] mb-7">
                  {activeFacility.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="px-5 py-3.5 flex items-center justify-between gap-4"
                    >
                      <span className="text-xs sm:text-sm text-[#5A635E]">{metric.label}</span>
                      <span className="text-xs sm:text-sm font-semibold font-mono tabular-nums text-[#1E4939]">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Engineering Highlights */}
                <ul className="space-y-3">
                  {activeFacility.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-sm text-[#1C211E]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#C59B57] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onOpenDivision(activeMeta.divisionId)}
                  className="min-h-[44px] bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>{uiText.divisionCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-h-[44px] text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{uiText.inquiryCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 3: MULTIMODAL CORRIDOR & LOGISTICS READINESS (DARK ARCHITECTURAL)
          ===================================================================== */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="bg-[#133126] text-white rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#D8B478] mb-3">
                  {uiText.corridorKicker}
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight mb-4">
                  {uiText.corridorTitle}
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  {uiText.corridorDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/15">
                {uiText.corridorStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display font-bold text-xl text-[#D8B478] tabular-nums mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/75">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="min-h-[44px] bg-[#C59B57] hover:bg-[#D8B478] text-[#133126] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>{uiText.corridorCtaPrimary}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-h-[44px] border border-white/35 hover:border-white hover:bg-white/10 text-white font-medium text-sm px-6 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Truck className="w-4 h-4 text-[#D8B478]" aria-hidden="true" />
                  <span>{uiText.corridorCtaSecondary}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#1E4939]">
              <ResilientImage
                src={ASSETS.images.exportTerminal}
                alt={
                  lang === 'fa'
                    ? 'شبکه ریلی و پایانه صادراتی آردین غله'
                    : 'ARDIN GHALLEH rail spur and export terminal infrastructure'
                }
                className="w-full h-full object-cover object-[75%_55%]"
              />
              <div className="absolute inset-0 infra-scrim opacity-75" />
              <div className="absolute bottom-6 end-6 bg-[#133126]/90 border border-white/15 rounded-xl p-4">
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
    </div>
  );
}
