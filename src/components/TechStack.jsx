import { TECH_STACK } from '../data/projects';

export default function TechStack() {
  return (
    <section id="stack" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-10 py-10 sm:py-14">
      <div className="mb-8">
        <div className="text-xs font-mono-num uppercase tracking-widest text-emerald-700 font-semibold">
          Tech Stack
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
          Tools I work with.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TECH_STACK.map((cat) => (
          <div
            key={cat.group}
            className={`rounded-2xl p-5 border bg-white ${
              cat.highlight ? 'border-emerald-300 shadow-sm' : 'border-slate-200'
            }`}
          >
            <div
              className={`text-xs font-semibold uppercase tracking-wider mb-3.5 ${
                cat.highlight ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              {cat.group}
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                    cat.highlight
                      ? 'bg-emerald-50/70 text-emerald-900 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
