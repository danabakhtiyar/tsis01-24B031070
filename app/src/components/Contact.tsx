import { useReveal } from '@/hooks/useReveal';
import { useLanguage } from '@/i18n/LanguageContext';
import { Satellite, Info } from 'lucide-react';

export default function Contact() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="contact" data-section="contact" className="relative w-full py-32 px-6">
      <div ref={ref} className={`max-w-5xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-12 bg-accent-electric" />
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent-lavender">
            {t.contact.label}
          </span>
        </div>

        <div className="relative rounded-3xl border border-accent-electric/15 bg-cosmic-surface/40 backdrop-blur-sm overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent-electric/10 blur-3xl pointer-events-none" />

          <div className="relative p-8 sm:p-12 md:p-16 text-center">
            {/* Satellite icon */}
            <div className="flex justify-center mb-8">
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-electric/20 to-accent-electric/5 border border-accent-electric/20 flex items-center justify-center">
                <Satellite className="w-7 h-7 text-accent-lavender" />
                <div className="absolute inset-0 rounded-2xl border border-accent-electric/10 animate-orbit-rotate" />
              </div>
            </div>

            <h2 className="font-display font-light text-4xl sm:text-5xl md:text-6xl text-text-bright leading-tight">
              {t.contact.headingLead}{' '}
              <span className="text-gradient-purple font-medium">{t.contact.headingEm}</span>
            </h2>

            <p className="mt-6 font-body text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mx-auto">
              {t.contact.description}
            </p>

            {/* Pending notice */}
            <div
              role="status"
              className="mt-10 mx-auto max-w-xl flex items-start gap-3 p-5 rounded-2xl border border-dashed border-accent-electric/25 bg-cosmic-deep/40 text-left"
            >
              <Info className="flex-shrink-0 w-5 h-5 text-accent-lavender mt-0.5" aria-hidden="true" />
              <p className="font-body text-sm text-text-muted leading-relaxed">
                {t.contact.notice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
