'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import FadeIn from '@/components/FadeIn';

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="gold-border-hover p-6 bg-bg-elevated group h-full">
      <div className="w-6 h-px bg-gold mb-4 transition-all duration-300 group-hover:w-12" />
      <h4 className="label-ui text-sm text-text-primary tracking-wider mb-2">{title}</h4>
      <p className="font-inter text-text-muted text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default function SupplyChainClient() {
  const { t } = useLanguage();
  const sc = t.supplyChain;

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-bg overflow-hidden">
        <div className="absolute inset-0 industrial-texture" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">SERVICES</span>
            <h1 className="heading-display text-5xl md:text-7xl text-text-primary mb-4">
              {sc.title}
            </h1>
            <p className="font-inter text-text-muted text-base md:text-lg max-w-2xl">
              {sc.subtitle}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Section A — Footwear */}
      <section id="footwear" className="section-padding bg-bg-surface">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
            <FadeIn>
              <div>
                <span className="label-ui text-xs bg-gold/10 text-gold border border-gold/30 px-3 py-1 mb-6 inline-block">
                  {sc.footwear.badge}
                </span>
                <h2 className="heading-display text-4xl md:text-6xl text-text-primary mb-6 leading-tight">
                  {sc.footwear.headline}
                </h2>
                <p className="font-inter text-text-muted text-sm md:text-base leading-relaxed mb-8">
                  {sc.footwear.description}
                </p>
                <Link href="/contact" className="btn-gold-solid label-ui text-sm px-8 py-4 inline-block">
                  {sc.footwear.cta}
                </Link>
              </div>
            </FadeIn>

            {/* Visual */}
            <FadeIn delay={0.15}>
              <div className="aspect-square bg-bg border border-gold-border flex items-center justify-center">
                <div className="text-center">
                  <div className="label-ui text-8xl text-gold/10 mb-4">SC</div>
                  <span className="label-ui text-xs text-text-faint tracking-[0.3em]">FOOTWEAR SUPPLY CHAIN</span>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold-border">
            {sc.footwear.features.map((feature, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <FeatureCard title={feature.title} description={feature.description} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Section B — Bags */}
      <section id="bags" className="section-padding bg-bg">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
            {/* Visual */}
            <FadeIn>
              <div className="aspect-square bg-bg-surface border border-gold-border flex items-center justify-center">
                <div className="text-center">
                  <div className="label-ui text-8xl text-gold/10 mb-4">BA</div>
                  <span className="label-ui text-xs text-text-faint tracking-[0.3em]">BAG & ACCESSORIES CHAIN</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div>
                <span className="label-ui text-xs bg-gold/10 text-gold border border-gold/30 px-3 py-1 mb-6 inline-block">
                  {sc.bags.badge}
                </span>
                <h2 className="heading-display text-4xl md:text-6xl text-text-primary mb-6 leading-tight">
                  {sc.bags.headline}
                </h2>
                <p className="font-inter text-text-muted text-sm md:text-base leading-relaxed mb-8">
                  {sc.bags.description}
                </p>
                <Link href="/contact" className="btn-gold-solid label-ui text-sm px-8 py-4 inline-block">
                  {sc.bags.cta}
                </Link>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold-border">
            {sc.bags.features.map((feature, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <FeatureCard title={feature.title} description={feature.description} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-bg-surface border-t border-gold-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <FadeIn>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-6">
              One Partner. Complete Supply Chain.
            </h2>
            <p className="font-inter text-text-muted text-sm mb-10 max-w-lg mx-auto">
              Consolidate your sourcing under a single, trusted factory partner with 20 years of Dongguan experience.
            </p>
            <Link href="/contact" className="btn-gold-solid label-ui text-sm px-12 py-4 inline-block">
              Start Your Inquiry
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
