import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Strategy Builder — VegaLab AI' };

import StrategyBuilder from '@/components/builder/StrategyBuilder';

export default function BuilderPage() {
  return <StrategyBuilder />;
}
