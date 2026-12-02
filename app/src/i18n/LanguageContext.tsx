import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import {
  translations,
  defaultLanguage,
  type Language,
  type Translation,
} from './translations';

const STORAGE_KEY = 'bn-lang';

function readStoredLanguage(): Language {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'kk' || raw === 'ru' || raw === 'en') return raw;
  } catch {
    // localStorage unavailable (private mode / disabled) — fall back to default
  }
  return defaultLanguage;
}

interface LanguageContextValue {
  lang: Language;
  t: Translation;
  setLang: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(defaultLanguage);

  // On mount, read persisted language (default Kazakh if none/invalid).
  useEffect(() => {
    setLangState(readStoredLanguage());
  }, []);

  // Sync document lang + title whenever language changes.
  useEffect(() => {
    const t = translations[lang];
    document.documentElement.lang = t.meta.lang;
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.meta.description);
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage may be unavailable; language still switches for this session
    }
  }, []);

  const value: LanguageContextValue = { lang, t: translations[lang], setLang };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
