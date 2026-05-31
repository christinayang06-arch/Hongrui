import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'Hongrui Shoe Materials | Precision Sole Molds for Global Footwear Brands',
  description:
    'Direct-factory precision sole molds — TPR, TPU, Rubber, EVA. 13M+ pairs/year, 7–10 day sampling, 10-year mold warranty. Dongguan, China.',
};

export default function HomePage() {
  return <HomeClient />;
}
