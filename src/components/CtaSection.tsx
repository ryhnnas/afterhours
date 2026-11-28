import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

const WhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72a12.74 12.74 0 0 0 6.22 1.62h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.002 3.2Zm0 23.33h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.57 10.57 0 0 1-1.63-5.64c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.11a10.54 10.54 0 0 1 3.1 7.51c0 5.85-4.76 10.61-10.67 10.52Zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.08 1.3 3.29.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

export const CtaSection: React.FC = () => {
  return (
    <section
      id="kontak"
      className="relative overflow-hidden bg-gradient-to-b from-[#F7FAFF] via-[#EBF3FF]/75 to-[#E2EEFF]/80 border-t border-blue-100/70"
    >
      {/* Background Architectural Glass Image Blending Seamlessly */}
      <div className="hidden lg:block absolute inset-y-0 left-[34%] right-[20%] pointer-events-none">
        <img
          src="/assets/cta-glass-building.jpg"
          alt="Arsitektur kaca modern Afterhours"
          className="w-full h-full object-cover opacity-90 mix-blend-multiply seamless-arch-mask"
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-4">
              <span className="text-blue-400">/</span>
              <span>Siap Memulai?</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Wujudkan ide Anda jadi{' '}
              <span className="text-blue-600">produk nyata</span>
            </h2>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              Ceritakan kebutuhan website, aplikasi web, sistem POS, atau
              dashboard tim Anda. Konsultasi awal gratis tanpa komitmen.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.getWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white"
              >
                <WhatsAppLogo className="w-4 h-4" />
                Konsultasi via WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-slate-700 bg-white/90 hover:bg-white border border-blue-100 shadow-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-600" />
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>

          {/* Spacer for Center Glass Architecture Visual */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Floating Quick Info + Pricelist Card (No Reviews) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="glass-card rounded-2xl p-6 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                <Clock className="w-4 h-4" />
                <span>Respon Cepat &amp; Transparan</span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Konsultasi awal gratis tanpa komitmen</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Estimasi biaya &amp; timeline jelas di awal</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Garansi bug-fix &amp; panduan penggunaan</span>
                </li>
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/logo-favicon.png"
                  alt="Afterhours"
                  className="w-10 h-10 rounded-xl object-cover shadow-sm"
                />
                <div>
                  <p className="font-bold text-slate-900 text-sm">Afterhours Studio</p>
                  <p className="text-xs text-slate-500">
                    Cek estimasi harga &amp; paket
                  </p>
                </div>
              </div>
              <Link
                to="/pricelist"
                className="w-10 h-10 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Lihat Pricelist Afterhours"
              >
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
