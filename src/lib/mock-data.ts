export const mockPositions = [
  { id: '1', symbol: 'QQQ',  strategy: 'Bull Call Spread', legs: 2, expiry: '2025-08-15', pnl: 840,   pct: 12.4, delta: 0.42, theta: -24 },
  { id: '2', symbol: 'NVDA', strategy: 'Covered Call',      legs: 2, expiry: '2025-07-19', pnl: -280,  pct: -8.2, delta: 0.18, theta: -12 },
  { id: '3', symbol: 'TSLA', strategy: 'Cash Secured Put',  legs: 1, expiry: '2025-08-15', pnl: 320,   pct: 6.8,  delta:-0.30, theta: -18 },
  { id: '4', symbol: 'SPY',  strategy: 'Iron Condor',       legs: 4, expiry: '2025-09-20', pnl: 1240,  pct: 22.1, delta: 0.02, theta: -45 },
];

export const mockQuotes: Record<string, { price: number; change: number; pct: number }> = {
  QQQ:  { price: 478.32, change:  5.86, pct:  1.24 },
  SPY:  { price: 531.20, change:  2.10, pct:  0.40 },
  NVDA: { price: 131.40, change:  4.84, pct:  3.82 },
  TSLA: { price: 248.60, change: -3.20, pct: -1.27 },
  AMD:  { price:  182.90, change:  2.40, pct:  1.33 },
  AAPL: { price:  213.07, change:  1.24, pct:  0.59 },
  VIX:  { price:   19.80, change: -0.42, pct: -2.10 },
};
