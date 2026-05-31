'use client';

import Hero from '@/components/Hero';
import CounterStrip from '@/components/CounterStrip';
import DifferentiatorCards from '@/components/DifferentiatorCards';
import CapabilitiesGrid from '@/components/CapabilitiesGrid';
import BrandTrust from '@/components/BrandTrust';
import ProcessTimeline from '@/components/ProcessTimeline';
import SupplyChainTeaser from '@/components/SupplyChainTeaser';

export default function HomeClient() {
  return (
    <>
      <Hero />
      <CounterStrip />
      <DifferentiatorCards />
      <CapabilitiesGrid />
      <BrandTrust />
      <ProcessTimeline />
      <SupplyChainTeaser />
    </>
  );
}
