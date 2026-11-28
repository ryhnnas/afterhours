import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { CONTACT_INFO, PRICELIST_CATEGORIES } from '../data/siteData';
import { CtaSection } from '../components/CtaSection';

export const PricelistPage: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    PRICELIST_CATEGORIES[0].id
  );

  const activeCategory =
    PRICELIST_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    PRICELIST_CATEGORIES[0];

  return (
    <div className="relative overflow-hidden pt-28 lg:pt-36">
      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Header */}
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 mb-3">
              / Paket Penawaran Investasi
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Pricelist transparan sesuai{' '}
              <span className="text-blue-600">skala bisnis Anda</span>
            </h1>
            <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              Pilih kategori proyek di bawah untuk melihat estimasi investasi.
              Semua paket fleksibel dan bisa disesuaikan dengan fitur yang Anda
              butuhkan.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {PRICELIST_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                      : 'bg-white/85 text-slate-600 hover:text-blue-600 border border-blue-100'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Category Description */}
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mb-8">
              {activeCategory.description}
            </p>

            {/* 3 Tier Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {activeCategory.tiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`rounded-[28px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-2xl shadow-blue-600/25 lg:-translate-y-2'
                      : 'glass-card text-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2
                        className={`text-xl font-extrabold tracking-tight ${
                          tier.popular ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {tier.name}
                      </h2>
                      {tier.popular && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold text-white">
                          <Sparkles className="w-3 h-3" />
                          Populer
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        tier.popular ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {tier.subtitle}
                    </p>

                    <div className="mt-6 pb-6 border-b border-current/10">
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-wider ${
                          tier.popular ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        Estimasi Investasi
                      </p>
                      <p
                        className={`mt-1 text-3xl sm:text-[34px] font-extrabold tracking-tight ${
                          tier.popular ? 'text-white' : 'text-blue-600'
                        }`}
                      >
                        {tier.price}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-sm leading-snug ${
                            tier.popular ? 'text-blue-50' : 'text-slate-600'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              tier.popular ? 'text-sky-300' : 'text-blue-600'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={CONTACT_INFO.getWhatsappUrl(
                      `Halo Afterhours, saya tertarik dengan ${tier.name} (${activeCategory.label} - ${tier.price}). Boleh konsultasi lebih lanjut?`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-sm font-semibold transition-all ${
                      tier.popular
                        ? 'bg-white text-blue-700 hover:bg-blue-50 shadow-lg'
                        : 'btn-primary text-white'
                    }`}
                  >
                    Konsultasi Paket Ini
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>

            {/* Category Footnote */}
            {activeCategory.note && (
              <div className="mt-8 glass-card rounded-2xl px-5 py-4 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-600">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5 sm:mt-0" />
                <p>
                  <span className="font-semibold text-slate-800">Catatan:</span>{' '}
                  {activeCategory.note}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
};
