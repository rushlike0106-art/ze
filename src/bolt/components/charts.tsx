'use client';
import { useId, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useInView } from '@/bolt/lib/hooks';
import { formatDelta, formatTick, formatValue, niceTicks, smoothPath, type Pt } from '@/bolt/lib/chart-utils';

/** `light` is for the always-light marketing pages; `auto` follows the dashboard theme. */
export type ChartTone = 'auto' | 'light';

const VIEW_W = 600;
const VIEW_H = 200;

const dk = (tone: ChartTone, light: string, dark: string) => (tone === 'light' ? light : `${light} ${dark}`);

export function glassTooltipClass(tone: ChartTone) {
  if (tone === 'auto') return 'dk-tooltip';
  return 'border backdrop-blur-xl backdrop-saturate-150 border-ink-950/10 bg-white/75 text-ink-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_34px_-10px_rgba(13,13,18,0.32)]';
}

function Delta({ current, previous }: { current: number; previous: number | undefined }) {
  const delta = formatDelta(current, previous);
  if (!delta) return null;
  return (
    <span className={`rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${delta.up ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'}`}>
      {delta.text}
    </span>
  );
}

type LineChartProps = {
  values: number[];
  labels?: string[];
  unit?: string;
  height?: string;
  ariaLabel: string;
  startLabel?: string;
  endLabel?: string;
  tone?: ChartTone;
  /** Previous-period series drawn as a dashed silver line for comparison. */
  compare?: number[];
  compareLabel?: string;
};

