import { useState, useEffect, useCallback, useRef } from 'react';
import { Maximize2, X, ExternalLink, ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

function ChapterVisual({ visual, onZoom }) {
  if (visual.type === 'image') {
    return (
      <button
        onClick={() => onZoom(visual)}
        className="group relative w-full text-left rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm hover:border-emerald-400 transition cursor-zoom-in"
      >
        <img
          src={visual.src}
          alt={visual.alt}
          className="w-full h-44 sm:h-52 object-cover object-top group-hover:scale-[1.015] transition duration-300"
        />
        <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span className="font-mono-num">{visual.caption}</span>
          <Maximize2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700 transition" />
        </div>
      </button>
    );
  }

  if (visual.type === 'comparison') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
        <div className="text-xs font-mono-num text-slate-500 mb-3">Why Build CareerForge?</div>
        {visual.items.map((item) => (
          <div
            key={item.label}
            className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 text-xs ${
              item.tone === 'emerald'
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <span className="font-semibold">{item.label}</span>
            <span
              className={`font-mono-num text-right ${
                item.tone === 'rose'
                  ? 'text-rose-600'
                  : item.tone === 'emerald'
                    ? 'text-emerald-700 font-medium'
                    : 'text-slate-500'
              }`}
            >
              {item.note}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (visual.type === 'audit') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Raw Input Audit</span>
          <span className="font-mono-num text-rose-600 font-medium">Issues Found</span>
        </div>
        <div className="space-y-2.5 text-xs font-mono-num">
          {visual.rows.map((r) => (
            <div
              key={r.file}
              className="bg-white p-3 rounded-xl border border-slate-200 flex justify-between gap-2"
            >
              <span className="text-slate-800">{r.file}</span>
              <span
                className={
                  r.tone === 'amber'
                    ? 'text-amber-600'
                    : r.tone === 'rose'
                      ? 'text-rose-600'
                      : 'text-slate-500'
                }
              >
                {r.issue}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'code') {
    return (
      <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 font-mono-num text-xs space-y-3">
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{visual.title}</span>
        </div>
        {visual.lines.map((line) => (
          <div
            key={line.k}
            className="p-3 rounded-xl bg-slate-800/80 flex justify-between gap-3"
          >
            <span className="text-slate-300">{line.k}</span>
            <span className={line.color === 'sky' ? 'text-sky-400' : 'text-emerald-400'}>
              {line.v}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (visual.type === 'retention') {
    return (
      <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-6 space-y-4">
        <div className="text-xs font-semibold text-emerald-900">93,358 Unique Customers</div>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span>One-time buyers</span>
              <span className="font-mono-num font-semibold">97.00%</span>
            </div>
            <div className="h-2.5 bg-white rounded-full overflow-hidden border border-emerald-100">
              <div className="h-full bg-slate-800" style={{ width: '97%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-emerald-800 font-medium">Repeat buyers (2,801)</span>
              <span className="font-mono-num font-semibold text-emerald-800">3.00%</span>
            </div>
            <div className="h-2.5 bg-white rounded-full overflow-hidden border border-emerald-100">
              <div className="h-full bg-emerald-600" style={{ width: '6%' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center space-y-2">
      <div className="text-xs font-mono-num uppercase tracking-wider text-emerald-700 font-semibold">
        Screenshot Frame
      </div>
      <div className="text-sm font-semibold text-slate-800">{visual.title}</div>
      <p className="text-xs text-slate-500 max-w-xs mx-auto">{visual.note}</p>
    </div>
  );
}

const TOTAL_STEPS = PROJECTS.reduce((sum, p) => sum + p.chapters.length, 0);

function getGlobalIndex(projectIndex, stepIndex) {
  let idx = 0;
  for (let i = 0; i < projectIndex; i++) idx += PROJECTS[i].chapters.length;
  return idx + stepIndex;
}

function fromGlobalIndex(globalIdx) {
  let remaining = globalIdx;
  for (let p = 0; p < PROJECTS.length; p++) {
    if (remaining < PROJECTS[p].chapters.length) {
      return { projectIndex: p, stepIndex: remaining };
    }
    remaining -= PROJECTS[p].chapters.length;
  }
  const lastP = PROJECTS.length - 1;
  return { projectIndex: lastP, stepIndex: PROJECTS[lastP].chapters.length - 1 };
}

export default function ProjectJourney() {
  const [projectIndex, setProjectIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [showStackDetails, setShowStackDetails] = useState(false);
  const sectionRef = useRef(null);

  const project = PROJECTS[projectIndex];
  const chapter = project.chapters[stepIndex];

  const scrollToGlobal = useCallback((globalIdx) => {
    const clamped = Math.max(0, Math.min(TOTAL_STEPS - 1, globalIdx));
    if (window.innerWidth >= 768 && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
      const targetY = sectionTop + ((clamped + 0.15) / TOTAL_STEPS) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      const next = fromGlobalIndex(clamped);
      setProjectIndex(next.projectIndex);
      setStepIndex(next.stepIndex);
    }
  }, []);

  const handleSelectProject = (idx) => {
    const targetGlobal = getGlobalIndex(idx, 0);
    scrollToGlobal(targetGlobal);
  };

  const handleNext = useCallback(() => {
    const currentGlobal = getGlobalIndex(projectIndex, stepIndex);
    scrollToGlobal((currentGlobal + 1) % TOTAL_STEPS);
  }, [projectIndex, stepIndex, scrollToGlobal]);

  const handlePrev = useCallback(() => {
    const currentGlobal = getGlobalIndex(projectIndex, stepIndex);
    if (currentGlobal > 0) scrollToGlobal(currentGlobal - 1);
  }, [projectIndex, stepIndex, scrollToGlobal]);

  // Desktop scrollytelling: walk through CareerForge (0..3) then Olist (4..7)
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth < 768 || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const globalIdx = Math.min(TOTAL_STEPS - 1, Math.floor(progress * TOTAL_STEPS));
      const next = fromGlobalIndex(globalIdx);
      setProjectIndex((p) => (p !== next.projectIndex ? next.projectIndex : p));
      setStepIndex((s) => (s !== next.stepIndex ? next.stepIndex : s));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && zoomedImage) {
        setZoomedImage(null);
        return;
      }
      if (zoomedImage) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedImage, handleNext, handlePrev]);

  const isFirstGlobal = projectIndex === 0 && stepIndex === 0;
  const isLastChapterOfProject = stepIndex === project.chapters.length - 1;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="scroll-mt-16 max-w-6xl mx-auto px-4 sm:px-10 py-6 md:py-8 md:min-h-[400vh]"
    >
      <div className="md:sticky md:top-[68px]">
        {/* Project Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => handleSelectProject(idx)}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  idx === projectIndex
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {p.tabLabel}
              </button>
            ))}
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono-num text-slate-500 hover:text-emerald-700 transition"
          >
            {project.liveLabel} <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Stage Card (generous breathing room, zero clutter) */}
        <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl shadow-sm p-6 sm:p-8">
          {/* Timeline Scrubber */}
          <div className="flex items-center gap-2 sm:gap-3 w-full mb-7 sm:mb-8">
            {project.chapters.map((ch, idx) => (
              <button
                key={ch.tag}
                onClick={() => scrollToGlobal(getGlobalIndex(projectIndex, idx))}
                className="flex-1 group text-left cursor-pointer"
              >
                <div
                  className={`h-1.5 rounded-full transition-all ${
                    idx <= stepIndex ? 'bg-emerald-600' : 'bg-slate-200 group-hover:bg-slate-300'
                  }`}
                />
                <div
                  className={`mt-2 text-[11px] font-mono-num hidden sm:block ${
                    idx === stepIndex ? 'text-emerald-700 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {ch.tag}
                </div>
              </button>
            ))}
          </div>

          {/* Content Split: Left narrative, Right slides in */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div key={`text-${project.id}-${stepIndex}`} className="md:col-span-5 space-y-3 sm:space-y-4 slide-enter">
              <div className="text-[11px] sm:text-xs font-mono-num font-semibold text-emerald-700 uppercase tracking-wider">
                {chapter.tag}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {chapter.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{chapter.desc}</p>
              <div className="pt-3 border-t border-slate-100">
                <div className="text-xl sm:text-2xl font-bold font-mono-num text-slate-900">
                  {chapter.stat}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-500">{chapter.statLabel}</div>
              </div>
            </div>

            <div key={`vis-${project.id}-${stepIndex}`} className="md:col-span-7 slide-visual">
              <ChapterVisual visual={chapter.visual} onZoom={setZoomedImage} />
            </div>
          </div>

          {/* Lightweight Stack Strip (expands on click for details) */}
          <div className="mt-7 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-mono-num text-slate-400 mr-1">Stack:</span>
                {project.stackUsed.map((item) => (
                  <span
                    key={item.tool}
                    title={item.how}
                    className="px-2.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-[11px] font-medium text-slate-700"
                  >
                    {item.tool}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setShowStackDetails((s) => !s)}
                className="text-[11px] font-mono-num text-emerald-700 hover:text-emerald-800 font-medium cursor-pointer"
              >
                {showStackDetails ? 'Hide how used ↑' : 'How I used these ↓'}
              </button>
            </div>

            {showStackDetails && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {project.stackUsed.map((item) => (
                  <div
                    key={item.tool}
                    className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/70"
                  >
                    <span className="font-semibold text-slate-900">{item.tool}: </span>
                    <span className="text-slate-600">{item.how}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Slide Controls */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={isFirstGlobal}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer disabled:opacity-30 disabled:cursor-default"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>

            <div className="flex items-center gap-2 text-xs font-mono-num text-slate-400">
              <span>0{stepIndex + 1} / 0{project.chapters.length}</span>
              <span className="hidden md:inline text-slate-300">·</span>
              <span className="hidden md:inline text-[11px]">Scroll or ← → keys</span>
            </div>

            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium cursor-pointer transition"
            >
              {isLastChapterOfProject ? 'Next Project' : 'Next Chapter'}{' '}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Click-to-Zoom Lightbox */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              onClick={() => setZoomedImage(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              className="w-full max-h-[82vh] object-contain bg-slate-100"
            />
            <div className="px-5 py-3 text-xs font-mono-num text-slate-600 border-t border-slate-100">
              {zoomedImage.alt}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
