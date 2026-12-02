import { useEffect, useRef, useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { languages, type Language } from '@/i18n/translations';

export default function LanguageSelector() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target as Node) &&
        buttonRef.current && !buttonRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code: Language) => {
    setLang(code);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const current = languages.find((l) => l.code === lang)!;

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        data-testid="menu"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.language.ariaLabel}
        className="group flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/10 bg-cosmic-surface/40 backdrop-blur-sm hover:border-accent-electric/40 hover:bg-cosmic-surface/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric/70 focus-visible:ring-offset-1 focus-visible:ring-offset-cosmic-black"
      >
        <Globe className="w-3.5 h-3.5 text-accent-lavender" aria-hidden="true" />
        <span className="font-body text-[11px] tracking-[0.15em] uppercase text-text-bright">
          {current.label}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          role="listbox"
          aria-label={t.language.ariaLabel}
          className="absolute right-0 mt-2 w-44 rounded-2xl border border-white/10 bg-cosmic-deep/95 backdrop-blur-md shadow-xl shadow-black/40 overflow-hidden z-50 animate-fade-in"
        >
          {languages.map((l) => {
            const selected = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                role="option"
                aria-selected={selected}
                data-testid={l.code === 'kk' ? 'lang-kk' : l.code === 'ru' ? 'lang-ru' : 'lang-en'}
                onClick={() => choose(l.code)}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors duration-200 focus:outline-none focus-visible:bg-accent-electric/20 ${
                  selected ? 'bg-accent-electric/15 text-accent-lavender' : 'text-text-muted hover:bg-white/5 hover:text-text-bright'
                }`}
              >
                <span className="font-body text-sm">{l.nativeName}</span>
                {selected && <Check className="w-4 h-4 text-accent-lavender" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
