'use client';

import { useLanguage } from '@/lib/i18n';
import FadeIn from './FadeIn';

export default function BrandTrust() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-bg">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">BRAND PARTNERS</span>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-6">
              {t.home.brandTrust.title}
            </h2>
            <p className="font-inter text-text-muted text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              {t.home.brandTrust.subtitle}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="relative">
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 py-8 px-10">
              {t.home.brandTrust.brands.map((brand) => (
                <div
                  key={brand}
                  className="flex items-center justify-center px-6 py-3 border border-gold-border bg-bg-surface"
                >
                  <span className="label-ui text-sm text-text-faint tracking-[0.25em] hover:text-text-muted transition-colors duration-300 select-none">
                    {brand}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-center font-inter text-text-faint text-xs mt-8 italic">
            Brand names shown for reference. Contact us to verify active partnerships.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
