'use client';
import Link from 'next/link';
import { ArrowRight, Play, TrendingUp, Shield, Cpu } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-sm text-accent mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Powered by AI · Real-time Greeks · Paper Trading
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            Build Smarter{' '}
            <span className="gradient-text block">Options Strategies</span>
            with AI
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            VegaLab combines institutional-grade analytics with AI-driven insights to help
            you construct, backtest, and execute profitable options strategies.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/builder"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent to-brand-500 hover:opacity-90 transition-opacity font-semibold text-lg glow-purple">
              Start Building Free
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="flex items-center gap-2 px-8 py-4 rounded-xl border border-surface-border hover:border-accent/40 hover:bg-white/5 transition-all text-slate-300 hover:text-white font-medium">
              <Play size={18} className="text-accent" />
              Watch Demo
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            {[
              { icon: Shield,    text: 'SOC 2 Compliant'       },
              { icon: TrendingUp, text: 'Real-time Market Data' },
              { icon: Cpu,       text: 'AI Strategy Engine'    },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon size={14} className="text-accent" />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard mockup preview */}
        <div className="mt-20 relative max-w-5xl mx-auto">
          <div className="glass-card glow-purple p-1 rounded-2xl overflow-hidden">
            <div className="bg-surface-card rounded-xl p-6">
              {/* Mock dashboard header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="h-5 w-48 bg-white/5 rounded-full" />
                <div className="h-5 w-20 bg-accent/20 rounded-full" />
              </div>
              {/* Mock chart area */}
              <div className="h-48 bg-gradient-to-b from-accent/5 to-transparent rounded-lg border border-accent/10 flex items-end px-4 pb-4 gap-1">
                {[40,65,45,80,55,90,70,95,60,85,75,100,80,88,72,95].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t" style={{
                    height: `${h}%`,
                    background: h > 75
                      ? 'linear-gradient(180deg, #6366f1 0%, rgba(99,102,241,0.3) 100%)'
                      : 'rgba(255,255,255,0.05)'
                  }} />
                ))}
              </div>
              {/* Mock stats row */}
              <div className="grid grid-cols-4 gap-3 mt-4">
                {[
                  { label: 'P&L Today',  value: '+$2,840', up: true  },
                  { label: 'Delta',      value: '0.42',    up: true  },
                  { label: 'IV Rank',    value: '68%',     up: false },
                  { label: 'Theta/day',  value: '-$124',   up: false },
                ].map(s => (
                  <div key={s.label} className="bg-white/3 rounded-lg p-3">
                    <div className="text-xs text-slate-500 mb-1">{s.label}</div>
                    <div className={`font-bold text-sm ${s.up ? 'text-green-400' : 'text-red-400'}`}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Glow under card */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-accent/20 blur-3xl rounded-full" />
        </div>
      </div>
    </section>
  );
}
