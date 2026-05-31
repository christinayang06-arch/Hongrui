'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-bg" />
      {/* Real factory photo */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/production.jpg"
          alt="Hongrui factory — injection machines"
          fill
          className="object-cover object-center opacity-20"
          priority
          sizes="100vw"
        />
      </div>
      {/* Dark gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/40" />
      <div className="absolute inset-0 industrial-texture" />

      {/* Geometric accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" style={{ right: '20%' }} />
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-gold/5 to-transparent" style={{ right: '40%' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      {/* Radial glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '600px',
          background: 'radial-gradient(ellipse, rgba(201,169,110,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="label-ui text-xs text-gold tracking-[0.3em] mb-8 block">
            EST. 2005 · DONGGUAN, CHINA
          </span>
        </motion.div>

        <motion.h1
          className="heading-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-text-primary max-w-4xl leading-[1.05] mb-8"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {t.home.hero.headline}
        </motion.h1>

        <motion.p
          className="font-inter text-text-muted text-base md:text-lg max-w-xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {t.home.hero.subheadline}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link href="/contact" className="btn-gold-solid font-bebas text-base px-8 py-4 inline-block text-center">
            {t.home.hero.ctaPrimary}
          </Link>
          <Link href="/products" className="btn-gold font-bebas text-base px-8 py-4 inline-block text-center">
            {t.home.hero.ctaSecondary}
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <span className="label-ui text-[10px] text-text-faint tracking-widest">SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-gold/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
