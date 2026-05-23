import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="glass-card p-12 glow-purple relative overflow-hidden">
          {/* BG gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-brand-500/10 pointer-events-none" />
          
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm mb-6">
              <Sparkles size={14} />
              Limited Early Access
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Ready to trade smarter?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of traders who use VegaLab to find edge in options markets every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/builder"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent to-brand-500 font-semibold text-lg hover:opacity-90 transition-opacity">
                Get Started Free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-surface-border hover:bg-white/5 transition-colors text-slate-300 font-medium">
                View Demo Dashboard
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">No credit card required · Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
