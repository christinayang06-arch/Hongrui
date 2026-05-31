'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import FadeIn from '@/components/FadeIn';

export default function AboutClient() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-bg overflow-hidden">
        <div className="absolute inset-0 industrial-texture" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">ABOUT</span>
            <h1 className="heading-display text-5xl md:text-7xl text-text-primary mb-4">{a.title}</h1>
            <p className="font-inter text-text-muted text-base md:text-lg max-w-2xl">{a.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-bg-surface">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div>
                <span className="label-ui text-xs text-gold tracking-[0.3em] mb-6 block">OUR STORY</span>
                <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-8">{a.story.title}</h2>
                <div className="space-y-5">
                  {a.story.paragraphs.map((p, i) => (
                    <p key={i} className="font-inter text-text-muted text-sm leading-relaxed">{p}</p>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              {/* Factory photo */}
              <div className="relative aspect-[4/3] overflow-hidden border border-gold-border mb-6">
                <Image
                  src="/images/production1.jpg"
                  alt="Hongrui factory floor"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Factory stat grid */}
              <div className="grid grid-cols-2 gap-px bg-gold-border">
                {a.facility.stats.map((stat, i) => (
                  <div key={i} className="bg-bg p-8 flex flex-col items-center text-center">
                    <span className="heading-display text-3xl md:text-4xl text-gold mb-2">{stat.value}</span>
                    <span className="label-ui text-xs text-text-muted tracking-widest">{stat.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="section-padding bg-bg">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <div>
                <span className="label-ui text-xs text-gold tracking-[0.3em] mb-6 block">QUALITY</span>
                <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-6">{a.quality.title}</h2>
                <p className="font-inter text-text-muted text-sm leading-relaxed mb-10">{a.quality.description}</p>

                <ul className="space-y-3">
                  {a.quality.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="w-4 h-px bg-gold flex-shrink-0" />
                      <span className="font-inter text-sm text-text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Testing room photo + Certifications */}
            <FadeIn delay={0.15}>
              <div className="relative aspect-video overflow-hidden border border-gold-border mb-8">
                <Image
                  src="/images/testingroom.jpg"
                  alt="In-house testing room"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-bg/70 to-transparent px-6 py-3">
                  <span className="label-ui text-xs text-gold/80 tracking-[0.2em]">IN-HOUSE QC TESTING ROOM</span>
                </div>
              </div>
              <div>
                <span className="label-ui text-xs text-gold tracking-[0.3em] mb-6 block">CERTIFICATIONS</span>
                <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-8">{a.certifications.title}</h2>
                <div className="space-y-px">
                  {a.certifications.items.map((cert, i) => (
                    <div key={i} className="gold-border-hover p-5 bg-bg-surface group">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                        <h4 className="label-ui text-sm text-gold tracking-wider">{cert.label}</h4>
                      </div>
                      <p className="font-inter text-text-muted text-xs leading-relaxed pl-4">{cert.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-bg-surface">
        <div className="container-wide max-w-4xl">
          <FadeIn>
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-6 block text-center">PEOPLE</span>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-8 text-center">{a.team.title}</h2>
            <p className="font-inter text-text-muted text-base leading-relaxed text-center">{a.team.description}</p>
          </FadeIn>
        </div>
      </section>

      {/* Shipping */}
      <section className="section-padding bg-bg border-t border-gold-border">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div>
                <span className="label-ui text-xs text-gold tracking-[0.3em] mb-6 block">LOGISTICS</span>
                <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-6">{a.shipping.title}</h2>
                <p className="font-inter text-text-muted text-sm leading-relaxed mb-10">{a.shipping.description}</p>
                <div className="flex flex-wrap gap-3">
                  {a.shipping.modes.map((mode) => (
                    <span key={mode} className="label-ui text-xs border border-gold-border px-4 py-2 text-text-muted">
                      {mode}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="relative aspect-video overflow-hidden border border-gold-border">
                <Image
                  src="/images/warehouse.jpg"
                  alt="Hongrui mold warehouse"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-bg/70 to-transparent px-6 py-3">
                  <span className="label-ui text-xs text-gold/80 tracking-[0.2em]">MOLD WAREHOUSE · DONGGUAN</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-bg-surface border-t border-gold-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <FadeIn>
            <h2 className="heading-display text-4xl md:text-5xl text-text-primary mb-6">
              Visit Our Factory or Request a Sample
            </h2>
            <p className="font-inter text-text-muted text-sm mb-10 max-w-md mx-auto">
              Our team welcomes factory visits from qualified buyers. Contact Leo Liu to arrange your visit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold-solid label-ui text-sm px-10 py-4">
                Contact Us
              </Link>
              <Link href="/products" className="btn-gold label-ui text-sm px-10 py-4">
                View Products
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
