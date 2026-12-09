import { ArrowUp, Github, Mail, Send } from 'lucide-react';
import { contacts, profile } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { SectionHeading } from './Sections';

const contactIcons = { github: Github, send: Send, mail: Mail } as const;

export function Contacts() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="contacts" ref={ref} className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24">
      <SectionHeading kicker="// 04 — контакты" title="Контакты" />
      <div className="reveal mb-10 max-w-xl text-slate-400">
        Буду рад обсудить стажировку, Junior-позицию или учебный проект. Пишите — отвечаю оперативно.
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {contacts.map((contact) => {
          const Icon = contactIcons[contact.icon];
          return (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
              className="reveal group flex items-center gap-4 rounded-2xl border border-white/5 bg-surface-850 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/25 hover:bg-surface-800"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/25 transition-colors group-hover:bg-emerald-500/15">
                <Icon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-slate-100">{contact.label}</span>
                <span className="block truncate font-mono text-xs text-slate-500 transition-colors group-hover:text-emerald-400">
                  {contact.value}
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs text-slate-600">
          built with <span className="text-emerald-500/70">python heart</span> & react
        </p>
        <a
          href="#top"
          aria-label="Наверх"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition-all hover:border-emerald-500/40 hover:text-emerald-400 hover:-translate-y-0.5"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
