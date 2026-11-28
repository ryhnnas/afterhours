import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Layers,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  CLIENT_PROJECTS,
  CONTACT_INFO,
  HERO_STATS,
  TEAM_INITIALS,
} from '../data/siteData';
import { HeroGlassVisual } from '../components/HeroGlassVisual';
import { CtaSection } from '../components/CtaSection';

export const HomePage: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient Sweeping Diagonal Light Ribbons (Design 1 Nexora Signature) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[36%] w-[420px] h-[920px] rotate-[28deg] bg-gradient-to-b from-blue-200/45 via-sky-100/30 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[540px] -left-36 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-blue-200/40 via-indigo-100/25 to-transparent blur-3xl"
      />

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 z-10"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600/90 mb-4">
                Dibangun untuk Pertumbuhan Digital
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 leading-[1.06]">
                Website &amp; aplikasi untuk{' '}
                <span className="text-blue-600">progres nyata</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-md">
                Afterhours membantu bisnis dan organisasi merancang, membangun,
                dan meluncurkan produk digital modern—dari landing page, sistem
                reservasi, kasir POS, hingga dashboard operasional.
              </p>

              {/* Single Primary CTA (Konsultasi -> WA) + Pricelist */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={CONTACT_INFO.getWhatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white"
                >
                  Konsultasi
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/pricelist"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-700 bg-white/90 hover:bg-white border border-slate-200/90 shadow-sm transition-all"
                >
                  <Tag className="w-4 h-4 text-blue-600" />
                  Cek Pricelist
                </Link>
              </div>

              {/* Team Initials Row (SY, IC, AK, RE) */}
              <div className="mt-9 flex items-center gap-3.5">
                <div className="flex -space-x-2.5">
                  {TEAM_INITIALS.map((initials, idx) => (
                    <div
                      key={initials}
                      className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-bold text-white shadow-sm ${
                        idx % 2 === 0
                          ? 'bg-gradient-to-br from-blue-600 to-sky-400'
                          : 'bg-gradient-to-br from-slate-800 to-slate-600'
                      }`}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 leading-snug">
                  Dikerjakan langsung oleh{' '}
                  <span className="font-semibold text-slate-700">
                    tim inti Afterhours Studio
                  </span>
                </p>
              </div>
            </motion.div>

            {/* Center 3D Glass Visual Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5 relative flex items-center justify-center lg:-mx-4"
            >
              <HeroGlassVisual />
            </motion.div>

            {/* Right Stats Rail */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-5 lg:border-l lg:border-blue-100/90 lg:pl-7"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}

              <div className="hidden lg:flex items-center gap-2.5 pt-3 border-t border-blue-100/80 text-slate-400">
                <Globe className="w-7 h-7 stroke-[1.3] text-blue-400/80 shrink-0" />
                <span className="text-[11px] leading-tight text-slate-500">
                  Solusi digital siap skala.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== QUICK PAGE NAVIGATION STRIP ==================== */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/layanan"
              className="glass-card rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1 transition-all group"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Layanan &amp; Alur Kerja
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Website, aplikasi web, UI/UX design, mobile PWA, hingga otomasi
                  AI dari konsep sampai tayang.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                Jelajahi Layanan
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/portofolio"
              className="glass-card rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1 transition-all group"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Layers className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Portofolio Klien
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Lihat hasil nyata kami: Booking Engine Glamping, Dashboard
                  M-Crew, dan sistem kasir Nexera POS.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                Lihat Portofolio
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/pricelist"
              className="glass-card rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1 transition-all group"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Tag className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Pricelist &amp; Paket Investasi
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Estimasi transparan untuk Hospitality, Web Portofolio/Company
                  Profile, Sistem POS.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                Buka Pricelist
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== COMPACT FEATURED PROJECTS PREVIEW ==================== */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 mb-2">
                / Karya Pilihan
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Proyek nyata yang sudah kami bangun
              </h2>
            </div>
            <Link
              to="/portofolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Lihat detail semua proyek
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_PROJECTS.map((project) => (
              <Link
                key={project.id}
                to={`/portofolio?project=${project.id}`}
                className="glass-card rounded-3xl overflow-hidden hover:-translate-y-1 transition-all group flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-slate-100 relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-blue-700">
                    {project.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {project.client}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                    Lihat studi kasus
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA SECTION (TERPISAH DARI FOOTER) ==================== */}
      <CtaSection />
    </div>
  );
};
