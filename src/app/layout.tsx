import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VegaLab AI — Options Strategy Platform',
  description: 'Professional AI-powered options strategy builder for serious traders',
  keywords: ['options', 'trading', 'AI', 'strategy', 'derivatives'],
  openGraph: {
    title: 'VegaLab AI',
    description: 'Build smarter options strategies with AI',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-surface text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
