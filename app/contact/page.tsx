import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact — Leo Liu | Hongrui Shoe Materials',
  description:
    'Contact Hongrui Shoe Materials. Leo Liu — leo.liu@solemakers.vip | WhatsApp: +86 137 1196 4075. Request samples, quotes, or factory visits.',
};

export default function ContactPage() {
  return <ContactClient />;
}
