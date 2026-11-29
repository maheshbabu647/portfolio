import { useState } from 'react';
import { Check, Copy, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/projects';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-10 pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <p className="text-[11px] sm:text-xs font-mono-num uppercase tracking-widest text-emerald-700 font-semibold mb-3 sm:mb-4">
            {PROFILE.role} · {PROFILE.degree}
          </p>

          <h1 className="text-[2.1rem] sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] sm:leading-[1.08]">
            I turn messy data into
            <br />
            <span className="text-emerald-700 underline decoration-emerald-300 decoration-4 underline-offset-8">
              clear decisions.
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 text-sm sm:text-lg text-slate-600 max-w-xl leading-relaxed">
            Hi, I’m <strong className="text-slate-900 font-semibold">Mahesh</strong>. I analyze
            business datasets with SQL, Python, Power BI &amp; Excel—and I’ve shipped a free
            career platform used by 2.3K+ people.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#journey"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium shadow-sm transition"
            >
              See the Work <ArrowDown className="w-4 h-4" />
            </a>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Copied Email
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </div>

        {/* Seamless Background-Free Cutout Portrait */}
        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="relative w-52 sm:w-64 md:w-72">
            <div className="absolute inset-4 rounded-full bg-emerald-200/30 blur-2xl pointer-events-none" />
            <img
              src="/images/hero-cutout.png"
              alt={PROFILE.name}
              className="relative w-full h-auto object-cover portrait-blend select-none"
            />
            <div className="mt-1 flex items-center justify-center gap-3 text-[11px] font-mono-num text-slate-500">
              <span>{PROFILE.location}</span>
              <span>·</span>
              <span className="text-emerald-700 font-semibold">● Open to work</span>
            </div>
          </div>
        </div>
      </div>

      {/* Whisper-quiet Proof Strip */}
      <div className="mt-12 pt-6 border-t border-slate-200/80 flex flex-wrap gap-x-10 gap-y-3 text-xs text-slate-500">
        <div>
          <span className="font-mono-num font-semibold text-slate-900 text-sm">2.3K+</span> active
          users on CareerForge
        </div>
        <div>
          <span className="font-mono-num font-semibold text-slate-900 text-sm">99,441</span>{' '}
          e-commerce orders analyzed
        </div>
        <div>
          <span className="font-mono-num font-semibold text-slate-900 text-sm">8.2 / 10</span> MSc
          Data Science
        </div>
      </div>
    </section>
  );
}
