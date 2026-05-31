'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import en from './translations/en';
import de from './translations/de';
import es from './translations/es';
import fr from './translations/fr';
import zh from './translations/zh';
import type { TranslationSchema } from './translations/en';

export type Language = 'EN' | 'DE' | 'ES' | 'FR' | 'ZH';

const translations: Record<Language, TranslationSchema> = { EN: en, DE: de, ES: es, FR: fr, ZH: zh };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'EN',
  setLanguage: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('EN');

  useEffect(() => {
    const stored = localStorage.getItem('hongrui-lang') as Language | null;
    if (stored && translations[stored]) setLanguageState(stored);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('hongrui-lang', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'EN', label: 'EN' },
  { code: 'DE', label: 'DE' },
  { code: 'ES', label: 'ES' },
  { code: 'FR', label: 'FR' },
  { code: 'ZH', label: '中文' },
];
