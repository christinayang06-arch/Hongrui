'use client';

import { useLanguage } from '@/lib/i18n';
import FadeIn from './FadeIn';

export default function ProcessTimeline() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-bg-surface">
      <div className="container-wide">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">OUR PROCESS</span>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary">
              {t.home.process.title}
            </h2>
          </div>
        </FadeIn>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-0 right-0 h-px bg-gold-border" />

          <div className="grid grid-cols-6 gap-4 relative">
            {t.home.process.steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center pt-0">
                  {/* Node */}
                  <div className="relative z-10 w-16 h-16 border border-gold/40 bg-bg-surface flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-300">
                    <span className="label-ui text-sm text-gold">{step.number}</span>
                  </div>
                  <h4 className="label-ui text-xs text-text-primary tracking-wider mb-2 leading-tight">
                    {step.title}
                  </h4>
                  <p className="font-inter text-text-muted text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden overflow-x-auto -mx-6 px-6">
          <div className="flex gap-0 min-w-max">
            {t.home.process.steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center min-w-[160px] pr-4">
                {/* Connector */}
                {i < t.home.process.steps.length - 1 && (
                  <div className="absolute top-8 left-[calc(50%+32px)] right-0 h-px bg-gold-border" />
                )}
                <div className="w-16 h-16 border border-gold/40 bg-bg-surface flex items-center justify-center mb-4 flex-shrink-0 relative z-10">
                  <span className="label-ui text-sm text-gold">{step.number}</span>
                </div>
                <h4 className="label-ui text-[10px] text-text-primary tracking-wider mb-1 text-center leading-tight">
                  {step.title}
                </h4>
                <p className="font-inter text-text-muted text-[10px] text-center leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
