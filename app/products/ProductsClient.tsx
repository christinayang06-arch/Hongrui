'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import FadeIn from '@/components/FadeIn';
import clsx from 'clsx';

// One real image per product tab (index 0–5)
const TAB_IMAGES = [
  '/images/products1.jpg',   // TPR/TPU
  '/images/products2.jpg',   // Rubber & PVC
  '/images/products3.jpg',   // Co-mold
  '/images/products4.jpg',   // Stock Fitting
  '/images/products5.jpg',   // Sole Cutting
  '/images/products6.jpg',   // EVA Processing
];

export default function ProductsClient() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const tabs = t.products.tabs;
  const active = tabs[activeTab];

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-bg overflow-hidden">
        <div className="absolute inset-0 industrial-texture" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">PRODUCTS</span>
            <h1 className="heading-display text-5xl md:text-7xl text-text-primary mb-4">
              {t.products.title}
            </h1>
            <p className="font-inter text-text-muted text-base md:text-lg max-w-xl">
              {t.products.subtitle}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-bg-surface border-b border-gold-border sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex overflow-x-auto gap-0 -mb-px scrollbar-none">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(i)}
                className={clsx(
                  'label-ui text-xs tracking-widest px-5 py-5 whitespace-nowrap border-b-2 transition-all duration-200 flex-shrink-0',
                  activeTab === i
                    ? 'text-gold border-gold'
                    : 'text-text-muted border-transparent hover:text-text-primary hover:border-gold/30'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="section-padding bg-bg">
        <div className="container-wide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
            >
              {/* Left: Product Image */}
              <div>
                <div className="w-full aspect-[4/3] relative overflow-hidden border border-gold-border mb-8 bg-bg-surface">
                  <Image
                    src={TAB_IMAGES[activeTab]}
                    alt={active.hero}
                    fill
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Gold label overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-bg/80 to-transparent px-6 py-4">
                    <span className="label-ui text-xs text-gold/80 tracking-[0.2em]">{active.hero}</span>
                  </div>
                </div>

                {/* Specs */}
                <div>
                  <h3 className="label-ui text-xs text-gold tracking-[0.3em] mb-6">
                    {t.products.specHighlights}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gold-border">
                    {active.specs.map((spec, i) => (
                      <div key={i} className="bg-bg-surface p-4">
                        <span className="label-ui text-[10px] text-text-faint tracking-widest block mb-1">
                          {spec.label}
                        </span>
                        <span className="font-inter text-sm text-text-primary">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Description + CTA */}
              <div>
                <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">
                  {tabs[activeTab].label}
                </span>
                <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-8 leading-tight">
                  {active.hero}
                </h2>
                <p className="font-inter text-text-muted text-sm md:text-base leading-relaxed mb-12">
                  {active.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="btn-gold-solid label-ui text-sm px-8 py-4 text-center">
                    {t.products.requestQuote}
                  </Link>
                  <a
                    href="https://wa.me/8613711964075"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold label-ui text-sm px-8 py-4 text-center"
                  >
                    WhatsApp
                  </a>
                </div>

                {/* Compliance Badges */}
                <div className="flex flex-wrap gap-3 mt-10">
                  {['REACH', 'RoHS', 'ISO-Aligned QC'].map((badge) => (
                    <span
                      key={badge}
                      className="label-ui text-[10px] tracking-widest text-text-faint border border-gold-border px-3 py-1.5"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-bg-surface border-t border-gold-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <FadeIn>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-6">
              Ready to Discuss Your Requirements?
            </h2>
            <p className="font-inter text-text-muted text-sm mb-10 max-w-md mx-auto">
              Contact Leo Liu directly for fast, factory-direct pricing and technical consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold-solid label-ui text-sm px-10 py-4">
                {t.products.requestQuote}
              </Link>
              <Link href="/about" className="btn-gold label-ui text-sm px-10 py-4">
                About Our Factory
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
