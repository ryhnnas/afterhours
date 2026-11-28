import React from 'react';
import { motion } from 'framer-motion';

/**
 * True transparent 3D layered frosted glass & ceramic slabs (Design 1 Nexora style).
 * Zero opaque JPEG box — every pane is genuinely translucent and blends directly
 * with the page's diagonal blue light ribbon and background.
 */
export const HeroGlassVisual: React.FC = () => {
  return (
    <div
      className="relative w-full max-w-[540px] h-[380px] sm:h-[440px] lg:h-[490px] flex items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Sweeping Soft Blue Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/25 via-sky-300/25 to-white/0 blur-3xl"
      />

      {/* Handwritten Annotation ("Ide jadi produk" + curved arrow) */}
      <div className="hidden sm:flex flex-col items-start absolute top-6 left-0 z-30 pointer-events-none">
        <span className="font-hand text-2xl sm:text-[26px] text-blue-600 leading-none -rotate-6">
          Ide jadi produk
        </span>
        <svg
          className="w-14 h-9 text-blue-500 mt-1 ml-6"
          viewBox="0 0 64 42"
          fill="none"
        >
          <path
            d="M4 6 C 18 28, 38 30, 56 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M48 17 L 58 24 L 49 32"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* 3D Isometric Glass Stack */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[320px] sm:w-[390px] h-[320px] sm:h-[380px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Slab 1 (Back-most pale frosted ceramic sheet) */}
        <div
          className="absolute top-[18%] left-[4%] w-[180px] sm:w-[215px] h-[230px] sm:h-[265px] rounded-[28px]"
          style={{
            transform: 'rotateZ(-24deg) rotateX(18deg) rotateY(-22deg)',
            background:
              'linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(219,234,254,0.65) 60%, rgba(191,219,254,0.45) 100%)',
            border: '1.5px solid rgba(255,255,255,0.95)',
            boxShadow:
              '-18px 28px 45px -12px rgba(37, 99, 235, 0.16), inset 0 1px 2px rgba(255,255,255,0.95)',
            backdropFilter: 'blur(12px)',
          }}
        />

        {/* Slab 2 (Deep Cobalt Core Ceramic Plate — bottom-left glow) */}
        <div
          className="absolute top-[24%] left-[15%] w-[185px] sm:w-[220px] h-[235px] sm:h-[270px] rounded-[28px]"
          style={{
            transform: 'rotateZ(-24deg) rotateX(18deg) rotateY(-22deg)',
            background:
              'linear-gradient(150deg, rgba(147,197,253,0.72) 0%, rgba(59,130,246,0.82) 48%, rgba(37,99,235,0.92) 100%)',
            border: '1.5px solid rgba(191,219,254,0.9)',
            boxShadow:
              '-20px 32px 52px -12px rgba(37, 99, 235, 0.36), inset 1px 1px 4px rgba(255,255,255,0.65)',
          }}
        >
          {/* Subtle Inner Specular Highlight */}
          <div className="absolute inset-x-4 top-3 h-16 rounded-2xl bg-gradient-to-b from-white/35 to-transparent" />
        </div>

        {/* Slab 3 (Glossy White Ceramic Tile with Afterhours Brand Mark — Nexora Hero Centerpiece) */}
        <div
          className="absolute top-[6%] left-[26%] w-[185px] sm:w-[218px] h-[230px] sm:h-[268px] rounded-[28px] flex items-center justify-center"
          style={{
            transform: 'rotateZ(-22deg) rotateX(16deg) rotateY(-20deg)',
            background:
              'linear-gradient(145deg, rgba(255,255,255,0.96) 0%, rgba(235,244,255,0.86) 52%, rgba(191,219,254,0.78) 100%)',
            border: '1.5px solid rgba(255,255,255,0.98)',
            boxShadow:
              '-16px 26px 46px -10px rgba(30, 64, 175, 0.22), inset 0 2px 6px rgba(255,255,255,1)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Official Afterhours Monogram on Center Glossy Ceramic Slab */}
          <div className="p-3.5 rounded-2xl bg-white/85 border border-white shadow-sm">
            <img
              src="/assets/logo-monogram.png"
              alt="Afterhours Monogram"
              className="w-12 h-12 object-contain"
            />
          </div>
        </div>

        {/* Slab 4 (Electric Azure Translucent Glass Pane) */}
        <div
          className="absolute top-[19%] left-[38%] w-[178px] sm:w-[210px] h-[228px] sm:h-[262px] rounded-[26px]"
          style={{
            transform: 'rotateZ(-18deg) rotateX(15deg) rotateY(-18deg)',
            background:
              'linear-gradient(160deg, rgba(56,189,248,0.52) 0%, rgba(37,99,235,0.68) 55%, rgba(147,197,253,0.42) 100%)',
            border: '1.5px solid rgba(224,242,254,0.92)',
            boxShadow:
              '-14px 24px 44px -10px rgba(37, 99, 235, 0.3), inset 2px 0 8px rgba(255,255,255,0.55)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Crisp Glass Edge Refraction Line */}
          <div className="absolute left-0 inset-y-4 w-[3px] rounded-full bg-gradient-to-b from-white via-sky-100 to-transparent opacity-90" />
        </div>

        {/* Slab 5 (Front-most Frosted Mesh Grid Glass Pane — Signature Nexora Detail) */}
        <div
          className="absolute top-[10%] left-[48%] w-[180px] sm:w-[214px] h-[238px] sm:h-[275px] rounded-[28px] overflow-hidden"
          style={{
            transform: 'rotateZ(-14deg) rotateX(14deg) rotateY(-16deg)',
            background:
              'linear-gradient(155deg, rgba(255,255,255,0.52) 0%, rgba(219,234,254,0.34) 55%, rgba(147,197,253,0.4) 100%)',
            border: '1.5px solid rgba(255,255,255,0.88)',
            boxShadow:
              '-18px 28px 50px -14px rgba(37, 99, 235, 0.24), inset 1px 1px 3px rgba(255,255,255,0.95)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {/* Fine Architectural Grid Texture */}
          <div
            className="absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(59,130,246,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.22) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />
          {/* Top-right Specular Sheen */}
          <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/55 blur-xl" />
        </div>
      </motion.div>
    </div>
  );
};
