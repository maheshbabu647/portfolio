import { PROFILE } from '../data/projects';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="max-w-6xl mx-auto px-4 sm:px-10 py-10 sm:py-12 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
    >
      <div>
        <div className="font-semibold text-slate-900">Let’s talk data.</div>
        <div className="text-xs text-slate-500 mt-0.5">
          {PROFILE.email} · {PROFILE.hometown}
        </div>
      </div>

      <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-900 transition"
        >
          LinkedIn ↗
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-900 transition"
        >
          GitHub ↗
        </a>
        <a
          href={PROFILE.careerforge}
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-900 transition"
        >
          CareerForge ↗
        </a>
      </div>
    </footer>
  );
}
