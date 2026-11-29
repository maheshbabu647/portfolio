const CORE_SKILLS = [
  'SQL (PostgreSQL)',
  'Python · Pandas',
  'Power BI',
  'Excel & EDA',
  'Data Modeling',
];

export default function Toolkit() {
  return (
    <section id="about" className="max-w-4xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="text-xs font-mono-num uppercase tracking-widest text-slate-400 mb-3">
            Toolkit
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            What I actually use.
          </h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Focused on querying, cleaning, and visualizing data—with enough product &amp; web
            sense to understand how real user data is generated.
          </p>
        </div>

        <div className="md:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-3">
              Primary · Data Analysis
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-slate-800 font-medium">
              {CORE_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Product &amp; Education
            </div>
            <div className="text-sm text-slate-600 leading-relaxed">
              Google Analytics · Search Console · Git ·{' '}
              <strong className="font-medium text-slate-800">MSc Data Science</strong> (GITAM,
              2024–26 · 8.2 CGPA) · BITS Hyderabad 24h AI &amp; ML Hackathon
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
