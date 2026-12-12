'use client';

import { boltButtonStyle } from './button-style';
import { useId, useState, type ReactNode, type ButtonHTMLAttributes } from 'react';
import { glassTooltipClass } from './charts';
import { formatValue, smoothPath, type Pt } from '@/bolt/lib/chart-utils';
import { useCountUp, useInView } from '@/bolt/lib/hooks';

/* ---------- ScrollReveal: wraps children with a reveal animation ---------- */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  variant?: 'up' | 'left' | 'right' | 'scale' | 'blur';
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'span' | 'h2' | 'p' | 'li';
}) {
  const variantClass =
    variant === 'left'
      ? 'reveal-left'
      : variant === 'right'
        ? 'reveal-right'
        : variant === 'scale'
          ? 'reveal-scale'
          : variant === 'blur'
            ? 'reveal-blur'
            : '';
  return (
    <Tag data-reveal className={`reveal ${variantClass} ${className}`} style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/* ---------- WordReveal: headline with word-by-word appearance ---------- */
export function WordReveal({
  text,
  className = '',
  as: Tag = 'h2',
}: {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'p';
}) {
  const { ref, inView } = useInView<HTMLElement>(0.35);
  const words = text.split(' ');
  return (
    <Tag ref={ref as never} className={`word-reveal ${inView ? 'is-visible' : ''} ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="w" style={{ ['--i' as string]: i }}>
          {w}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}

/* ---------- Buttons ---------- */
interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'dark' | 'ghost' | 'outline' | 'white';
  size?: 'md' | 'lg';
}
export function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: BtnProps) {
  return (
    <button className={`${boltButtonStyle(variant, size)} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Section pill + heading ---------- */
export function SectionTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ink-200/80 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500 shadow-soft">
      {children}
    </span>
  );
}

/* ---------- Animated statistic ---------- */
export function StatNumber({
  value,
  suffix = '',
  prefix = '',
  duration,
  className = '',
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.6);
  const v = useCountUp(value, inView, duration);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {v.toLocaleString('fr-FR', { maximumFractionDigits: Number.isInteger(value) ? 0 : 1 })}
      {suffix}
    </span>
  );
}

/* ---------- Check icon ---------- */
export function Check({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`h-4 w-4 ${className}`} aria-hidden>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Cross({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`h-4 w-4 ${className}`} aria-hidden>
      <path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Stars ---------- */
export function Stars({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${n} étoiles sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i < n ? 'text-amber-400' : 'text-ink-200'}`} fill="currentColor" aria-hidden>
          <path d="M10 1.7l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.3l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.7z" />
        </svg>
      ))}
    </span>
  );
}

/* ---------- Avatar with initials ---------- */
const AVATAR_TONES = [
  'bg-accent-50 text-accent-700 ring-accent-200',
  'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'bg-amber-50 text-amber-700 ring-amber-200',
  'bg-rose-50 text-rose-700 ring-rose-200',
  'bg-sky-50 text-sky-700 ring-sky-200',
];
export function Avatar({ initials, size = 'md', tone = 0 }: { initials: string; size?: 'sm' | 'md'; tone?: number }) {
  const sizes = size === 'sm' ? 'h-8 w-8 text-[11px]' : 'h-10 w-10 text-xs';
  return (
    <span className={`inline-flex ${sizes} shrink-0 items-center justify-center rounded-full font-semibold ring-1 ${AVATAR_TONES[tone % AVATAR_TONES.length]}`}>
      {initials}
    </span>
  );
}

/* ---------- Demo badge ---------- */
export function DemoBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-700 ${className}`}>
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden>
        <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 3.8v2.4l1.6 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      Données de démonstration
    </span>
  );
}

/* ---------- Sparkline: smooth glass curve with an optional value tooltip ---------- */
export function Sparkline({
  points,
  className = '',
  interactive = false,
}: {
  points: number[];
  className?: string;
  interactive?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [active, setActive] = useState<number | null>(null);
  const w = 100;
  const h = 36;
  const pad = 4;
  const min = Math.min(...points);
  const range = Math.max(...points) - min || 1;
  const lastIndex = Math.max(1, points.length - 1);
  const coords: Pt[] = points.map((p, i) => [(i / lastIndex) * w, pad + (1 - (p - min) / range) * (h - pad * 2)]);
  const line = smoothPath(coords);
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;
  const tint = (points[points.length - 1] ?? 0) >= (points[0] ?? 0) ? 'var(--cg-up)' : 'var(--cg-accent)';
  const shown = active ?? points.length - 1;
  const [px, py] = coords[shown] ?? [0, 0];
  const left = `${(px / w) * 100}%`;
  const shift = px / w < 0.15 ? 0 : px / w > 0.85 ? -100 : -50;

  return (
    <div
      ref={ref}
      aria-hidden
      onPointerMove={interactive ? (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setActive(Math.round(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) * lastIndex));
      } : undefined}
      onPointerLeave={interactive ? () => setActive(null) : undefined}
      className={`rc-draw relative ${interactive ? 'cursor-crosshair' : ''} ${inView ? 'is-drawn' : ''} ${className}`}
    >
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="rc-spark absolute inset-0 h-full w-full overflow-visible" style={{ color: tint }}>
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.34" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#${id}-fill)`} className="rc-fade-after" />
        <path d={line} data-draw pathLength={1} fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ filter: 'blur(5px)' }} />
        <path d={line} data-draw pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="rc-ping pointer-events-none absolute h-2.5 w-2.5" style={{ left, top: `${(py / h) * 100}%`, ['--rc-dot' as string]: tint }} />
      <span
        className="rc-dot rc-dot-sm rc-fade-after pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-200"
        style={{ left, top: `${(py / h) * 100}%`, ['--rc-dot' as string]: tint }}
      />
      {interactive && active !== null && (
        <span
          className={`pointer-events-none absolute z-10 rounded-xl px-2.5 py-1 text-[12px] font-semibold tabular-nums ${glassTooltipClass('auto')}`}
          style={{ left, top: `${(py / h) * 100}%`, transform: `translate(${shift}%, calc(-100% - 10px))` }}
        >
          {formatValue(points[shown] ?? 0)}
        </span>
      )}
    </div>
  );
}