/** Area/line chart with a labelled Y axis, a glass tooltip and keyboard navigation. */
export function LineChart({ values, labels, unit = '', height = 'h-48', ariaLabel, startLabel, endLabel, tone = 'auto', compare, compareLabel = 'Période précédente' }: LineChartProps) {
  const id = useId().replace(/:/g, '');
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [active, setActive] = useState<number | null>(null);

  const lastIndex = Math.max(1, values.length - 1);
  const all = compare ? [...values, ...compare] : values;
  const { lo, hi, ticks } = niceTicks(Math.min(...all), Math.max(...all), 4);
  const yOf = (v: number) => (1 - (v - lo) / (hi - lo)) * VIEW_H;
  const points: Pt[] = values.map((v, i) => [(i / lastIndex) * VIEW_W, yOf(v)]);
  const comparePath = compare && compare.length === values.length ? smoothPath(compare.map((v, i) => [(i / lastIndex) * VIEW_W, yOf(v)] as Pt)) : null;
  const line = smoothPath(points);
  const area = `${line} L ${VIEW_W} ${VIEW_H} L 0 ${VIEW_H} Z`;

  const auto = tone === 'auto';
  const rising = (values[values.length - 1] ?? 0) >= (values[0] ?? 0);
  const startColor = auto ? 'var(--cg-accent)' : 'currentColor';
  const endColor = auto ? (rising ? 'var(--cg-up)' : 'var(--cg-accent)') : 'currentColor';
  const startY = yOf(values[0] ?? lo);
  const gainArea = `${line} L ${VIEW_W} ${startY} L 0 ${startY} Z`;

  const shown = active ?? values.length - 1;
  const shownUnit = (values[shown] ?? 0) === 1 ? unit.replace(/s(\s*)$/, '$1') : unit;
  const compareUnit = compare?.[shown] === 1 ? unit.replace(/s(\s*)$/, '$1') : unit;
  const [px, py] = points[shown] ?? [0, 0];
  const left = `${(px / VIEW_W) * 100}%`;
  const top = `${(py / VIEW_H) * 100}%`;
  const shift = px / VIEW_W < 0.14 ? 0 : px / VIEW_W > 0.86 ? -100 : -50;

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    setActive(Math.round(ratio * lastIndex));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = active ?? values.length - 1;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActive(Math.min(values.length - 1, current + 1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActive(Math.max(0, current - 1));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActive(values.length - 1);
    }
  }

  const caption = labels?.[shown] ?? `Point ${shown + 1}`;
  const textMuted = dk(tone, 'text-ink-500', 'dark:text-ink-300');
  const gridColor = dk(tone, 'text-ink-950/[0.07]', 'dark:text-white/[0.09]');
  const accentText = dk(tone, 'text-accent-600', 'dark:text-accent-400');
  const dotClass = dk(
    tone,
    'border-accent-600 bg-white shadow-[0_0_0_6px_rgba(74,106,140,0.14),0_6px_16px_rgba(74,106,140,0.38)]',
    'dark:border-accent-400 dark:bg-ink-950 dark:shadow-[0_0_0_6px_rgba(140,169,200,0.18),0_6px_18px_rgba(140,169,200,0.45)]'
  );

  return (
    <div>
      <div className="flex gap-2">
        <div className={`relative w-9 shrink-0 ${height}`} aria-hidden>
          {ticks.map((t) => (
            <span
              key={t}
              className={`absolute right-0 -translate-y-1/2 text-[11px] font-medium tabular-nums ${textMuted}`}
              style={{ top: `${(yOf(t) / VIEW_H) * 100}%` }}
            >
              {formatTick(t)}
            </span>
          ))}
        </div>
        <div
          ref={ref}
          role="img"
          tabIndex={0}
          aria-label={`${ariaLabel}. ${caption} : ${formatValue(values[shown] ?? 0)}${shownUnit}. Flèches gauche et droite pour parcourir.`}
          onPointerMove={onPointerMove}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive((current) => current ?? values.length - 1)}
          onBlur={() => setActive(null)}
          onKeyDown={onKeyDown}
          className={`rc-draw relative min-w-0 flex-1 touch-pan-y rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${height} ${inView ? 'is-drawn' : ''}`}
        >
          <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="none" className={`absolute inset-0 h-full w-full overflow-visible ${accentText}`} aria-hidden>
            <defs>
              <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: endColor }} stopOpacity="0.38" />
                <stop offset="55%" style={{ stopColor: startColor }} stopOpacity="0.1" />
                <stop offset="100%" style={{ stopColor: startColor }} stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${id}-stroke`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={VIEW_W} y2="0">
                <stop offset="0%" style={{ stopColor: startColor }} stopOpacity="0.55" />
                <stop offset="60%" style={{ stopColor: startColor }} stopOpacity="1" />
                <stop offset="100%" style={{ stopColor: endColor }} stopOpacity="1" />
              </linearGradient>
              <clipPath id={`${id}-gain`}>
                <rect x="0" y="0" width={VIEW_W} height={Math.max(0, startY)} />
              </clipPath>
            </defs>
            {ticks.map((t, i) => (
              <line
                key={t}
                x1="0"
                x2={VIEW_W}
                y1={yOf(t)}
                y2={yOf(t)}
                stroke="currentColor"
                className={gridColor}
                strokeWidth="1"
                strokeDasharray={i === 0 ? undefined : '2 6'}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {comparePath && (
              <path d={comparePath} fill="none" stroke="currentColor" className={dk(tone, 'text-ink-400/70', 'dark:text-silver/45')} strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            )}
            <path d={area} fill={`url(#${id}-fill)`} className="rc-fade-after" />
            {auto && rising && (
              <>
                <path d={gainArea} clipPath={`url(#${id}-gain)`} fill="var(--cg-up)" fillOpacity="0.1" className="rc-fade-after" />
                <line x1="0" x2={VIEW_W} y1={startY} y2={startY} stroke="var(--cg-up)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="1 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="rc-fade-after" />
              </>
            )}
            <path d={line} data-draw pathLength={1} fill="none" stroke={`url(#${id}-stroke)`} strokeOpacity="0.7" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ filter: 'blur(7px)' }} />
            <path d={line} data-draw pathLength={1} fill="none" stroke={`url(#${id}-stroke)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <path d={line} data-draw pathLength={1} fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" transform="translate(0 -1.2)" />
          </svg>

          {active !== null && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-accent-500/45 to-transparent"
              style={{ left }}
            />
          )}
          {auto && active === null && (
            <span aria-hidden className="rc-ping pointer-events-none absolute h-3.5 w-3.5" style={{ left, top, ['--rc-dot' as string]: endColor }} />
          )}
          <span
            aria-hidden
            className={`rc-fade-after pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-200 ease-out ${auto ? 'rc-dot' : `border-[3px] ${dotClass}`}`}
            style={{ left, top, ['--rc-dot' as string]: endColor }}
          />
          {auto && active === null && (
            <span
              aria-hidden
              className={`rc-fade-after dk-tip-in pointer-events-none absolute z-10 flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 ${glassTooltipClass(tone)}`}
              style={{ left, top, transform: `translate(${shift}%, ${py / VIEW_H < 0.22 ? '18px' : 'calc(-100% - 18px)'})` }}
            >
              <span className="dk-num text-[13px] font-semibold">
                {formatValue(values[shown] ?? 0)}
                {shownUnit}
              </span>
              <Delta current={values[shown] ?? 0} previous={values[shown - 1]} />
            </span>
          )}
          {active !== null && (
            <span
              aria-hidden
              className={`pointer-events-none absolute z-10 flex min-w-28 flex-col gap-1 whitespace-nowrap rounded-2xl px-3 py-2 transition-[left,top] duration-200 ease-out dk-tip-in ${glassTooltipClass(tone)}`}
              style={{ left, top, transform: `translate(${shift}%, calc(-100% - 16px))` }}
            >
              <span className={`text-[10.5px] font-medium ${textMuted}`}>{caption}</span>
              <span className="flex items-center gap-2">
                <span className="text-[14px] font-semibold tabular-nums">
                  {formatValue(values[shown] ?? 0)}
                  {shownUnit}
                </span>
                <Delta current={values[shown] ?? 0} previous={values[shown - 1]} />
              </span>
              {compare?.[shown] !== undefined && (
                <span className={`text-[11px] tabular-nums ${textMuted}`}>
                  {compareLabel} : {formatValue(compare[shown])}
                  {compareUnit}
                </span>
              )}
            </span>
          )}
        </div>
      </div>
      {(startLabel || endLabel) && (
        <div className={`ml-11 mt-3 flex justify-between text-[12px] font-medium ${textMuted}`}>
          <span>{startLabel}</span>
          <span>{endLabel}</span>
        </div>
      )}
    </div>
  );
}

/** Circular progress gauge (0–1) with a centred value, drawn when scrolled into view. */
export function RingGauge({ value, label, caption, size = 132 }: { value: number; label: string; caption?: string; size?: number }) {
  const id = useId().replace(/:/g, '');
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const ratio = Math.min(1, Math.max(0, value));
  const r = 52;
  const arc = 'M 60 8 a 52 52 0 1 1 -0.01 0';

  return (
    <div ref={ref} className={`rc-draw rc-ring relative shrink-0 ${inView ? 'is-drawn' : ''}`} style={{ width: size, height: size }} role="img" aria-label={`${label}${caption ? ` — ${caption}` : ''}`}>
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible text-accent-600 dark:text-accent-400" aria-hidden>
        <defs>
          <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--cg-accent)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--cg-up)' }} />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="9" />
        <path
          d={arc}
          fill="none"
          stroke={`url(#${id}-ring)`}
          strokeWidth="9"
          strokeLinecap="round"
          pathLength={1}
          className="rc-ring-arc"
          style={{ strokeDasharray: `${inView ? ratio : 0} 1`, transition: 'stroke-dasharray 1400ms cubic-bezier(0.22,0.61,0.36,1)' }}
        />
        <circle
          cx={60 + r * Math.cos(ratio * 2 * Math.PI - Math.PI / 2)}
          cy={60 + r * Math.sin(ratio * 2 * Math.PI - Math.PI / 2)}
          r="3.4"
          fill="#ffffff"
          className="rc-fade-after"
          style={{ filter: 'drop-shadow(0 0 5px var(--cg-up))' }}
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="dk-num whitespace-nowrap font-semibold leading-none text-ink-950 dark:text-white" style={{ fontSize: Math.round(size * 0.24) }}>{label}</span>
        {caption && <span className="mt-1 whitespace-nowrap text-[11px] font-medium text-ink-600 dark:text-ink-300">{caption}</span>}
      </span>
    </div>
  );
}

