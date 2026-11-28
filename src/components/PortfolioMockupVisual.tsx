import React from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  QrCode,
  Receipt,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

interface PortfolioMockupVisualProps {
  projectId: string;
}

const PROJECT_SCREENSHOTS: Record<
  string,
  { src: string; alt: string; url: string }
> = {
  glamping: {
    src: '/assets/projects/proyek_glamping.png',
    alt: 'Tampilan Website & Booking Engine Glamping',
    url: 'glamping.afterhours.id',
  },
  mcrew: {
    src: '/assets/projects/proyek_mcrew.png',
    alt: 'Tampilan Dashboard M-Crew Organization',
    url: 'app.m-crew.id/dashboard',
  },
  nexera: {
    src: '/assets/projects/proyek_POS.png',
    alt: 'Tampilan Aplikasi Kasir Nexera POS',
    url: 'pos.nexera.id/kasir',
  },
};

/**
 * Seamless translucent glass showcase displaying the real client project
 * screenshots from "Proyek Client".
 */
export const PortfolioMockupVisual: React.FC<PortfolioMockupVisualProps> = ({
  projectId,
}) => {
  const isGlamping = projectId === 'glamping';
  const isMcrew = projectId === 'mcrew';
  const preview = PROJECT_SCREENSHOTS[projectId] ?? PROJECT_SCREENSHOTS.glamping;

  return (
    <div className="relative w-full py-6 sm:py-10 flex items-center justify-center">
      {/* Sweeping Diagonal Frosted Blue Light Beam Behind Device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-1/2 -translate-y-1/2 h-56 -rotate-12 rounded-full bg-gradient-to-r from-blue-200/50 via-sky-200/60 to-indigo-100/30 blur-2xl"
      />

      {/* Main Floating Tilted Translucent Glass Frame */}
      <motion.div
        key={projectId}
        initial={{ opacity: 0, y: 14, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-[560px] rounded-[28px] p-2.5 bg-white/60 backdrop-blur-xl border border-white/95 shadow-[0_28px_70px_-20px_rgba(37,99,235,0.28)]"
      >
        <div className="rounded-[20px] overflow-hidden bg-white border border-blue-100/80">
          {/* Minimal Browser Top Bar */}
          <div className="px-4 py-2.5 bg-slate-50/90 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            </div>
            <div className="px-3 py-1 rounded-full bg-white border border-slate-200/80 text-[10px] font-medium text-slate-500">
              {preview.url}
            </div>
            <div className="w-8" />
          </div>

          {/* Real Client Project Screenshot */}
          <div className="bg-slate-50">
            <img
              src={preview.src}
              alt={preview.alt}
              className="w-full h-auto max-h-[340px] object-cover object-top"
            />
          </div>
        </div>
      </motion.div>

      {/* Floating Frosted Glass Pill — Top Left */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex items-center gap-2.5 glass-card rounded-2xl px-4 py-2.5 absolute top-2 left-0 z-20"
      >
        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/30">
          {isGlamping ? (
            <Sparkles className="w-4 h-4" />
          ) : isMcrew ? (
            <QrCode className="w-4 h-4" />
          ) : (
            <Receipt className="w-4 h-4" />
          )}
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900">
            {isGlamping
              ? 'Booking 4 Langkah'
              : isMcrew
                ? 'Scan QR Real-time'
                : 'Kasir & Open Bill'}
          </p>
          <p className="text-[11px] text-slate-500">
            {isGlamping
              ? 'Reservasi online mandiri'
              : isMcrew
                ? 'Langsung dari browser'
                : 'Cetak struk & QRIS'}
          </p>
        </div>
      </motion.div>

      {/* Floating Frosted Glass Pill — Bottom Right */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex items-center gap-2.5 glass-card rounded-2xl px-4 py-2.5 absolute bottom-2 right-0 z-20"
      >
        <div className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-sm shadow-sky-500/30">
          {isGlamping ? (
            <Zap className="w-4 h-4" />
          ) : isMcrew ? (
            <ShieldCheck className="w-4 h-4" />
          ) : (
            <CreditCard className="w-4 h-4" />
          )}
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900">
            {isGlamping
              ? '100% Mobile Ready'
              : isMcrew
                ? 'Multi-Role RBAC'
                : 'AI Analytics'}
          </p>
          <p className="text-[11px] text-slate-500">
            {isGlamping
              ? 'Cepat & responsif'
              : isMcrew
                ? 'Terpusat & aman'
                : 'Cash drawer & laporan'}
          </p>
        </div>
      </motion.div>
    </div>
  );
};
