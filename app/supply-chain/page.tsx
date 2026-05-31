import type { Metadata } from 'next';
import SupplyChainClient from './SupplyChainClient';

export const metadata: Metadata = {
  title: 'Supply Chain Services — Footwear & Bag Sourcing',
  description:
    'Full-service footwear and bag supply chain sourcing from Dongguan. Uppers, insoles, hardware, packaging, OEM/ODM for small and mid-size brands.',
};

export default function SupplyChainPage() {
  return <SupplyChainClient />;
}
