import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TopBar from '@/components/TopBar';
import FloatingContact from '@/components/FloatingContact';

export const metadata: Metadata = {
  metadataBase: new URL('https://globalsolesupplier.com'),
  title: {
    default: 'Hongrui Shoe Materials | Precision Sole Molds for Global Footwear Brands',
    template: '%s | Hongrui Shoe Materials',
  },
  description:
    'Hongrui Shoe Materials Co., Ltd. — Direct-factory precision sole molds, TPR/TPU/Rubber/EVA manufacturing. 13M+ pairs/year, 7–10 day sampling, 10-year mold warranty. Dongguan, China.',
  keywords: [
    'sole molds', 'shoe sole manufacturer', 'TPR sole', 'TPU sole', 'rubber sole',
    'EVA sole', 'shoe materials China', 'Dongguan shoe factory', 'footwear supply chain',
    'sole mold manufacturer', 'direct factory', 'OEM shoe soles',
  ],
  authors: [{ name: 'Hongrui Shoe Materials Co., Ltd.' }],
  creator: 'Hongrui Shoe Materials Co., Ltd.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://globalsolesupplier.com',
    siteName: 'Hongrui Shoe Materials',
    title: 'Hongrui Shoe Materials | Precision Sole Molds for Global Footwear Brands',
    description:
      'Direct-factory precision sole molds and footwear supply chain services. Founded 2005 in Dongguan, China.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hongrui Shoe Materials Co., Ltd.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hongrui Shoe Materials | Precision Sole Molds',
    description: 'Direct-factory precision sole molds. 13M+ pairs/year. 7–10 day sampling.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: 'https://globalsolesupplier.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Bebas+Neue&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-text-primary font-inter antialiased">
        <LanguageProvider>
          <TopBar />
          <Navbar />
          <FloatingContact />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
