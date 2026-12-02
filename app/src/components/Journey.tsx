import { useReveal } from '@/hooks/useReveal';
import { useLanguage } from '@/i18n/LanguageContext';
import { Cpu, Code2, Palette, ShieldCheck, Network, Sigma, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const subjectIcons: LucideIcon[] = [Cpu, Code2, Palette, ShieldCheck, Network];

export default function Journey() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();

  const subjects = t.journey.items;

  return (
    <section id="journey" data-section="activities" className="relative w-full py-24 px-6">
      <div ref={ref} className={`max-w-7xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-12 bg-accent-electric" />
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent-lavender">{t.journey.label}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column - heading + subjects */}
          <div className="lg:col-span-8 min-w-0">
            <h2 className="font-display font-light text-4xl sm:text-5xl md:text-6xl text-text-bright leading-tight mb-4 break-words">
              {t.journey.headingLead}{' '}
              <span className="text-gradient-purple font-medium">{t.journey.headingEm}</span>{' '}
              {t.journey.headingTail}
            </h2>
            <p className="font-body text-base text-text-muted max-w-xl mb-12">
              {t.journey.description}
            </p>

            {/* Subject list - editorial style */}
            <div className="space-y-1">
              {subjects.map((s, i) => {
                const Icon = subjectIcons[i] ?? Code2;
                return (
                  <div
                    key={i}
                    className="group grid grid-cols-12 items-center gap-4 py-5 border-b border-white/5 hover:border-accent-electric/20 transition-all duration-500 cursor-default"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateX(0)' : 'translateX(-30px)',
                      transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.1}s`,
                    }}
                  >
                    {/* Number */}
                    <div className="col-span-1">
                      <span className="font-display text-xs text-text-faint tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Icon */}
                    <div className="col-span-2 sm:col-span-1">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-accent-electric/10 border border-accent-electric/15 flex items-center justify-center group-hover:bg-accent-electric/20 transition-colors duration-500">
                        <Icon className="w-4 h-4 text-accent-lavender" />
                      </div>
                    </div>

                    {/* Name */}
                    <div className="col-span-4 sm:col-span-3 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl text-text-bright group-hover:text-accent-lavender transition-colors duration-300 break-words">
                        {s.name}
                      </h3>
                    </div>

                    {/* Description */}
                    <div className="col-span-5 sm:col-span-7 min-w-0">
                      <p className="font-body text-sm text-text-muted leading-snug break-words">{s.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column - extracurricular feature */}
          <div className="lg:col-span-4 min-w-0 mt-12 lg:mt-0">
            <div className="sticky top-24">
              <div
                className="relative p-8 rounded-3xl border border-accent-electric/20 bg-gradient-to-br from-cosmic-surface/60 to-cosmic-deep/40 backdrop-blur-sm overflow-hidden"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(40px)',
                  transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 0.4s',
                }}
              >
                {/* Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-accent-electric/15 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center gap-2 mb-6">
                    <Sigma className="w-4 h-4 text-accent-lavender" />
                    <span className="text-[10px] font-body tracking-[0.25em] uppercase text-accent-lavender">{t.journey.featureBadge}</span>
                  </div>

                  <h3 className="font-display text-4xl sm:text-5xl text-gradient-purple font-medium mb-4 break-words">
                    {t.journey.featureTitle}
                  </h3>

                  <p className="font-body text-sm text-text-muted leading-relaxed mb-8 break-words">
                    {t.journey.featureDesc}
                  </p>

                  {/* Mini orbit decoration */}
                  <div className="relative h-40 w-full max-w-[160px] mx-auto flex items-center justify-center">
                    <div className="absolute w-32 h-32 rounded-full border border-accent-electric/20 animate-orbit-rotate" />
                    <div className="absolute w-24 h-24 rounded-full border border-accent-lavender/15" style={{ transform: 'rotate(30deg)' }} />
                    <div className="absolute w-16 h-16 rounded-full border border-accent-electric/10" style={{ transform: 'rotate(60deg)' }} />

                    {/* Orbiting dot */}
                    <div className="relative w-40 h-40 animate-orbit-rotate">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent-electric glow-purple" />
                    </div>

                    {/* Center symbol */}
                    <div className="absolute font-display text-2xl text-accent-lavender/40">∑</div>
                  </div>

                  {/* Tag */}
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs font-body text-text-faint tracking-wide">{t.journey.featureTag}</span>
                    <ArrowUpRight className="w-4 h-4 text-text-faint" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
