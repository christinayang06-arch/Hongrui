'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';
import clsx from 'clsx';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/products', label: t.nav.products },
    { href: '/supply-chain', label: t.nav.supplyChain },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <>
      <header
        className={clsx(
          'fixed top-9 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-bg/90 backdrop-blur-md border-b border-gold-border shadow-[0_4px_40px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center">
            <Image
              src="/images/logo.png"
              alt="Hongrui Solemaker"
              width={160}
              height={60}
              className="h-10 w-auto object-contain brightness-0 invert group-hover:brightness-[0.85] group-hover:sepia group-hover:saturate-[3] group-hover:hue-rotate-[5deg] transition-all duration-300"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={clsx(
                  'label-ui text-sm tracking-widest transition-colors duration-200',
                  pathname === href
                    ? 'text-gold'
                    : 'text-text-muted hover:text-text-primary'
                )}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <Link href="/contact" className="btn-gold text-xs py-2 px-5">
              {t.nav.requestSample}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2 group"
            aria-label="Toggle menu"
          >
            <span className={clsx('block w-6 h-px bg-text-primary transition-all duration-300', mobileOpen && 'rotate-45 translate-y-2.5')} />
            <span className={clsx('block w-6 h-px bg-text-primary transition-all duration-300', mobileOpen && 'opacity-0')} />
            <span className={clsx('block w-6 h-px bg-text-primary transition-all duration-300', mobileOpen && '-rotate-45 -translate-y-2.5')} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-bg/97 backdrop-blur-xl flex flex-col pt-24 px-8 pb-8"
          >
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    'label-ui text-3xl tracking-widest transition-colors duration-200',
                    pathname === href ? 'text-gold' : 'text-text-primary hover:text-gold'
                  )}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-4">
              <LanguageSwitcher />
              <Link href="/contact" className="btn-gold text-center py-4">
                {t.nav.requestSample}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
