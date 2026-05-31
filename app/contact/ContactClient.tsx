'use client';

import { useLanguage } from '@/lib/i18n';
import ContactForm from '@/components/ContactForm';
import FadeIn from '@/components/FadeIn';

function InfoItem({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-start gap-4 group">
      <div className="text-gold mt-0.5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110">
        {icon}
      </div>
      <div>
        <span className="label-ui text-[10px] text-text-faint tracking-widest block mb-1">{label}</span>
        <span className="font-inter text-sm text-text-muted group-hover:text-text-primary transition-colors duration-200">
          {value}
        </span>
      </div>
    </div>
  );

  if (href) return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{content}</a>;
  return <div>{content}</div>;
}

export default function ContactClient() {
  const { t } = useLanguage();
  const info = t.contact.info;

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-bg overflow-hidden">
        <div className="absolute inset-0 industrial-texture" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <span className="label-ui text-xs text-gold tracking-[0.3em] mb-4 block">CONTACT</span>
            <h1 className="heading-display text-5xl md:text-7xl text-text-primary mb-4">{t.contact.title}</h1>
            <p className="font-inter text-text-muted text-base md:text-lg max-w-xl">{t.contact.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Split */}
      <section className="section-padding bg-bg">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Left: Contact Info */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="heading-display text-3xl md:text-4xl text-text-primary mb-10">{info.title}</h2>

                <div className="space-y-8 mb-12">
                  <InfoItem
                    icon={
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    }
                    label="NAME / ROLE"
                    value={`${info.name} — ${info.role}`}
                  />

                  <InfoItem
                    icon={
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    }
                    label="EMAIL"
                    value={info.email}
                    href={`mailto:${info.email}`}
                  />

                  <InfoItem
                    icon={
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18h3" />
                      </svg>
                    }
                    label="WHATSAPP"
                    value={info.whatsapp}
                    href="https://wa.me/8613711964075"
                  />

                  <InfoItem
                    icon={
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    }
                    label="LOCATION"
                    value={info.location}
                  />
                </div>

                {/* Map placeholder */}
                <div className="aspect-video bg-bg-surface border border-gold-border flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-gold/20 mb-2">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 mx-auto">
                        <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.076 3.638-5.042 3.638-9.067C19.93 6.022 16.463 2.25 12 2.25S4.07 6.022 4.07 10.277c0 4.025 1.694 6.991 3.638 9.067a19.579 19.579 0 002.683 2.282 16.975 16.975 0 001.144.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="label-ui text-xs text-text-faint tracking-[0.2em]">DONGGUAN, GUANGDONG</span>
                    <br />
                    <span className="font-inter text-xs text-text-faint mt-1 block">Map embed placeholder</span>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <FadeIn delay={0.15}>
                <div className="bg-bg-surface border border-gold-border p-8 md:p-10">
                  <ContactForm />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Quick contact bar */}
      <section className="py-12 bg-bg-surface border-t border-gold-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="font-inter text-text-muted text-sm">
                Prefer to reach out directly?
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:leo.liu@solemakers.vip"
                  className="btn-gold label-ui text-xs px-6 py-3 text-center"
                >
                  leo.liu@solemakers.vip
                </a>
                <a
                  href="https://wa.me/8613711964075"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-solid label-ui text-xs px-6 py-3 text-center"
                >
                  WhatsApp Chat
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
