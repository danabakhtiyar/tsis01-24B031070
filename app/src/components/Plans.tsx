import { useReveal } from '@/hooks/useReveal';
import { useLanguage } from '@/i18n/LanguageContext';
import { Telescope } from 'lucide-react';

export default function Plans() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="plans" data-section="plans" className="relative w-full py-24 px-6">
      <div ref={ref} className={`max-w-5xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-12 bg-accent-electric" />
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent-lavender">
            {t.plans.label}
          </span>
        </div>

        <div className="relative rounded-3xl border border-white/5 bg-cosmic-surface/40 backdrop-blur-sm p-8 sm:p-12 md:p-16 overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent-electric/10 blur-3xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-start gap-8">
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-electric/20 to-accent-electric/5 border border-accent-electric/20 flex items-center justify-center">
              <Telescope className="w-7 h-7 text-accent-lavender" />
            </div>

            <div>
              <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl text-text-bright leading-tight">
                {t.plans.title}
              </h2>
              <p className="mt-6 font-body text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl">
                {t.plans.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
