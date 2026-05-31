'use client';

import { useLanguage } from '@/lib/i18n';
import FadeIn from './FadeIn';

const capabilityNumbers = ['01', '02', '03', '04', '05', '06'];

export default function CapabilitiesGrid() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-bg-surface">
      <div className="container-wide">
        <FadeIn>
          <div className="mb-16 max-w-xl">
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">CAPABILITIES</span>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary">
              {t.home.capabilities.title}
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold-border">
          {t.home.capabilities.items.map((item, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="gold-border-hover p-8 bg-bg-surface group h-full relative overflow-hidden">
                {/* Number watermark */}
                <span
                  className="label-ui text-7xl text-text-primary/5 absolute top-4 right-6 select-none pointer-events-none transition-colors duration-300 group-hover:text-gold/8"
                >
                  {capabilityNumbers[i]}
                </span>

                <div className="relative z-10">
                  <div className="w-8 h-px bg-gold mb-6 transition-all duration-300 group-hover:w-16" />
                  <h3 className="label-ui text-base text-text-primary tracking-wider mb-3">
                    {item.title}
                  </h3>
                  <p className="font-inter text-text-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
