import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CLIENT_PROJECTS } from '../data/siteData';
import { PortfolioMockupVisual } from '../components/PortfolioMockupVisual';
import { CtaSection } from '../components/CtaSection';

export const PortfolioPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('project') || CLIENT_PROJECTS[0].id;
  const [activeProjectId, setActiveProjectId] = useState<string>(initialId);

  useEffect(() => {
    const paramId = searchParams.get('project');
    if (paramId && CLIENT_PROJECTS.some((p) => p.id === paramId)) {
      setActiveProjectId(paramId);
    }
  }, [searchParams]);

  const activeProject =
    CLIENT_PROJECTS.find((p) => p.id === activeProjectId) ?? CLIENT_PROJECTS[0];

  const handleSelectProject = (id: string) => {
    setActiveProjectId(id);
    setSearchParams({ project: id });
  };

  return (
    <div className="relative overflow-hidden pt-28 lg:pt-36">
      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Header + Project Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 mb-3">
                <span>/</span>
                <span>Portofolio Klien</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Proyek nyata yang kami bangun{' '}
                <span className="text-blue-600">bersama klien</span>
              </h1>
            </div>

            {/* Project Selector Pills (3 Projects: Glamping, M-Crew, Nexera POS) */}
            <div className="inline-flex flex-wrap p-1.5 rounded-2xl sm:rounded-full bg-white/90 border border-blue-100 shadow-sm self-start lg:self-auto gap-1">
              {CLIENT_PROJECTS.map((proj) => {
                const selected = proj.id === activeProject.id;
                const label =
                  proj.id === 'glamping'
                    ? 'Glamping'
                    : proj.id === 'mcrew'
                      ? 'M-Crew Platform'
                      : 'Nexera POS';
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => handleSelectProject(proj.id)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selected
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Featured Case Study */}
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-12 top-1/2 -translate-y-1/2 h-64 -rotate-6 bg-gradient-to-r from-transparent via-blue-200/40 to-sky-100/30 blur-2xl"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Info */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                    {activeProject.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    &bull; {activeProject.year}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    {activeProject.client}
                  </p>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {activeProject.name}
                  </h2>
                  <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {activeProject.summary}
                  </p>
                </div>

                {/* Challenge & Solution Mini Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="glass-card p-4 rounded-2xl">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Tantangan
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-blue-50/70 backdrop-blur-md border border-blue-100/90">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 mb-1.5">
                      Solusi Afterhours
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                {/* Key Highlights */}
                <ul className="space-y-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Mockup Visual using Real Project Assets */}
              <div className="lg:col-span-7 relative flex flex-col items-center">
                <PortfolioMockupVisual projectId={activeProject.id} />

                {/* Metrics Strip Below Mockup */}
                <div className="mt-4 w-full max-w-lg grid grid-cols-3 gap-3">
                  {activeProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="glass-card rounded-2xl p-3.5 text-center"
                    >
                      <p className="text-sm sm:text-base font-extrabold text-blue-600">
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Overview Cards for All 3 Projects */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {CLIENT_PROJECTS.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleSelectProject(proj.id)}
                  className={`text-left rounded-2xl p-5 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-white border-blue-400 shadow-md shadow-blue-600/10'
                      : 'bg-white/65 border-white hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-600">
                      {proj.client}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {proj.name}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                    {proj.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
};
