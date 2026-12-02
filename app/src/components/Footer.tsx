import { ArrowUp, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer data-section="privacy" className="relative w-full py-16 px-6 border-t border-white/5">
      {/* Gradient line accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-accent-electric to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Large faded text */}
          <h2 className="font-display font-bold text-5xl sm:text-7xl md:text-8xl text-text-bright/5 leading-none select-none">
            {t.footer.bigText}
          </h2>

          {/* Divider */}
          <div className="my-8 h-px w-32 bg-gradient-to-r from-transparent via-accent-electric/40 to-transparent" />

          {/* Name */}
          <p className="font-display text-xl text-text-bright">{t.footer.name}</p>
          <p className="mt-2 font-body text-sm text-text-muted tracking-wide">
            {t.footer.subtitle}
          </p>

          {/* University */}
          <p className="mt-6 font-body text-xs text-text-faint tracking-[0.15em] uppercase">
            {t.footer.university}
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group mt-10 flex items-center gap-2 px-6 py-3 rounded-full border border-accent-electric/20 hover:border-accent-electric/50 hover:bg-accent-electric/5 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric/70 focus-visible:ring-offset-2 focus-visible:ring-offset-cosmic-black"
          >
            <span className="font-body text-xs tracking-[0.2em] uppercase text-text-muted group-hover:text-accent-lavender transition-colors">
              {t.footer.backToTop}
            </span>
            <ArrowUp className="w-4 h-4 text-text-muted group-hover:text-accent-lavender transition-all duration-300 group-hover:-translate-y-1" />
          </button>

          {/* Privacy statement */}
          <div className="mt-10 max-w-xl flex items-start gap-3 p-4 rounded-2xl border border-white/5 bg-cosmic-surface/30 text-left">
            <ShieldCheck className="flex-shrink-0 w-4 h-4 text-accent-lavender mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-body text-[11px] font-medium tracking-[0.15em] uppercase text-text-muted mb-1">
                {t.privacy.title}
              </p>
              <p className="font-body text-[11px] text-text-faint leading-relaxed">
                {t.privacy.body}
              </p>
            </div>
          </div>

          {/* Copyright */}
          <p className="mt-10 font-body text-[11px] text-text-faint">
            {t.footer.copyrightLead} · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
