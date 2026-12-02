import { useReveal } from '@/hooks/useReveal';
import { useLanguage } from '@/i18n/LanguageContext';
import { GraduationCap, School, BookOpen, MapPin, Clock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const factIcons: LucideIcon[] = [GraduationCap, Clock, BookOpen, School, MapPin];

export default function About() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();

  const [p0, e0, p1, e1, p2, e2, p3] = t.about.headingParts;

  return (
    <section id="about" data-section="education" className="relative min-h-screen w-full flex items-center py-24 px-6">
      <div ref={ref} className={`max-w-7xl mx-auto w-full reveal ${visible ? 'visible' : ''}`}>
        {/* Section label */}
        <div className="flex items-center gap-3 mb-12">
          <div className="h-px w-12 bg-accent-electric" />
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent-lavender">{t.about.label}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left - editorial intro */}
          <div className="lg:col-span-7">
            <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl leading-[1.15] text-text-bright">
              {p0}{' '}
              <span className="text-gradient-purple font-medium">{e0}</span>,
              <br />
              {p1}{' '}
              <span className="text-gradient-purple font-medium">{e1}</span>,
              <br />
              {p2}{' '}
              <span className="text-gradient-purple font-medium">{e2}</span>{' '}
              {p3}
            </h2>

            <p className="mt-8 font-body text-base sm:text-lg text-text-muted leading-relaxed max-w-xl">
              {t.about.paragraph}
            </p>

            {/* Decorative orbit graphic */}
            <div className="mt-12 relative h-32 hidden sm:block">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent-electric glow-purple" />
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                <ellipse cx="200" cy="60" rx="180" ry="40" fill="none" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="4 6" />
                <ellipse cx="200" cy="60" rx="140" ry="30" fill="none" stroke="rgba(196,181,253,0.15)" strokeWidth="1" />
                <circle cx="380" cy="60" r="2" fill="#C4B5FD" />
                <circle cx="60" cy="60" r="3" fill="#8B5CF6" />
              </svg>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-end">
                <span className="font-display text-xs text-text-faint tracking-widest uppercase">{t.about.orbit1}</span>
                <span className="font-display text-xs text-text-faint tracking-widest uppercase">{t.about.orbit2}</span>
              </div>
            </div>
          </div>

          {/* Right - facts grid */}
          <div className="lg:col-span-5 space-y-3">
            {t.about.facts.map((f, i) => {
              const Icon = factIcons[i] ?? GraduationCap;
              return (
                <div
                  key={i}
                  className="group flex items-start gap-4 p-5 rounded-2xl border border-white/5 bg-cosmic-surface/40 backdrop-blur-sm hover:border-accent-electric/30 hover:bg-cosmic-surface/60 transition-all duration-500"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(30px)',
                    transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.1}s`,
                  }}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-electric/10 border border-accent-electric/20 flex items-center justify-center group-hover:bg-accent-electric/20 transition-colors duration-500">
                    <Icon className="w-5 h-5 text-accent-lavender" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-body tracking-[0.2em] uppercase text-text-faint mb-1">{f.label}</p>
                    <p className="font-display text-sm sm:text-base text-text-bright leading-snug">{f.value}</p>
                    <p className="text-xs font-body text-text-muted mt-0.5">{f.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
