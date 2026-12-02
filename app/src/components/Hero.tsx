import { useEffect, useState } from 'react';
import NeuralSphere from './NeuralSphere';
import { ChevronDown, Sparkles } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const mathSymbols = ['∫', '∑', 'π', '∞', '√', '∂', 'λ', 'θ', 'Φ', '∇', 'Ω', 'Δ', '∝', '∴'];

interface FloatingSymbol {
  symbol: string;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export default function Hero() {
  const { t } = useLanguage();
  const [symbols, setSymbols] = useState<FloatingSymbol[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const generated: FloatingSymbol[] = mathSymbols.map((s, i) => ({
      symbol: s,
      x: (i * 7.3 + 5) % 95,
      y: (i * 13.7 + 8) % 90,
      size: 16 + ((i * 7) % 24),
      delay: (i * 0.7) % 4,
      duration: 6 + (i % 5),
      opacity: 0.08 + ((i * 3) % 10) / 100,
    }));
    setSymbols(generated);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = window.innerHeight;
      setScrollProgress(Math.min(window.scrollY / max, 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section data-section="intro" className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />

      {/* Floating math symbols */}
      <div className="absolute inset-0 pointer-events-none">
        {symbols.map((s, i) => (
          <span
            key={i}
            className="absolute font-display select-none animate-float-slow"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              fontSize: `${s.size}px`,
              opacity: s.opacity,
              color: '#C4B5FD',
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          >
            {s.symbol}
          </span>
        ))}
      </div>

      {/* Neural sphere - behind text on desktop, above on mobile */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="pointer-events-auto opacity-90">
          <NeuralSphere />
        </div>
      </div>

      {/* Hero text overlay */}
      <div
        className="relative z-20 flex flex-col items-center text-center px-6"
        style={{
          transform: `translateY(${scrollProgress * -100}px)`,
          opacity: 1 - scrollProgress * 1.5,
        }}
      >
        {/* Badge */}
        <div className="mb-8 flex items-center gap-2 px-4 py-2 rounded-full border border-accent-electric/30 bg-cosmic-surface/40 backdrop-blur-sm animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-accent-lavender" />
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent-lavender">
            {t.hero.badge}
          </span>
        </div>

        {/* Main title */}
        <h1 className="font-display font-bold text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95] tracking-tight animate-fade-up">
          <span className="block text-text-bright glow-text">{t.hero.titleLine1}</span>
          <span className="block text-gradient">{t.hero.titleLine2}</span>
        </h1>

        {/* Name */}
        <div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-accent-electric to-transparent animate-fade-in" style={{ animationDelay: '0.4s' }} />
        <p className="mt-6 font-display text-lg sm:text-xl md:text-2xl text-text-bright tracking-wide animate-fade-up" style={{ animationDelay: '0.3s' }}>
          {t.hero.name}
        </p>

        {/* Subtitle */}
        <p className="mt-3 font-body text-sm sm:text-base text-text-muted tracking-[0.15em] uppercase animate-fade-in" style={{ animationDelay: '0.5s' }}>
          {t.hero.subtitle}
        </p>

        {/* CTA */}
        <button
          onClick={scrollToAbout}
          className="group mt-10 relative px-8 py-4 rounded-full overflow-hidden animate-fade-up focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric/70 focus-visible:ring-offset-2 focus-visible:ring-offset-cosmic-black"
          style={{ animationDelay: '0.6s' }}
        >
          <span className="absolute inset-0 bg-gradient-to-r from-accent-electric to-accent-dim transition-transform duration-500 group-hover:scale-110" />
          <span className="absolute inset-0 bg-gradient-to-r from-accent-electric via-accent-lavender to-accent-electric bg-[length:200%_100%] animate-shimmer opacity-60" />
          <span className="relative flex items-center gap-2 font-display text-sm tracking-[0.2em] uppercase text-text-bright">
            {t.hero.cta}
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </span>
          <span className="absolute inset-0 rounded-full glow-purple" />
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        style={{ opacity: 1 - scrollProgress * 2 }}
      >
        <span className="text-[10px] font-body tracking-[0.3em] uppercase text-text-faint">{t.hero.scroll}</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent-electric to-transparent overflow-hidden">
          <div className="w-full h-4 bg-accent-lavender animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}
