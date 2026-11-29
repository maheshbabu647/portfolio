import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/projects';

const NAV_ITEMS = [
  { id: 'journey', label: 'Work' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'background', label: 'Background' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId('background');
        return;
      }

      const triggerY = window.scrollY + window.innerHeight * 0.32;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-10 py-3.5 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <img
            src="/images/avatar.jpg"
            alt={PROFILE.name}
            className="w-7 h-7 rounded-full object-cover object-top border border-slate-200 group-hover:border-emerald-500 transition"
          />
          <span className="font-semibold tracking-tight text-slate-900 text-sm">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden sm:flex items-center gap-4 text-sm">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`px-3 py-1 rounded-full transition ${
                activeId === item.id
                  ? 'bg-emerald-50 text-emerald-800 font-medium'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-1 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition"
          >
            Get in touch
          </a>
        </nav>

        {/* Mobile Nav Actions */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href="#contact"
            className="px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-medium"
          >
            Contact
          </a>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-slate-200/80 bg-[#FAF9F6] px-4 py-3 flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-xl text-sm ${
                activeId === item.id
                  ? 'bg-emerald-50 text-emerald-800 font-medium'
                  : 'text-slate-600'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
