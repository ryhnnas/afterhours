import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { CtaSection } from '../components/CtaSection';

export const FaqPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-28 lg:pt-36">
      <section className="pb-20 lg:pb-28 bg-white/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-950 leading-tight">
                Pertanyaan umum<span className="text-blue-600">.</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-500 max-w-sm leading-relaxed">
                Jawaban singkat untuk pertanyaan yang paling sering ditanyakan
                sebelum memulai kerja sama dengan tim Afterhours.
              </p>
            </div>

            {/* Right Minimalist Bordered Accordion */}
            <div className="lg:col-span-7 border-t border-slate-200/90 divide-y divide-slate-200/90">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-6 text-left flex items-center justify-between gap-6 cursor-pointer group"
                    >
                      <span className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors text-base sm:text-[17px]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 group-hover:text-blue-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-blue-600' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
};