/** Horizontal segmented distribution bar with a legend. */
export function SegmentBar({ segments }: { segments: Array<{ label: string; value: number; className: string }> }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  return (
    <div>
      <div className="flex h-2.5 w-full gap-1 overflow-hidden rounded-full" role="img" aria-label={segments.map((s) => `${s.label} : ${s.value}`).join(', ')}>
        {segments.map((s) => (
          <span key={s.label} className={`h-full rounded-full ${s.className}`} style={{ width: `${(s.value / total) * 100}%` }} />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5 text-[12px] text-ink-600 dark:text-ink-300">
            <span className={`h-2 w-2 rounded-full ${s.className}`} aria-hidden />
            {s.label} <span className="dk-num font-semibold text-ink-950 dark:text-white">{s.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type BarChartProps = {
  data: Array<[string, number]>;
  unit?: string;
  height?: string;
  highlight?: number;
  /** Full captions for tooltips (defaults to the axis label). */
  captions?: string[];
  /** Fixed upper bound of the axis; otherwise a round bound is computed. */
  max?: number;
  /** Number of axis intervals when `max` is fixed. */
  segments?: number;
  tone?: ChartTone;
};

/** Glass bars that rise from the baseline, with a labelled Y axis and hover or focus tooltips. */
export function BarChart({ data, unit = '', height = 'h-44', highlight, captions, max, segments = 2, tone = 'auto' }: BarChartProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const dataMax = Math.max(...data.map(([, v]) => v));
  const axis =
    max !== undefined
      ? { hi: max, ticks: Array.from({ length: segments + 1 }, (_, i) => (max / segments) * i) }
      : (({ hi, ticks }) => ({ hi, ticks }))(niceTicks(0, dataMax, 4));
  const top = highlight ?? data.findIndex(([, v]) => v === dataMax);

  const textMuted = dk(tone, 'text-ink-500', 'dark:text-ink-300');
  const gridColor = dk(tone, 'border-ink-950/[0.07]', 'dark:border-white/[0.09]');
  const idleBar = dk(
    tone,
    'border-accent-600/15 bg-gradient-to-t from-accent-500/10 to-accent-500/30 group-hover:from-accent-500/25 group-hover:to-accent-500/55 group-focus-visible:from-accent-500/25 group-focus-visible:to-accent-500/55',
    'dark:border-white/10 dark:from-accent-400/10 dark:to-accent-400/30 dark:group-hover:from-accent-400/25 dark:group-hover:to-accent-400/55 dark:group-focus-visible:from-accent-400/25 dark:group-focus-visible:to-accent-400/55'
  );

  return (
    <div>
      <div className="flex gap-2">
        <div className={`relative w-9 shrink-0 ${height}`} aria-hidden>
          {axis.ticks.map((t) => (
            <span
              key={t}
              className={`absolute right-0 -translate-y-1/2 text-[11px] font-medium tabular-nums ${textMuted}`}
              style={{ top: `${(1 - t / axis.hi) * 100}%` }}
            >
              {formatTick(t)}
            </span>
          ))}
        </div>
        <div className={`relative min-w-0 flex-1 ${height}`}>
          {axis.ticks.map((t, i) => (
            <div
              key={t}
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 border-t ${gridColor} ${i === 0 ? '' : 'border-dashed'}`}
              style={{ top: `${(1 - t / axis.hi) * 100}%` }}
            />
          ))}
          <div ref={ref} className={`rc-bars absolute inset-0 flex items-stretch gap-1.5 sm:gap-2.5 ${inView ? 'is-drawn' : ''}`}>
            {data.map(([label, value], i) => {
              const pct = (value / axis.hi) * 100;
              const isTop = i === top;
              return (
                <div
                  key={`${label}-${i}`}
                  role="img"
                  tabIndex={0}
                  aria-label={`${captions?.[i] ?? label} : ${formatValue(value)}${unit}`}
                  className="group relative flex min-w-0 flex-1 items-end justify-center rounded-t-xl outline-none"
                >
                  <div
                    className={`rc-bar relative w-full max-w-12 overflow-hidden rounded-t-[10px] transition-colors duration-300 ${
                      isTop
                        ? tone === 'auto'
                          ? 'rc-bar-top'
                          : 'bg-gradient-to-t from-accent-700 via-accent-600 to-accent-400 shadow-[0_10px_26px_-8px_rgba(74,106,140,0.55)]'
                        : `border border-b-0 ${idleBar}`
                    }`}
                    style={{ height: `${pct}%`, ['--i' as string]: i }}
                  >
                    <span aria-hidden className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-white/45 to-transparent" />
                    <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/70" />
                  </div>
                  {isTop && tone === 'auto' && (
                    <span
                      aria-hidden
                      className="rc-fade-after pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums transition-opacity duration-200 group-hover:opacity-0"
                      style={{ bottom: `calc(${pct}% + 8px)`, color: 'var(--cg-up)', background: 'var(--cg-up-soft)' }}
                    >
                      Record
                    </span>
                  )}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 flex-col gap-0.5 whitespace-nowrap rounded-2xl px-3 py-2 opacity-0 transition-[opacity,transform] duration-200 ease-out [transform:translate(-50%,6px)] group-hover:opacity-100 group-hover:[transform:translate(-50%,0)] group-focus-visible:opacity-100 group-focus-visible:[transform:translate(-50%,0)] ${glassTooltipClass(tone)}`}
                    style={{ bottom: `calc(${pct}% + 10px)` }}
                  >
                    <span className={`text-[10.5px] font-medium ${textMuted}`}>{captions?.[i] ?? label}</span>
                    <span className="text-[14px] font-semibold tabular-nums">
                      {formatValue(value)}
                      {unit}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="ml-11 mt-2 flex gap-1.5 sm:gap-2.5" aria-hidden>
        {data.map(([label], i) => (
          <p key={`${label}-${i}`} className={`min-w-0 flex-1 truncate text-center text-[11.5px] font-medium ${textMuted}`}>
            {label}
          </p>
        ))}
      </div>
    </div>
  );
}

