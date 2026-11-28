import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../data/siteData';

const WhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72a12.74 12.74 0 0 0 6.22 1.62h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.002 3.2Zm0 23.33h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.57 10.57 0 0 1-1.63-5.64c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.11a10.54 10.54 0 0 1 3.1 7.51c0 5.85-4.76 10.61-10.67 10.52Zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.08 1.3 3.29.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

const EXPLORE_LINKS = [
  { label: 'Beranda', to: '/' },
  { label: 'Layanan', to: '/layanan' },
  { label: 'Portofolio', to: '/portofolio' },
  { label: 'Pricelist', to: '/pricelist' },
  { label: 'FAQ', to: '/faq' },
];

const SERVICE_LINKS = [
  { label: 'UI/UX Design', to: '/layanan' },
  { label: 'Website & Aplikasi Web', to: '/layanan' },
  { label: 'Aplikasi Mobile & PWA', to: '/layanan' },
  { label: 'Otomasi AI', to: '/layanan' },
  { label: 'Website Siap Pakai', to: '/pricelist' },
];

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="bg-white border-t border-slate-200/80 text-slate-600">
        {/* Main 3-Column Footer Area */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Brand & Gen-Z Copy */}
            <div className="md:col-span-6 lg:col-span-5">
              <Link to="/" className="inline-block" aria-label="Afterhours Studio">
                <img
                  src="/assets/logo-wordmark.png"
                  alt="Afterhours Studio"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </Link>

              <p className="mt-5 text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-md">
                Bikin ide liar kamu jadi website &amp; aplikasi yang{' '}
                <span className="text-slate-700 font-medium">sat-set</span>,
                estetik, dan siap ngebut. Dari landing page anti-boring sampai
                sistem kustom biar kerjaan tim makin{' '}
                <span className="text-slate-700 font-medium">chill</span>
                &mdash;kita gas bareng, bahkan sampai{' '}
                <span className="italic text-blue-600 font-medium">
                  after hours
                </span>
                .
              </p>

              {/* Inline Underlined Blue Links */}
              <div className="mt-7 flex flex-wrap items-center gap-6 text-sm font-medium">
                <a
                  href={CONTACT_INFO.getWhatsappUrl(
                    'Halo Afterhours, mau tanya-tanya soal bikin website/aplikasi dong!'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline underline-offset-4 decoration-blue-600/70 hover:text-blue-800 transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-blue-600 underline underline-offset-4 decoration-blue-600/70 hover:text-blue-800 transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline underline-offset-4 decoration-blue-600/70 hover:text-blue-800 transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>

            {/* Spacer on Desktop */}
            <div className="hidden lg:block lg:col-span-1" />

            {/* Middle Column: Explore */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-slate-950 mb-5">Explore</h3>
              <ul className="space-y-3.5 text-sm">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-slate-500 hover:text-blue-600 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Services */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-slate-950 mb-5">Services</h3>
              <ul className="space-y-3.5 text-sm">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-slate-500 hover:text-blue-600 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Centered Copyright Bar */}
        <div className="border-t border-slate-200/80 py-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Afterhours Studio. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Action Button (Official WhatsApp SVG Logo) */}
      <a
        href={CONTACT_INFO.getWhatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat via WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg shadow-emerald-600/30 flex items-center justify-center transition-transform hover:scale-105"
      >
        <WhatsAppLogo className="w-7 h-7" />
      </a>
    </>
  );
};
