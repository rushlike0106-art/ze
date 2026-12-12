'use client';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { StatNumber, Sparkline } from '@/bolt/components/ui';

export function Kpi({ label, value, delta, up, spark, suffix, hint, featured = false }: {
  label: string; value: number | string; delta?: string; up?: boolean; spark?: number[]; suffix?: string;
  /** Short context line under the value (e.g. comparison period). */
  hint?: string;
  /** Applies the liquid-metal edge reserved for the leading metric. */
  featured?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`dk-panel dk-kpi flex flex-col p-5 ${featured ? 'dk-hero' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium text-ink-600 dark:text-ink-300">{label}</p>
        {delta && <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
          up ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
        }`}>
          {up ? <TrendingUp className="h-3 w-3" aria-hidden /> : <TrendingDown className="h-3 w-3" aria-hidden />}
          <span className="sr-only">{up ? 'Hausse de' : 'Baisse de'}</span>
          {delta}
        </span>}
      </div>
      <p className="dk-num dk-kpi-value mt-3 text-[34px] font-semibold leading-none text-ink-950 dark:text-white">
        {typeof value === 'number' ? <StatNumber value={value} suffix={suffix} /> : value}
      </p>
      {hint && <p className="mt-1.5 text-[12px] text-ink-600 dark:text-ink-300">{hint}</p>}
      {spark && spark.length > 1 && <Sparkline points={spark} interactive className="mt-auto h-10 w-full pt-4" />}
    </div>
  );
}
