import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Palette,
  Rocket,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { SERVICES, WORK_PROCESS, type ServiceItem } from '../data/siteData';
import { CtaSection } from '../components/CtaSection';

const SERVICE_ICONS: Record<ServiceItem['icon'], React.ReactNode> = {
  globe: <Globe className="w-5 h-5" />,
  palette: <Palette className="w-5 h-5" />,
  smartphone: <Smartphone className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  rocket: <Rocket className="w-5 h-5" />,
};

export const ServicesPage: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-28 lg:pt-36">
      {/* Section 01 & 02: Pendekatan + Layanan */}
      <section className="pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Organic Full-Bleed Blue Glass Fold */}
            <div className="lg:col-span-4 relative flex items-stretch lg:-ml-16">
              <div
                className="glass-blue-shard w-full rounded-[32px] lg:rounded-l-none lg:rounded-tr-[56px] lg:rounded-br-[28px] p-8 sm:p-10 lg:pl-16 flex flex-col justify-between relative overflow-hidden"
                style={{
                  clipPath: 'polygon(0 0, 100% 4%, 92% 100%, 0 96%)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-14 -top-14 w-56 h-56 rounded-full bg-white/40 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -left-10 -bottom-12 w-52 h-52 rounded-full bg-blue-600/20 blur-2xl"
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-950/70 mb-5">
                    <span>/</span>
                    <span>01 &middot; Pendekatan Kami</span>
                  </div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    Cara lebih cerdas bangun produk digital
                  </h1>
                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                    Mulai dari riset kebutuhan, sistem desain yang konsisten, hingga
                    pengembangan kode yang bersih dan mudah dikembangkan bersama tim
                    Anda.
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/60">
                  <Link
                    to="/pricelist"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors"
                  >
                    Cek estimasi pricelist
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Services Cards Grid */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-4 px-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  / 02 &middot; Layanan Utama
                </span>
                <span className="text-xs text-slate-500">
                  End-to-end design &amp; engineering
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200 group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          {SERVICE_ICONS[service.icon]}
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50/90 text-blue-700">
                          {service.tag}
                        </span>
                      </div>
                      <h2 className="text-base font-bold text-slate-900">
                        {service.title}
                      </h2>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>

                    <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs text-slate-500"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alur Kerja */}
      <section className="py-16 lg:py-24 nexora-bg-ribbon">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 mb-3">
              <span>/</span>
              <span>03 &middot; Alur Kerja</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Terstruktur dari konsep hingga{' '}
              <span className="text-blue-600">siap tayang</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORK_PROCESS.map((item) => (
              <div
                key={item.step}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-extrabold tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
};
