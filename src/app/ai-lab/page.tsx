import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'AI Lab — VegaLab AI' };

import AILabPanel from '@/components/ai/AILabPanel';

export default function AILabPage() {
  return <AILabPanel />;
}
