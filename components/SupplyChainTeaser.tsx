'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import FadeIn from './FadeIn';

export default function SupplyChainTeaser() {
  const { t } = useLanguage();
  const { footwear, bags } = t.home.supplyChain;

  return (
    <section className="section-padding bg-bg">
      <div className="container-wide">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">FULL SERVICE</span>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary">
              {t.home.supplyChain.title}
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gold-border">
          {[
            { data: footwear, icon: '👟', href: '/supply-chain#footwear' },
            { data: bags, icon: '👜', href: '/supply-chain#bags' },
          ].map(({ data, icon, href }, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div className="gold-border-hover p-10 md:p-14 bg-bg group h-full flex flex-col">
                <div className="text-3xl mb-6">{icon}</div>
                <h3 className="heading-display text-3xl md:text-4xl text-text-primary mb-4">
                  {data.title}
                </h3>
                <p className="font-inter text-text-muted text-sm leading-relaxed mb-8 flex-1">
                  {data.description}
                </p>
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 label-ui text-sm text-gold hover:text-gold-hover transition-colors duration-200"
                >
                  {data.cta}
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
