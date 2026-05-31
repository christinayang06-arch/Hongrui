'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';

export default function CounterStrip() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div
      ref={ref}
      className="bg-bg-surface border-t border-b border-gold-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {t.home.counters.map((counter, i) => (
            <div
              key={i}
              className={`py-8 md:py-10 flex flex-col items-center text-center ${
                i < t.home.counters.length - 1 ? 'border-r border-gold-border' : ''
              }`}
            >
              <span
                className={`heading-display text-3xl md:text-4xl text-gold transition-opacity duration-700 ${
                  isInView ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {counter.value}
              </span>
              <span className="label-ui text-xs text-text-muted tracking-widest mt-1">
                {counter.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
