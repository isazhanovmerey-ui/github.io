import { Code2, Sparkles, Users, ChartBar, Bot, CloudSun, ArrowUpRight } from 'lucide-react';
import { profile, projects, skillGroups } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

const accentStyles = {
  emerald: {
    chip: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/25',
    icon: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/25',
  },
  sky: {
    chip: 'bg-sky-500/10 text-sky-300 ring-sky-500/25',
    icon: 'bg-sky-500/10 text-sky-400 ring-sky-500/25',
  },
  amber: {
    chip: 'bg-amber-500/10 text-amber-300 ring-amber-500/25',
    icon: 'bg-amber-500/10 text-amber-400 ring-amber-500/25',
  },
} as const;

const groupIcons = { code: Code2, users: Users, sparkles: Sparkles } as const;
const projectIcons = { chart: ChartBar, bot: Bot, cloud: CloudSun } as const;

export function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="reveal mb-10">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">{kicker}</p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">{title}</h2>
      <div className="mt-4 h-px w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
    </div>
  );
}

export function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24">
      <SectionHeading kicker="// 01 — обо мне" title="Обо мне" />
      <div className="reveal grid gap-6 md:grid-cols-5">
        <div className="space-y-4 md:col-span-3">
          {profile.about.map((paragraph, i) => (
            <p key={i} className="leading-relaxed text-slate-400">
              {paragraph}
            </p>
          ))}
          <p className="leading-relaxed text-slate-400">{profile.goal}</p>
        </div>
        <div className="md:col-span-2">
          <div className="rounded-2xl border border-white/5 bg-surface-850 p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
              <span className="ml-2">profile.py</span>
            </div>
            <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-sky-400">developer</span> <span className="text-slate-500">=</span> <span className="text-slate-300">{'{'}</span>{'\n'}
                {'  '}<span className="text-emerald-300">"name"</span><span className="text-slate-500">:</span> <span className="text-amber-200">"{profile.name}"</span><span className="text-slate-500">,</span>{'\n'}
                {'  '}<span className="text-emerald-300">"role"</span><span className="text-slate-500">:</span> <span className="text-amber-200">"Backend"</span><span className="text-slate-500">,</span>{'\n'}
                {'  '}<span className="text-emerald-300">"stack"</span><span className="text-slate-500">:</span> <span className="text-slate-300">[</span><span className="text-amber-200">"Python"</span><span className="text-slate-500">,</span> <span className="text-amber-200">"PostgreSQL"</span><span className="text-slate-500">,</span> <span className="text-amber-200">"C#"</span><span className="text-slate-300">]</span><span className="text-slate-500">,</span>{'\n'}
                {'  '}<span className="text-emerald-300">"focus"</span><span className="text-slate-500">:</span> <span className="text-amber-200">"API · БД · боты"</span><span className="text-slate-500">,</span>{'\n'}
                {'  '}<span className="text-emerald-300">"open_to_work"</span><span className="text-slate-500">:</span> <span className="text-rose-300">True</span><span className="text-slate-500">,</span>{'\n'}
                <span className="text-slate-300">{'}'}</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24">
      <SectionHeading kicker="// 02 — навыки" title="Навыки" />
      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = groupIcons[group.icon];
          const accent = accentStyles[group.accent];
          return (
            <div
              key={group.title}
              className="reveal group rounded-2xl border border-white/5 bg-surface-850 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:shadow-xl hover:shadow-black/30"
            >
              <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${accent.icon}`}>
                <Icon size={20} />
              </div>
              <h3 className="mb-4 text-base font-semibold text-slate-100">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ring-1 transition-transform duration-200 group-hover:scale-[1.02] ${accent.chip}`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24">
      <SectionHeading kicker="// 03 — проекты" title="Проекты" />
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = projectIcons[project.icon];
          return (
            <article
              key={project.title}
              className="reveal group flex flex-col rounded-2xl border border-white/5 bg-surface-850 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/20 hover:shadow-xl hover:shadow-emerald-950/40"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/25 transition-colors group-hover:bg-emerald-500/15">
                  <Icon size={20} />
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-slate-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400"
                />
              </div>
              <h3 className="mb-3 text-base font-semibold leading-snug text-slate-100">{project.title}</h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-400 ring-1 ring-white/5"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
