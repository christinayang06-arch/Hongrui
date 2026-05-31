import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'Products — Sole Molds & Manufacturing',
  description:
    'Precision sole molds in TPR, TPU, Rubber, PVC, Co-mold, and EVA. Direct factory pricing, REACH/RoHS compliant, 7–10 day sampling.',
};

export default function ProductsPage() {
  return <ProductsClient />;
}
