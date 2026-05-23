import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Dashboard — VegaLab AI' };

import TradingDashboard from '@/components/dashboard/TradingDashboard';

export default function DashboardPage() {
  return <TradingDashboard />;
}
