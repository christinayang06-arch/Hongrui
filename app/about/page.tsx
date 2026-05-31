import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About — Factory, Quality & Team',
  description:
    'Founded 2005 in Dongguan. 4,500 sqm factory, 15 injection machines, 8 automatic machines, 13M+ pairs/year. REACH & RoHS compliant.',
};

export default function AboutPage() {
  return <AboutClient />;
}
