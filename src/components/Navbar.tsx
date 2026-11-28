import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Beranda', to: '/' },
  { label: 'Layanan', to: '/layanan' },
  { label: 'Portofolio', to: '/portofolio' },
  { label: 'Pricelist', to: '/pricelist' },
  { label: 'FAQ', to: '/faq' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-blue-100/80 shadow-sm shadow-blue-950/5 py-2.5'
          : 'bg-white/55 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Official Afterhours Wordmark Logo */}
        <Link to="/" className="flex items-center group" aria-label="Afterhours Studio">
          <img
            src="/assets/logo-wordmark.png"
            alt="Afterhours Studio"
            className="h-7 sm:h-8 w-auto object-contain group-hover:opacity-85 transition-opacity"
          />
        </Link>

        {/* Desktop Nav — Multi-page Links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm transition-colors ${
                  isActive
                    ? 'text-blue-600 font-bold'
                    : 'text-slate-600 font-medium hover:text-blue-600'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Single Blue Primary CTA: Konsultasi (Direct to WhatsApp) */}
        <div className="hidden md:flex items-center">
          <a
            href={CONTACT_INFO.getWhatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2 text-sm font-semibold text-white px-5 py-2.5 rounded-full"
          >
            Konsultasi
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl bg-white/85 border border-blue-100 text-slate-700"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mt-3 mx-5 p-4 rounded-2xl glass-card flex flex-col gap-1.5">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-bold'
                    : 'text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={CONTACT_INFO.getWhatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-2 w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-white px-5 py-3 rounded-xl"
          >
            Konsultasi
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
};
