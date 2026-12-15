import { useState } from 'react';
import { SiteContent } from '../data/content';

interface ValueChainSectionProps {
  content: SiteContent;
}

export function ValueChainSection({ content }: ValueChainSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const stages = content.valueChain.stages;
  const activeStage = stages[selectedIndex] || stages[0];

  return (
    <section id="value-chain" className="py-20 lg:py-28 bg-white border-b border-[#E5E3DC]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
            {content.valueChain.kicker}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight text-[#1C211E] mb-4">
            {content.valueChain.title}
          </h2>
          <p className="text-base sm:text-lg text-[#5A635E] leading-relaxed max-w-2xl">
            {content.valueChain.subtitle}
          </p>
        </div>

        {/* 6-Stage Interactive Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          {stages.map((stage, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`text-start p-6 rounded-xl border transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4939] ${
                  isSelected
                    ? 'bg-[#1E4939] text-white border-[#1E4939]'
                    : 'bg-[#F7F6F2] text-[#1C211E] border-[#E5E3DC] hover:border-[#1E4939]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`font-mono tabular-nums text-xs font-bold px-2.5 py-1 rounded-md ${
                        isSelected
                          ? 'bg-[#C59B57] text-[#133126]'
                          : 'bg-[#1E4939] text-white'
                      }`}
                    >
                      {stage.step}
                    </span>
                  </div>
                  <h3
                    className={`font-display font-bold text-base mb-2 ${
                      isSelected ? 'text-white' : 'text-[#1C211E]'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? 'text-white/85' : 'text-[#5A635E]'
                    }`}
                  >
                    {stage.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Input -> Process -> Output Breakdown */}
        <div className="bg-[#F7F6F2] border border-[#E5E3DC] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:border-e md:border-[#E5E3DC] md:pe-6">
            <div className="text-xs font-semibold text-[#1E4939] mb-2">
              {activeStage.step} · {content.valueChain.inputsLabel}
            </div>
            <p className="text-sm text-[#1C211E] leading-relaxed">{activeStage.inputs}</p>
          </div>
          <div className="md:border-e md:border-[#E5E3DC] md:pe-6">
            <div className="text-xs font-semibold text-[#1E4939] mb-2">
              {content.valueChain.processLabel}
            </div>
            <p className="text-sm text-[#1C211E] leading-relaxed">{activeStage.process}</p>
          </div>
          <div>
            <div className="text-xs font-semibold text-[#C59B57] mb-2">
              {content.valueChain.outputsLabel}
            </div>
            <p className="text-sm text-[#1C211E] font-medium leading-relaxed">
              {activeStage.outputs}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
