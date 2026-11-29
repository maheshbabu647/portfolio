import { GraduationCap, Trophy, Award } from 'lucide-react';
import { EDUCATION, ACTIVITIES, CERTIFICATIONS } from '../data/projects';

export default function Background() {
  return (
    <section id="background" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-10 py-10 sm:py-14">
      <div className="mb-8">
        <div className="text-xs font-mono-num uppercase tracking-widest text-slate-400 font-semibold">
          Background
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
          Education, Hackathon &amp; Certificates.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Education */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <GraduationCap className="w-4 h-4" /> Education
          </div>
          <div className="space-y-4">
            {EDUCATION.map((edu, i) => (
              <div
                key={edu.degree}
                className={i === 0 ? 'pb-4 border-b border-slate-100' : ''}
              >
                <div className="font-semibold text-slate-900 text-sm">{edu.degree}</div>
                <div className="text-xs text-slate-600 mt-0.5">{edu.school}</div>
                <div className="flex items-center justify-between text-[11px] font-mono-num text-slate-500 mt-2">
                  <span>{edu.period}</span>
                  <span className="text-slate-800 font-medium">{edu.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hackathon & Activities */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <Trophy className="w-4 h-4" /> Activities &amp; Hackathon
          </div>
          {ACTIVITIES.map((act) => (
            <div key={act.title} className="space-y-2">
              <div className="font-semibold text-slate-900 text-sm">{act.title}</div>
              <div className="text-xs text-slate-600">{act.org}</div>
              <div className="text-[11px] font-mono-num text-emerald-700 font-medium">
                {act.date}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed pt-1">{act.detail}</p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <Award className="w-4 h-4" /> Certifications
          </div>
          <div className="space-y-3.5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <div className="font-semibold text-slate-900 text-xs">{cert.name}</div>
                <div className="text-[11px] font-mono-num text-slate-500 mt-1">
                  Issued by {cert.issuer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
