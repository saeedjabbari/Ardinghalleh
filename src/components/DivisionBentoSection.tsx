import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DivisionItem, Language, SiteContent } from '../data/content';
import { ResilientImage } from './ResilientImage';
import { ColdStorageSchematic } from './ColdStorageSchematic';

interface DivisionBentoSectionProps {
  lang: Language;
  content: SiteContent;
  onSelectDivision: (division: DivisionItem) => void;
}

type CategoryFilter = 'all' | 'storage' | 'processing' | 'logistics';

export function DivisionBentoSection({
  lang,
  content,
  onSelectDivision,
}: DivisionBentoSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const filters: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: content.business.filterAll },
    { id: 'storage', label: content.business.filterStorage },
    { id: 'processing', label: content.business.filterProcessing },
    { id: 'logistics', label: content.business.filterLogistics },
  ];

  const visibleDivisions =
    filter === 'all'
      ? content.business.divisions
      : content.business.divisions.filter((d) => d.category === filter);

  return (
    <section id="business" className="py-20 lg:py-28 bg-[#F7F6F2] border-b border-[#E5E3DC]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
              {content.business.kicker}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-[#1C211E]">
              {content.business.title}
            </h2>
            <p className="text-base text-[#5A635E] mt-4 leading-relaxed max-w-xl">
              {content.business.intro}
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E5E3DC]/70 rounded-xl self-start lg:self-end"
            role="tablist"
            aria-label="Filter business divisions"
          >
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#1E4939] shadow-xs'
                      : 'text-[#5A635E] hover:text-[#1C211E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          {visibleDivisions.map((division) => {
            const isAll = filter === 'all';
            let spanClass = 'lg:col-span-6';

            if (isAll) {
              if (division.id === 'silos') spanClass = 'lg:col-span-7';
              else if (division.id === 'milling') spanClass = 'lg:col-span-5';
              else if (division.id === 'logistics') spanClass = 'lg:col-span-12';
              else spanClass = 'lg:col-span-4';
            }

            const isHorizontal = isAll && division.id === 'logistics';

            if (isHorizontal) {
              return (
                <article
                  key={division.id}
                  className={`${spanClass} group bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch`}
                >
                  <div className="lg:col-span-5 overflow-hidden bg-[#133126] min-h-[260px]">
                    <ResilientImage
                      src={division.image || ''}
                      alt={division.imageAlt}
                      fallbackTitle={division.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-medium text-[#5A635E] mb-3 flex items-center gap-2">
                        <span className="font-mono tabular-nums text-[#C59B57] font-semibold">
                          {division.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{division.meta}</span>
                      </div>
                      <h3 className="font-display font-bold text-2xl text-[#1C211E] mb-3 group-hover:text-[#1E4939] transition-colors">
                        {division.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed max-w-2xl mb-6">
                        {division.summary}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E5E3DC] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectDivision(division)}
                        className="min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{content.business.exploreLabel}</span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                      </button>
                      <span className="text-xs font-mono tabular-nums text-[#5A635E] hidden sm:inline">
                        {division.specs[0]?.value}
                      </span>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={division.id}
                className={`${spanClass} group bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden flex flex-col justify-between`}
              >
                <div>
                  {division.id === 'coldstorage' ? (
                    <ColdStorageSchematic lang={lang} />
                  ) : (
                    <div
                      className={`overflow-hidden bg-[#133126] ${
                        division.featured && isAll ? 'h-72 sm:h-80' : 'h-60'
                      }`}
                    >
                      <ResilientImage
                        src={division.image || ''}
                        alt={division.imageAlt}
                        fallbackTitle={division.title}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          division.id === 'terminals' ? 'object-[75%_55%]' : 'object-center'
                        }`}
                      />
                    </div>
                  )}

                  <div className={division.featured && isAll ? 'p-8 lg:p-9' : 'p-7'}>
                    <div className="text-xs font-medium text-[#5A635E] mb-3 flex flex-wrap items-center gap-2">
                      <span className="font-mono tabular-nums text-[#C59B57] font-semibold">
                        {division.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {division.featured
                          ? `${content.business.primaryDivisionLabel} · ${division.meta}`
                          : division.meta}
                      </span>
                    </div>

                    <h3
                      className={`font-display font-bold text-[#1C211E] mb-3 group-hover:text-[#1E4939] transition-colors ${
                        division.featured && isAll ? 'text-2xl sm:text-3xl' : 'text-xl'
                      }`}
                    >
                      {division.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed">
                      {division.summary}
                    </p>
                  </div>
                </div>

                <div
                  className={`${
                    division.featured && isAll ? 'px-8 lg:px-9 pb-8' : 'px-7 pb-7'
                  } pt-4 border-t border-[#E5E3DC] flex items-center justify-between gap-4`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectDivision(division)}
                    className="min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-[#1E4939] hover:text-[#C59B57] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{content.business.exploreLabel}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                  <span className="text-xs font-mono tabular-nums text-[#5A635E] truncate max-w-[180px]">
                    {division.specs[1]?.value}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
