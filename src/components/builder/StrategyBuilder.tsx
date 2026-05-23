'use client';
import { useState } from 'react';
import { TrendingUp, Plus, Settings, Play, Download } from 'lucide-react';
import Link from 'next/link';

const strategies = ['Long Call','Long Put','Bull Call Spread','Bear Put Spread','Iron Condor','Straddle','Strangle','Covered Call','Cash Secured Put','Butterfly'];

const mockLegs = [
  { type: 'CALL', strike: 580, expiry: '2025-08-15', qty: 1, action: 'BUY',  iv: '28.4%', delta: 0.42, price: 12.50 },
  { type: 'CALL', strike: 600, expiry: '2025-08-15', qty: 1, action: 'SELL', iv: '26.1%', delta: 0.28, price: 7.20  },
];

export default function StrategyBuilder() {
  const [selected, setSelected] = useState('Bull Call Spread');
  const [underlying, setUnderlying] = useState('QQQ');

  return (
    <div className="min-h-screen bg-surface pt-16">
      {/* Top bar */}
      <div className="border-b border-surface-border bg-surface-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <Link href="/" className="text-slate-400 hover:text-white text-sm">← Home</Link>
          <span className="text-slate-600">/</span>
          <span className="text-sm font-medium">Strategy Builder</span>
          <div className="flex-1" />
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/20 text-accent text-sm hover:bg-accent/30 transition-colors">
            <Play size={13} /> Paper Trade
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-border text-sm hover:bg-white/5 transition-colors">
            <Download size={13} /> Export
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: strategy picker */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-card p-4">
            <h3 className="font-semibold text-sm mb-3 text-slate-300">Underlying</h3>
            <input
              value={underlying}
              onChange={e => setUnderlying(e.target.value.toUpperCase())}
              className="w-full bg-surface border border-surface-border rounded-lg px-3 py-2 text-lg font-bold tracking-wide focus:outline-none focus:border-accent transition-colors"
              placeholder="QQQ"
            />
            <div className="mt-2 text-xs text-slate-500">Current Price: <span className="text-green-400 font-medium">$478.32 ▲ 1.24%</span></div>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold text-sm mb-3 text-slate-300">Strategy Template</h3>
            <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
              {strategies.map(s => (
                <button key={s} onClick={() => setSelected(s)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    selected === s
                      ? 'bg-accent/20 text-accent border border-accent/30'
                      : 'hover:bg-white/5 text-slate-300'
                  }`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold text-sm mb-3 text-slate-300">AI Suggestion</h3>
            <div className="bg-gradient-to-br from-accent/10 to-brand-500/5 rounded-lg p-3 text-sm text-slate-300 leading-relaxed">
              📊 IV Rank at <strong className="text-white">68%</strong> — elevated volatility favors <strong className="text-accent">Iron Condor</strong> or <strong className="text-accent">Credit Spread</strong> strategies to capture premium decay.
            </div>
          </div>
        </div>

        {/* Right: legs + payoff */}
        <div className="lg:col-span-2 space-y-4">
          {/* Legs table */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-slate-300">{selected} — Legs</h3>
              <button className="flex items-center gap-1 text-xs text-accent hover:text-white transition-colors">
                <Plus size={12} /> Add Leg
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-slate-500 border-b border-surface-border">
                    {['Action','Type','Strike','Expiry','Qty','IV','Delta','Price'].map(h => (
                      <th key={h} className="text-left pb-2 pr-4 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockLegs.map((leg, i) => (
                    <tr key={i} className="border-b border-surface-border/50">
                      <td className={`py-2.5 pr-4 font-medium ${leg.action === 'BUY' ? 'text-green-400' : 'text-red-400'}`}>{leg.action}</td>
                      <td className="py-2.5 pr-4 text-slate-300">{leg.type}</td>
                      <td className="py-2.5 pr-4 font-mono">${leg.strike}</td>
                      <td className="py-2.5 pr-4 text-slate-400">{leg.expiry}</td>
                      <td className="py-2.5 pr-4">{leg.qty}</td>
                      <td className="py-2.5 pr-4 text-yellow-400">{leg.iv}</td>
                      <td className="py-2.5 pr-4 text-blue-400">{leg.delta}</td>
                      <td className="py-2.5 font-mono text-accent">${leg.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payoff diagram placeholder */}
          <div className="glass-card p-4">
            <h3 className="font-semibold text-sm mb-3 text-slate-300">Payoff at Expiry</h3>
            <div className="h-48 relative bg-surface rounded-lg border border-surface-border overflow-hidden">
              {/* Axes */}
              <div className="absolute bottom-10 left-0 right-0 border-t border-dashed border-slate-600" />
              <div className="absolute top-0 bottom-0 left-16 border-l border-dashed border-slate-600" />
              {/* Payoff curve (SVG) */}
              <svg className="w-full h-full" viewBox="0 0 400 180" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="payoffGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,140 L100,140 L160,60 L240,60 L300,140 L400,140" stroke="#6366f1" strokeWidth="2.5" fill="none" />
                <path d="M0,140 L100,140 L160,60 L240,60 L300,140 L400,140 L400,180 L0,180Z" fill="url(#payoffGrad)" />
              </svg>
              <div className="absolute bottom-2 right-4 text-xs text-slate-500">Strike Price →</div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-white/3 rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500 mb-1">Max Profit</div>
                <div className="font-bold text-green-400">$1,330</div>
              </div>
              <div className="bg-white/3 rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500 mb-1">Max Loss</div>
                <div className="font-bold text-red-400">-$530</div>
              </div>
              <div className="bg-white/3 rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500 mb-1">Breakeven</div>
                <div className="font-bold text-yellow-400">$585.30</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
