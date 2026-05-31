'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';

export default function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/products', label: t.nav.products },
    { href: '/supply-chain', label: t.nav.supplyChain },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-bg-surface border-t border-gold-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <span className="label-ui text-3xl text-text-primary tracking-[0.15em]">HONGRUI</span>
            <p className="font-inter text-text-muted text-sm mt-2 mb-6">{t.footer.tagline}</p>
            <p className="font-inter text-text-muted text-xs leading-relaxed max-w-xs">
              Hongrui Shoe Materials Co., Ltd.<br />
              Daojiao Town, Dongguan, Guangdong, China
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="label-ui text-sm text-gold tracking-widest mb-6">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-inter text-sm text-text-muted hover:text-text-primary transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Language */}
          <div>
            <h4 className="label-ui text-sm text-gold tracking-widest mb-6">{t.footer.contact}</h4>
            <ul className="space-y-3 mb-8">
              <li>
                <a
                  href="mailto:leo.liu@solemakers.vip"
                  className="font-inter text-sm text-text-muted hover:text-gold transition-colors duration-200 break-all"
                >
                  leo.liu@solemakers.vip
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/8613711964075"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm text-text-muted hover:text-gold transition-colors duration-200"
                >
                  WhatsApp: +86 137 1196 4075
                </a>
              </li>
            </ul>

            <h4 className="label-ui text-sm text-gold tracking-widest mb-4">{t.footer.language}</h4>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="border-t border-gold-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-text-faint text-xs">{t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            {t.footer.compliance.map((item) => (
              <span key={item} className="label-ui text-[10px] text-text-faint tracking-widest">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
