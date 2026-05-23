import Link from 'next/link';
import { TrendingUp, Twitter, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-surface-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-brand-500 flex items-center justify-center">
                <TrendingUp size={14} className="text-white" />
              </div>
              <span className="font-bold"><span className="gradient-text">Vega</span>Lab</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Professional AI-powered options strategy platform for serious traders and high-net-worth investors.
            </p>
            <div className="flex gap-3 mt-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-accent/20 transition-colors">
                  <Icon size={14} className="text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Product</h4>
            <ul className="space-y-2">
              {['Strategy Builder','AI Lab','Dashboard','Pricing'].map(t => (
                <li key={t}><a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">{t}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Legal</h4>
            <ul className="space-y-2">
              {['Privacy Policy','Terms of Service','Risk Disclosure'].map(t => (
                <li key={t}><a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">{t}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-surface-border mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-slate-500 text-xs">© 2025 VegaLab AI. All rights reserved.</p>
          <p className="text-slate-500 text-xs">Trading options involves risk. Not financial advice.</p>
        </div>
      </div>
    </footer>
  );
}
