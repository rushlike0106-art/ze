'use client';
import { Reveal, Sparkline, StatNumber } from './ui';
import { useRevealObserver } from '../lib/hooks';

export function ReportRows({ rows, demo = false }: { rows: { label: string; value: number; euro?: boolean; detail: string }[]; demo?: boolean }) {
  useRevealObserver();
  return (<div className="mt-10 grid gap-4 sm:grid-cols-2">
          {rows.map((r, i) => (
            <Reveal key={r.label} delay={i * 90}>
              <div className="group h-full rounded-3xl border border-ink-200/70 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <p className="text-[14px] font-medium text-ink-600">{r.label}</p>
                  {demo && i < 4 && <Sparkline points={[3, 4, 3.6, 5, 5.4, 6.4, 7, 8].map((v) => v * (i + 2))} className="h-8 w-20" />}
                </div>
                <p className={`mt-3 text-4xl font-semibold tracking-tight ${r.label === 'Coût de l’abonnement' ? 'text-ink-400' : 'text-ink-950'}`}>
                  <StatNumber value={r.value} suffix={r.euro ? ' €' : ''} />
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-400">{r.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>);
}
