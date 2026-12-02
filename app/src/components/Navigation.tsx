import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Navigation() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'achievement', label: t.nav.achievement },
    { id: 'journey', label: t.nav.journey },
    { id: 'plans', label: t.nav.plans },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const sections = navItems.map((n) => document.getElementById(n.id));
      const scrollY = window.scrollY + window.innerHeight / 2.5;
      for (let i = sections.length - 1; i >= 0; i--) {
        const s = sections[i];
        if (s && s.offsetTop <= scrollY) {
          setActive(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 bg-cosmic-black/70 backdrop-blur-md border-b border-white/5' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <button onClick={scrollToTop} className="group flex items-center gap-2.5 flex-shrink-0">
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 rounded-full border border-accent-electric/40" />
              <div className="absolute inset-1.5 rounded-full bg-accent-electric/20 group-hover:bg-accent-electric/40 transition-colors" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-accent-lavender" />
            </div>
            <span className="font-display text-sm tracking-[0.15em] uppercase text-text-bright group-hover:text-accent-lavender transition-colors">
              {t.logo}
            </span>
          </button>

          {/* Nav links - desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-2 font-body text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                  active === item.id ? 'text-accent-lavender' : 'text-text-muted hover:text-text-bright'
                }`}
              >
                {item.label}
                {active === item.id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-electric" />
                )}
              </button>
            ))}
          </div>

          {/* Right cluster: language selector + mobile counter */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <LanguageSelector />
            {/* Mobile - section counter */}
            <div className="md:hidden">
              <span className="font-display text-xs text-text-faint tabular-nums tracking-wider">
                {active ? `0${navItems.findIndex((n) => n.id === active) + 1}` : '00'}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Side navigation dots - desktop */}
      <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="group relative flex items-center justify-end gap-3"
            aria-label={item.label}
          >
            <span className={`font-body text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
              active === item.id ? 'text-accent-lavender opacity-100' : 'text-text-faint opacity-0 group-hover:opacity-60'
            }`}>
              {item.label}
            </span>
            <span className={`block w-2 h-2 rounded-full transition-all duration-300 ${
              active === item.id
                ? 'bg-accent-electric scale-125 glow-purple'
                : 'bg-white/20 hover:bg-white/40'
            }`} />
          </button>
        ))}
      </div>
    </>
  );
}
