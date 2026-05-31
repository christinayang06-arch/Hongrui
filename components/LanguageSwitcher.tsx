'use client';

import { useLanguage, LANGUAGES } from '@/lib/i18n';
import clsx from 'clsx';

interface Props {
  compact?: boolean;
}

export default function LanguageSwitcher({ compact = false }: Props) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      {LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          className={clsx(
            'label-ui text-xs px-2 py-1 rounded transition-all duration-200',
            language === code
              ? 'text-gold border border-gold/40 bg-gold/10'
              : 'text-text-muted hover:text-text-primary border border-transparent',
            compact && 'text-[10px] px-1.5'
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
