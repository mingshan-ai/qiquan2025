const stats = [
  { value: '$2.4B+',  label: 'Volume Analyzed'     },
  { value: '18,000+', label: 'Active Strategies'   },
  { value: '99.9%',   label: 'Platform Uptime'     },
  { value: '<10ms',   label: 'Data Latency'        },
];

export default function StatsSection() {
  return (
    <section className="py-16 border-y border-surface-border bg-surface-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-black gradient-text mb-2">{s.value}</div>
              <div className="text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
