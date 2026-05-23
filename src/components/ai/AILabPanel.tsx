'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Send, Cpu, TrendingUp, BarChart3 } from 'lucide-react';

const suggestions = [
  'What\'s the best options strategy for high IV on QQQ?',
  'Compare Iron Condor vs Straddle for NVDA earnings',
  'Calculate position size for 2% max risk on a $50k account',
  'Explain Theta decay and how to profit from it',
];

const mockConvo = [
  {
    role: 'assistant',
    content: '👋 Welcome to VegaLab AI Lab! I\'m your personal options strategy advisor. I can help you:\n\n• **Analyze market conditions** and suggest optimal strategies\n• **Calculate Greeks** and explain what they mean for your trade\n• **Backtest strategies** against historical data\n• **Size positions** based on your risk tolerance\n\nWhat would you like to explore today?'
  }
];

export default function AILabPanel() {
  const [messages, setMessages] = useState(mockConvo);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInput('');
    setLoading(true);
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `📊 **Analysis for: "${text}"**\n\nBased on current market conditions:\n\n• **IV Rank**: 68% (Elevated — favors premium selling)\n• **Recommended Strategy**: Bull Put Spread or Iron Condor\n• **Key Risk**: Avoid naked positions with VIX above 25\n\n**Position Sizing** (2% risk on $50k = $1,000 max loss):\n- Iron Condor on QQQ: ~3-4 contracts\n- Breakeven range: $462–$492\n\nWant me to build this strategy in the Builder?`
      }]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-surface pt-16 flex flex-col">
      {/* Top bar */}
      <div className="border-b border-surface-border bg-surface-card/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <Link href="/" className="text-slate-400 hover:text-white text-sm">← Home</Link>
          <span className="text-slate-600">/</span>
          <div className="flex items-center gap-1.5">
            <Cpu size={14} className="text-accent" />
            <span className="text-sm font-medium">AI Lab</span>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-1.5 text-xs text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            AI Online
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-6 flex gap-6">
        {/* Sidebar */}
        <div className="hidden lg:block w-64 shrink-0 space-y-4">
          <div className="glass-card p-4">
            <h4 className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">Quick Prompts</h4>
            <div className="space-y-2">
              {suggestions.map(s => (
                <button key={s} onClick={() => sendMessage(s)}
                  className="w-full text-left text-xs text-slate-400 hover:text-white p-2.5 rounded-lg hover:bg-white/5 transition-colors leading-relaxed border border-transparent hover:border-surface-border">
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card p-4">
            <h4 className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">Market Snapshot</h4>
            <div className="space-y-2 text-xs">
              {[
                { sym:'QQQ',  price:'478.32', chg:'+1.24%', up:true  },
                { sym:'NVDA', price:'131.40', chg:'+3.82%', up:true  },
                { sym:'VIX',  price:'19.8',  chg:'-2.10%', up:false },
              ].map(m => (
                <div key={m.sym} className="flex justify-between items-center">
                  <span className="font-bold text-white">{m.sym}</span>
                  <span className="text-slate-400">${m.price}</span>
                  <span className={m.up ? 'text-green-400' : 'text-red-400'}>{m.chg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex-1 glass-card p-4 overflow-y-auto space-y-4 min-h-0" style={{ maxHeight: 'calc(100vh - 280px)' }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles size={13} className="text-accent" />
                  </div>
                )}
                <div className={`max-w-lg rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-accent/20 border border-accent/30 text-white'
                    : 'bg-surface-card border border-surface-border text-slate-300'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                  <Sparkles size={13} className="text-accent animate-pulse" />
                </div>
                <div className="bg-surface-card border border-surface-border rounded-xl px-4 py-3 text-sm text-slate-500">
                  Analyzing market data...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
              className="flex-1 bg-surface-card border border-surface-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors placeholder-slate-600"
              placeholder="Ask about options strategies, Greeks, risk management..."
            />
            <button onClick={() => sendMessage(input)}
              className="px-4 py-3 rounded-xl bg-accent hover:bg-accent-dark transition-colors">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
