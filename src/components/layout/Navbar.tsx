'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, TrendingUp, Zap } from 'lucide-react';

const navLinks = [
  { label: 'Builder',   href: '/builder'   },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'AI Lab',    href: '/ai-lab'    },
  { label: 'Pricing',   href: '#pricing'   },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-surface-border/50 bg-surface/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-brand-500 flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="gradient-text">Vega</span>Lab
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href}
              className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white transition-colors">Sign in</Link>
          <Link href="/builder"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent hover:bg-accent-dark transition-colors text-sm font-medium">
            <Zap size={14} />
            Start Building
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-surface-border bg-surface/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
              {l.label}
            </Link>
          ))}
          <Link href="/builder" onClick={() => setOpen(false)}
            className="block mt-2 px-4 py-3 rounded-lg bg-accent text-center font-medium text-sm">
            Start Building Free
          </Link>
        </div>
      )}
    </header>
  );
}
