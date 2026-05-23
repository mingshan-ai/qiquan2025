export const SITE_NAME = 'VegaLab AI';
export const SITE_URL  = 'https://qiquan2025.vercel.app';

export const WATCHLIST = ['QQQ','SPY','NVDA','TSLA','AMD','AAPL','MSFT','GOOGL'];

export const OPTION_TYPES = ['Call', 'Put'] as const;
export const STRATEGIES   = [
  'Long Call','Long Put','Bull Call Spread','Bear Put Spread',
  'Iron Condor','Straddle','Strangle','Covered Call',
  'Cash Secured Put','Butterfly','Calendar Spread',
] as const;

export const EXPIRY_DATES = [
  '2025-06-20','2025-07-18','2025-08-15',
  '2025-09-19','2025-12-19','2026-01-16',
] as const;
