import { Cpu, BarChart3, Shield, Zap, Globe, Bell } from 'lucide-react';

const features = [
  {
    icon:  Cpu,
    title: 'AI Strategy Engine',
    desc:  'GPT-powered strategy recommendations based on market conditions, IV rank, and your risk profile.',
    color: 'from-violet-500/20 to-purple-500/10',
    border:'border-violet-500/20',
    iconColor: 'text-violet-400',
  },
  {
    icon:  BarChart3,
    title: 'Real-time Greeks',
    desc:  'Live Delta, Gamma, Theta, Vega monitoring with instant P&L simulation and payoff diagrams.',
    color: 'from-blue-500/20 to-cyan-500/10',
    border:'border-blue-500/20',
    iconColor: 'text-blue-400',
  },
  {
    icon:  Shield,
    title: 'Risk Calculator',
    desc:  'Position sizing, max loss limits, and portfolio heat map to keep your risk always in check.',
    color: 'from-emerald-500/20 to-green-500/10',
    border:'border-emerald-500/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon:  Zap,
    title: 'Paper Trading',
    desc:  'Test strategies risk-free with real market data before committing real capital.',
    color: 'from-yellow-500/20 to-orange-500/10',
    border:'border-yellow-500/20',
    iconColor: 'text-yellow-400',
  },
  {
    icon:  Globe,
    title: 'Multi-Asset Support',
    desc:  'SPY, QQQ, NVDA, TSLA, AMD and 500+ US equities with options chains and earnings calendars.',
    color: 'from-pink-500/20 to-rose-500/10',
    border:'border-pink-500/20',
    iconColor: 'text-pink-400',
  },
  {
    icon:  Bell,
    title: 'Smart Alerts',
    desc:  'Voice + push notifications for IV spikes, earnings, expiration reminders, and P&L targets.',
    color: 'from-indigo-500/20 to-blue-500/10',
    border:'border-indigo-500/20',
    iconColor: 'text-indigo-400',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Everything you need to<br />
            <span className="gradient-text">trade options like a pro</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Institutional-grade tools, now accessible to every serious trader.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title}
              className={`glass-card p-6 bg-gradient-to-br ${f.color} border ${f.border} hover:-translate-y-1 transition-transform cursor-default`}>
              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${f.iconColor}`}>
                <f.icon size={20} />
              </div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
