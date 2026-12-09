import { useEffect, useState } from 'react';
import { Printer, Terminal } from 'lucide-react';
import { navLinks, profile } from '@/data/portfolio';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface-950/85 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-slate-100 transition-colors hover:text-emerald-400">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 ring-1 ring-emerald-500/30">
            <Terminal className="h-4.5 w-4.5 text-emerald-400" size={18} />
          </span>
          <span className="font-mono text-sm font-medium tracking-tight">
            mer<span className="text-emerald-400">.dev</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacts"
            className="ml-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-surface-950 transition-all hover:bg-emerald-400 hover:shadow-md hover:shadow-emerald-500/25"
          >
            Связаться
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print ml-1 flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 hover:text-emerald-200"
          >
            <Printer size={15} />
            PDF
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/5 md:hidden"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-current transition-transform duration-200 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-current transition-transform duration-200 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </div>

      <div
        className={`overflow-hidden border-b border-white/5 bg-surface-950/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacts"
            onClick={() => setMenuOpen(false)}
            className="mt-1 rounded-lg bg-emerald-500 px-3 py-2.5 text-center text-sm font-semibold text-surface-950 transition-colors hover:bg-emerald-400"
          >
            Связаться
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              window.print();
            }}
            className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm font-medium text-emerald-300"
          >
            <Printer size={15} />
            Сохранить в PDF
          </button>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[-240px] h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute right-[-120px] top-1/3 h-72 w-72 rounded-full bg-sky-500/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-4 py-20 sm:px-6">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Открыт к стажировке и Junior-позициям
          </div>

          <p className="mb-3 font-mono text-sm text-emerald-400 sm:text-base">$ whoami</p>
          <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
            <span className="font-semibold text-slate-200">{profile.role}</span> · Python, PostgreSQL, C#
            <br className="hidden sm:block" />
            <span className="text-slate-500">{profile.education}, {profile.location}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-surface-950 transition-all hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25 active:scale-[0.98]"
            >
              Смотреть проекты
            </a>
            <a
              href="#contacts"
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 active:scale-[0.98]"
            >
              Связаться со мной
            </a>
          </div>

          <div className="mt-14 font-mono text-xs text-slate-600">
            <span className="text-slate-500">const</span> <span className="text-emerald-500/80">goal</span> = <span className="text-sky-400/80">"</span>
            <span className="text-sky-300/80">{profile.goal}</span>
            <span className="text-sky-400/80">"</span>;
          </div>
        </div>
      </div>
    </section>
  );
}
