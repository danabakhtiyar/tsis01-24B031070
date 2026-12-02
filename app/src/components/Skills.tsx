import { useReveal } from '@/hooks/useReveal';
import { useLanguage } from '@/i18n/LanguageContext';
import { Database, BarChart3, Code2, Globe, GraduationCap, Table } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const skillIcons: LucideIcon[] = [BarChart3, Database, Table, Code2, GraduationCap, Code2];

export default function Skills() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const { ref: titleRef, visible: titleVisible } = useReveal<HTMLDivElement>();

  const skills = t.skills.items;

  return (
    <section id="skills" data-section="subjects" className="relative w-full py-24 px-6">
      <div ref={ref} className={`max-w-7xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-12 bg-accent-electric" />
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent-lavender">{t.skills.label}</span>
        </div>

        <div ref={titleRef} className={`mb-16 reveal ${titleVisible ? 'visible' : ''}`}>
          <h2 className="font-display font-light text-4xl sm:text-5xl md:text-6xl text-text-bright leading-tight">
            {t.skills.headingLead}{' '}
            <span className="text-gradient-purple font-medium">{t.skills.headingEm}</span>{' '}
            {t.skills.headingTail}
          </h2>
          <p className="mt-4 font-body text-base text-text-muted max-w-lg">
            {t.skills.description}
          </p>
        </div>

        {/* Skills grid - asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => {
            const Icon = skillIcons[i] ?? Code2;
            return (
              <div
                key={i}
                className="group relative p-7 rounded-2xl border border-white/5 bg-cosmic-surface/30 backdrop-blur-sm overflow-hidden hover:border-accent-electric/30 transition-all duration-700"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(40px)',
                  transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.08}s`,
                }}
              >
                {/* Hover glow */}
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-accent-electric/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Connection line to next node (decorative) */}
                {i < skills.length - 1 && i % 3 !== 2 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-px bg-gradient-to-r from-accent-electric/40 to-transparent" />
                )}

                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-electric/20 to-accent-electric/5 border border-accent-electric/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Icon className="w-6 h-6 text-accent-lavender" />
                    </div>
                    <span className="font-display text-3xl font-light text-text-faint tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-display text-xl text-text-bright mb-2">{skill.name}</h3>
                  <p className="font-body text-sm text-text-muted leading-relaxed">{skill.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
