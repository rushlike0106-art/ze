export type Pt = [number, number];

/**
 * Smooth cubic path through the points (Catmull-Rom converted to Bézier).
 *
 * Les points de contrôle Y sont bornés à l'amplitude réelle des données : une
 * courbe de Catmull-Rom peut dépasser la valeur minimale entre deux points
 * (typiquement sous zéro juste avant une forte hausse). Comme une courbe de
 * Bézier reste dans l'enveloppe convexe de ses points de contrôle, borner ceux-ci
 * garantit que le tracé ne descend jamais sous le minimum des données — sans
 * changer le design, le lissage ni les animations.
 */
export function smoothPath(points: Pt[]): string {
  const first = points[0];
  if (!first || points.length < 2) return '';
  const minY = Math.min(...points.map((p) => p[1]));
  const maxY = Math.max(...points.map((p) => p[1]));
  const clampY = (v: number) => Math.min(maxY, Math.max(minY, v));
  let d = `M ${first[0].toFixed(2)} ${first[1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p0 = points[i - 1] ?? p1;
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = clampY(p1[1] + (p2[1] - p0[1]) / 6);
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = clampY(p2[1] - (p3[1] - p1[1]) / 6);
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d;
}

/** Round axis bounds and evenly spaced ticks that frame [min, max]. */
export function niceTicks(min: number, max: number, segments = 4) {
  const span = max - min || Math.abs(max) || 1;
  const rough = span / segments;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const normalized = rough / magnitude;
  const rawStep = (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) * magnitude;
  // Données entières (visites, clients…) : aucun pas décimal sur l'axe.
  const step = Number.isInteger(min) && Number.isInteger(max) ? Math.max(1, rawStep) : rawStep;
  const lo = Math.floor(min / step) * step;
  let hi = Math.ceil(max / step) * step;
  if (hi === lo) hi = lo + step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 1e6; v += step) ticks.push(Math.round(v * 1e8) / 1e8);
  return { lo, hi, ticks };
}

const compact = new Intl.NumberFormat('fr-FR', { notation: 'compact', maximumFractionDigits: 1 });
const full = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });

export const formatTick = (n: number) => compact.format(n);
export const formatValue = (n: number) => full.format(n);

/** Percent change between two values, formatted for tooltips (fr-FR). */
export function formatDelta(current: number, previous: number | undefined) {
  if (previous === undefined || previous === 0) return null;
  const pct = ((current - previous) / Math.abs(previous)) * 100;
  const rounded = Math.round(pct * 10) / 10;
  if (rounded === 0) return { text: '0 %', up: true };
  return { text: `${rounded > 0 ? '+' : '−'}${Math.abs(rounded).toLocaleString('fr-FR')} %`, up: rounded > 0 };
}
