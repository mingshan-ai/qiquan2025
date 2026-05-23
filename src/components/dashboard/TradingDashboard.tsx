'use client';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart2, Bell, Settings } from 'lucide-react';

const positions = [
  { symbol:'QQQ',  strategy:'Bull Call Spread', expiry:'Aug 15', pnl:+840,  pnlPct:+12.4, delta:0.42, theta:-24, status:'profit'  },
  { symbol:'NVDA', strategy:'Covered Call',      expiry:'Jul 19', pnl:-280,  pnlPct:-8.2,  delta:0.18, theta:-12, status:'loss'    },
  { symbol:'TSLA', strategy:'Cash Secured Put',  expiry:'Aug 15', pnl:+320,  pnlPct:+6.8,  delta:-0.30,theta:-18, status:'profit' },
  { symbol:'SPY',  strategy:'Iron Condor',       expiry:'Sep 20', pnl:+1240, pnlPct:+22.1, delta:0.02, theta:-45, status:'profit' },
];

const topStats = [
  { label: 'Total P&L',       value: '+$2,120', sub: 'Today +$840',       icon: DollarSign, color: 'text-green-400', bg: 'bg-green-400/10' },
  { label: 'Open Positions',  value: '4',       sub: '2 expiring < 7d',   icon: Activity,   color: 'text-blue-400',  bg: 'bg-blue-400/10'  },
  { label: 'Win Rate',        value: '68%',     sub: '34 of 50 trades',   icon: TrendingUp, color: 'text-accent',    bg: 'bg-accent/10'    },
  { label: 'Portfolio Delta', value: '0.32',    sub: 'Near neutral',      icon: BarChart2,  color: 'text-yellow-400',bg: 'bg-yellow-400/10'},
];

export default function TradingDashboard() {
  return (
    <div className="min-h-screen bg-surface pt-16">
      {/* Top bar */}
      <div className="border-b border-surface-border bg-surface-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <Link href="/" className="text-slate-400 hover:text-white text-sm">← Home</Link>
          <span className="text-slate-600">/</span>
          <span className="text-sm font-medium">Dashboard</span>
          <div className="flex-1" />
          <button className="w-8 h-8 rounded-lg border border-surface-border flex items-center justify-center hover:bg-white/5 transition-colors">
            <Bell size={14} className="text-slate-400" />
          </button>
          <button className="w-8 h-8 rounded-lg border border-surface-border flex items-center justify-center hover:bg-white/5 transition-colors">
            <Settings size={14} className="text-slate-400" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {topStats.map(s => (
            <div key={s.label} className="glass-card p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-xs text-slate-500 mb-1">{s.label}</div>
                  <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
                </div>
                <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center ${s.color}`}>
                  <s.icon size={18} />
                </div>
              </div>
              <div className="text-xs text-slate-500">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Positions table */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Open Positions</h3>
            <Link href="/builder" className="text-xs text-accent hover:underline">+ New Strategy</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-500 border-b border-surface-border">
                  {['Symbol','Strategy','Expiry','P&L','P&L %','Delta','Theta/Day','Status'].map(h => (
                    <th key={h} className="text-left pb-2 pr-4 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {positions.map(p => (
                  <tr key={p.symbol} className="border-b border-surface-border/50 hover:bg-white/2 transition-colors">
                    <td className="py-3 pr-4 font-bold text-white">{p.symbol}</td>
                    <td className="py-3 pr-4 text-slate-400 whitespace-nowrap">{p.strategy}</td>
                    <td className="py-3 pr-4 text-slate-400">{p.expiry}</td>
                    <td className={`py-3 pr-4 font-mono font-semibold ${p.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {p.pnl >= 0 ? '+' : ''}${Math.abs(p.pnl)}
                    </td>
                    <td className={`py-3 pr-4 ${p.pnlPct >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {p.pnlPct >= 0 ? '▲' : '▼'} {Math.abs(p.pnlPct)}%
                    </td>
                    <td className="py-3 pr-4 text-blue-400">{p.delta}</td>
                    <td className="py-3 pr-4 text-red-400">{p.theta}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        p.status === 'profit' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom row: mini chart + AI insight */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass-card p-4">
            <h3 className="font-semibold text-sm mb-3">VIX Index</h3>
            <div className="h-28 flex items-end gap-0.5">
              {[18,20,22,19,24,21,18,22,25,23,20,18,21,22,20,19].map((v, i) => (
                <div key={i} className="flex-1 rounded-t transition-all" style={{
                  height: `${((v - 14) / 12) * 100}%`,
                  background: v > 22
                    ? 'linear-gradient(180deg,#f87171,rgba(248,113,113,0.2))'
                    : 'linear-gradient(180deg,#6366f1,rgba(99,102,241,0.2))'
                }} />
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Current: <span className="text-white font-medium">19.8</span></span>
              <span>30d avg: 21.4</span>
            </div>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold text-sm mb-3">AI Market Insight</h3>
            <div className="space-y-2">
              {[
                { tag: 'QQQ',  text: 'IV Rank at 68% — neutral-to-bearish credit spreads preferred', color: 'text-yellow-400' },
                { tag: 'NVDA', text: 'Earnings in 12 days. Straddle pricing in ±8% move',            color: 'text-blue-400'   },
                { tag: 'SPY',  text: 'Support at $468. Iron condor theta burn looking favorable',    color: 'text-green-400'  },
              ].map(i => (
                <div key={i.tag} className="flex gap-3 p-2.5 bg-white/3 rounded-lg text-sm">
                  <span className={`font-bold shrink-0 ${i.color}`}>{i.tag}</span>
                  <span className="text-slate-400">{i.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
