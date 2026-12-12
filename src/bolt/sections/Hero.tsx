'use client';
import { useState, useSyncExternalStore } from 'react';
import { ArrowRight, Play, LayoutGrid, Users, Gift, Send, ChartColumn, Check, Search } from 'lucide-react';
import { Avatar } from '@/bolt/components/ui';
import { useRouter } from '@/bolt/lib/router';
import { useCountUp, useInView, useTiltGlare } from '@/bolt/lib/hooks';
import { signatureButton } from '@/bolt/components/button-style';
import { DEMO_CLIENTS, DEMO_HERO_VISITS_30 } from '@/bolt/lib/demo-data';
import HERO_IMAGE_4K from '@/assets/images/hero_glass_bg_4k_1797078631472.jpg';

/* ---------- Données de démonstration (fictives) ---------- */

const VISITS_30 = DEMO_HERO_VISITS_30;
const VISITS_TOTAL = VISITS_30.reduce((a, b) => a + b, 0);
const STAMPS_TOTAL = 10;
const STAMPS_BEFORE = 8;

const SIDEBAR = [
  { label: 'Tableau de bord', icon: LayoutGrid, active: true },
  { label: 'Clients', icon: Users },
  { label: 'Fidélité', icon: Gift },
  { label: 'Relances', icon: Send },
  { label: 'Statistiques', icon: ChartColumn },
];

/* ---------- Motion timeline (ms) ---------- */
const T = { kicker: 40, line1: 100, line2: 230, subtitle: 380, actions: 500, frame: 560, chart: 1120, toastVisit: 1620, stamp: 2100, toastStamp: 2280 };
const delay = (d: number) => ({ ['--d' as string]: `${d}ms` });

/* ---------- Graphique ---------- */

const CHART_W = 600;
const CHART_H = 180;
const CHART_PAD = 8;

function chartPoints(values: number[]): [number, number][] {
  const max = Math.max(...values) * 1.15;
  const step = (CHART_W - CHART_PAD * 2) / (values.length - 1);
  return values.map((v, i) => [
    Math.round((CHART_PAD + i * step) * 100) / 100,
    Math.round((CHART_H - CHART_PAD - (v / max) * (CHART_H - CHART_PAD * 2)) * 100) / 100,
  ]);
}

function smoothPath(pts: [number, number][]) {
  const r = (n: number) => Math.round(n * 100) / 100;
  let d = `M${pts[0]![0]},${pts[0]![1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[i + 2] ?? p2;
    d += ` C${r(p1[0] + (p2[0] - p0[0]) / 6)},${r(p1[1] + (p2[1] - p0[1]) / 6)} ${r(p2[0] - (p3[0] - p1[0]) / 6)},${r(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

const POINTS = chartPoints(VISITS_30);
const LINE = smoothPath(POINTS);
const AREA = `${LINE} L${POINTS[POINTS.length - 1]![0]},${CHART_H} L${POINTS[0]![0]},${CHART_H} Z`;
const LAST = POINTS[POINTS.length - 1]!;

function VisitsChart() {
  const [active, setActive] = useState<number | null>(null);
  const activePoint = active === null ? null : POINTS[active];
  return (
    <div className="rounded-2xl border border-[#0C0D10]/[0.05] bg-white/80 p-4 backdrop-blur-md sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium text-[#585F6B]">Visites · 30 derniers jours</p>
          <p className="mt-1.5 text-[28px] font-semibold leading-none tracking-[-0.035em] text-[#0C0D10] tabular-nums">
            {VISITS_TOTAL}
          </p>
        </div>
        <span className="whitespace-nowrap text-[12px] font-medium text-[#15803D] tabular-nums">
          +8 %<span className="hidden sm:inline"> vs mois dernier</span>
        </span>
      </div>
      <div className="relative mt-4">
        <div
          className="relative touch-pan-y select-none"
          onPointerDown={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
            setActive(Math.round(ratio * (VISITS_30.length - 1)));
          }}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
            setActive(Math.round(ratio * (VISITS_30.length - 1)));
          }}
          onPointerLeave={() => setActive(null)}
        >
          <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} className="h-auto w-full overflow-visible" role="img" aria-label={`Courbe des visites sur 30 jours, ${VISITS_TOTAL} visites au total`}>
            <defs>
              <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#274EC8" stopOpacity="0.22" />
                <stop offset="60%" stopColor="#274EC8" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#274EC8" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hero-stroke" gradientUnits="userSpaceOnUse" x1="0" x2={CHART_W} y1="0" y2="0">
                <stop offset="0%" stopColor="#274EC8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#274EC8" />
              </linearGradient>
            </defs>
            {[0, 0.33, 0.66, 1].map((f) => (
              <line key={f} x1="0" x2={CHART_W} y1={CHART_PAD + (CHART_H - CHART_PAD * 2) * f} y2={CHART_PAD + (CHART_H - CHART_PAD * 2) * f} stroke="#0C0D10" strokeOpacity={f === 1 ? 0.08 : 0.045} strokeDasharray={f === 1 ? undefined : '2 6'} />
            ))}
            <path d={AREA} fill="url(#hero-area)" className="lg-fade" style={delay(T.chart + 350)} />
            <path d={LINE} fill="none" stroke="#274EC8" strokeOpacity="0.14" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" className="lg-draw" style={delay(T.chart)} />
            <path d={LINE} fill="none" stroke="url(#hero-stroke)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" className="lg-draw" style={delay(T.chart)} />
            <g className="lg-pop" style={{ ...delay(T.chart + 1150), transformOrigin: `${LAST[0]}px ${LAST[1]}px`, opacity: active === null ? undefined : 0 }}>
              <circle cx={LAST[0]} cy={LAST[1]} r="9" fill="#274EC8" fillOpacity="0.12" />
              <circle cx={LAST[0]} cy={LAST[1]} r="3.8" fill="#FFFFFF" stroke="#274EC8" strokeWidth="2.2" />
            </g>
          </svg>
          {active !== null && activePoint && (
            <>
              <span aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-[#274EC8]/40 to-transparent" style={{ left: `${(activePoint[0] / CHART_W) * 100}%` }} />
              <span aria-hidden className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-[#274EC8] bg-white shadow-[0_0_0_5px_rgba(39,78,200,0.14)]" style={{ left: `${(activePoint[0] / CHART_W) * 100}%`, top: `${(activePoint[1] / CHART_H) * 100}%` }} />
              <span
                aria-hidden
                className="lg lg-frosted pointer-events-none absolute z-10 flex flex-col gap-0.5 whitespace-nowrap rounded-2xl px-3 py-2 text-[#0C0D10]"
                style={{
                  left: `${(activePoint[0] / CHART_W) * 100}%`,
                  top: `${(activePoint[1] / CHART_H) * 100}%`,
                  transform: `translate(${activePoint[0] / CHART_W < 0.22 ? 0 : activePoint[0] / CHART_W > 0.78 ? -100 : -50}%, calc(-100% - 14px))`,
                }}
              >
                <span className="text-[10.5px] font-medium text-[#585F6B]">{active === VISITS_30.length - 1 ? 'Aujourd’hui' : `Il y a ${VISITS_30.length - 1 - active} j`}</span>
                <span className="text-[13.5px] font-semibold tabular-nums">{VISITS_30[active]} visites</span>
              </span>
            </>
          )}
        </div>
        <div className="mt-2.5 flex justify-between text-[11px] text-[#585F6B] tabular-nums">
          <span>Il y a 30 j</span>
          <span>Aujourd’hui · {VISITS_30[VISITS_30.length - 1]}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- KPI ---------- */

function Kpi({ label, value, decimals = 0, suffix = '', delta, active }: { label: string; value: number; decimals?: number; suffix?: string; delta: string; active: boolean }) {
  const scale = 10 ** decimals;
  const raw = useCountUp(value * scale, active, 1400);
  const shown = (Math.round(raw) / scale).toLocaleString('fr-FR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <div className="rounded-2xl border border-[#0C0D10]/[0.05] bg-white/80 px-4 py-3.5 backdrop-blur-md">
      <p className="text-[11.5px] font-medium text-[#585F6B]">{label}</p>
      <p className="mt-1.5 text-[22px] font-semibold leading-none tracking-[-0.035em] text-[#0C0D10] tabular-nums sm:text-[24px]">
        <span className="sr-only">{`${value.toLocaleString('fr-FR', { minimumFractionDigits: decimals })}${suffix}`}</span>
        <span aria-hidden>
          {shown}
          {suffix}
        </span>
      </p>
      <p className="mt-1.5 text-[11.5px] font-medium text-[#15803D] tabular-nums">{delta}</p>
    </div>
  );
}

/* ---------- Carte fidélité ---------- */

function LoyaltyCard() {
  return (
    <div className="rounded-2xl border border-[#0C0D10]/[0.05] bg-white/80 p-4 backdrop-blur-md sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-medium text-[#585F6B]">Carte fidélité</p>
        <span className="text-[11px] text-[#585F6B] tabular-nums">N° 4821 0937</span>
      </div>
      <div className="mt-3.5 flex items-center gap-3">
        <Avatar initials={DEMO_CLIENTS[0]!.initials} tone={0} size="sm" />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-medium text-[#0C0D10]">{DEMO_CLIENTS[0]!.name}</p>
          <p className="text-[12px] text-[#585F6B] tabular-nums">
            {STAMPS_BEFORE + 1} / {STAMPS_TOTAL} tampons
          </p>
        </div>
      </div>
      <ol className="mt-4 grid grid-cols-5 gap-2" aria-label={`${STAMPS_BEFORE + 1} tampons sur ${STAMPS_TOTAL}`}>
        {Array.from({ length: STAMPS_TOTAL }, (_, i) => {
          const filled = i < STAMPS_BEFORE;
          const fresh = i === STAMPS_BEFORE;
          return (
            <li
              key={i}
              className="relative flex aspect-square items-center justify-center rounded-full border border-dashed border-[#0C0D10]/[0.14]"
            >
              {(filled || fresh) && (
                <span
                  className={`absolute inset-0 flex items-center justify-center rounded-full bg-[#0C0D10] text-white ${fresh ? 'lg-pop shadow-[0_0_0_4px_rgba(39,78,200,0.16)]' : ''}`}
                  style={fresh ? delay(T.stamp) : undefined}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden />
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-3.5 text-[11.5px] text-[#585F6B]">Récompense à 10 visites : une coupe offerte</p>
    </div>
  );
}

/* ---------- Logiciel dans son écrin Liquid Glass 4K ---------- */

function ProductFrame() {
  const tiltRef = useTiltGlare<HTMLDivElement>(4.5);
  const { ref: inViewRef, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <div ref={inViewRef} className="hero-stage-perspective relative mx-auto w-full max-w-5xl" data-parallax="-0.09" data-parallax-scale="0.035">
      <div className="hero-enter-3d relative" style={delay(T.frame)}>
        {/* Ombre optique flottante sous le tableau de bord */}
        <span aria-hidden className="hero-stage-halo" />

        <div
          ref={tiltRef}
          className="hero-stage-rim lg lg-ultra lg-caustic lg-glare lg-tilt rounded-[34px] p-2.5 sm:p-3"
        >
          <div className="overflow-hidden rounded-[24px] bg-[#F3F5F9]/[0.94] ring-1 ring-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,1)]">
          {/* Barre de fenêtre ultra-pure */}
          <div className="flex h-11 items-center justify-between gap-3 border-b border-[#0C0D10]/[0.05] bg-white/80 px-4 backdrop-blur-md">
            <div className="flex items-center gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#0C0D10]/[0.1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#0C0D10]/[0.1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#0C0D10]/[0.1]" />
            </div>
            <span className="hidden items-center gap-2 text-[11.5px] text-[#585F6B] sm:inline-flex">
              <Search className="h-3 w-3 opacity-60" aria-hidden />
              espace.reclient.ai
            </span>
            <span className="text-[11px] font-medium text-[#585F6B]">Démonstration</span>
          </div>

          <div className="flex">
            {/* Barre latérale */}
            <aside className="hidden w-52 shrink-0 flex-col gap-1 border-r border-[#0C0D10]/[0.05] bg-white/70 p-3 backdrop-blur-md md:flex" aria-label="Navigation du logiciel (aperçu)">
              <p className="px-3 pb-2.5 pt-1 text-[13px] font-semibold tracking-[-0.01em] text-[#0C0D10]">Atelier Léon</p>
              {SIDEBAR.map(({ label, icon: Icon, active }) => (
                <span
                  key={label}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                    active ? 'bg-[#0C0D10] text-white shadow-[0_6px_16px_-8px_rgba(12,13,16,0.5)]' : 'text-[#585F6B]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {label}
                </span>
              ))}
            </aside>

            {/* Contenu */}
            <div className="min-w-0 flex-1 p-3.5 sm:p-5">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <p className="text-[16px] font-semibold tracking-[-0.025em] text-[#0C0D10]">Bonjour, Léon</p>
                <span className="text-[11.5px] text-[#585F6B]">Données fictives</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                <Kpi label="Clients" value={128} delta="+12 ce mois" active={inView} />
                <Kpi label="Visites · 30 j" value={VISITS_TOTAL} delta="+8 %" active={inView} />
                <Kpi label="Taux de retour" value={64} suffix=" %" delta="+5 pts" active={inView} />
                <Kpi label="Note Google" value={4.8} decimals={1} delta="+0,2" active={inView} />
              </div>

              <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1.55fr_1fr]">
                <VisitsChart />
                <LoyaltyCard />
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Notifications flottantes en verre dépoli */}
      <div
        role="status"
        className="lg lg-frosted lg-toast-in lg-float-slow absolute -bottom-5 left-2 flex w-[min(86%,268px)] items-center gap-2.5 rounded-[20px] p-2.5 pr-3.5 sm:-bottom-7 sm:left-6 sm:w-[280px] sm:gap-3 sm:rounded-[22px] sm:p-3 sm:pr-4 md:-bottom-8 md:-left-9"
        style={delay(T.toastVisit)}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#15803D] text-white shadow-[0_6px_16px_-6px_rgba(21,128,61,0.5)] sm:h-9 sm:w-9">
          <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-[12.5px] font-medium leading-tight text-[#0C0D10] sm:text-[13px]">Nouvelle visite enregistrée</p>
          <p className="mt-0.5 truncate text-[11.5px] text-[#585F6B] sm:text-[12px]">{DEMO_CLIENTS[0]!.name} · à l’instant</p>
        </div>
      </div>

      <div
        role="status"
        className="lg lg-frosted lg-toast-in lg-float-slow-alt absolute -top-6 right-3 hidden items-center gap-3 rounded-[22px] p-3 pr-4 sm:right-6 sm:flex md:-right-9 md:-top-12"
        style={delay(T.toastStamp)}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0C0D10] text-[13px] font-semibold text-white tabular-nums">
          {STAMPS_BEFORE + 1}
        </span>
        <div>
          <p className="text-[13px] font-medium leading-tight text-[#0C0D10]">Un tampon ajouté</p>
          <p className="mt-0.5 text-[12px] text-[#585F6B] tabular-nums">
            Plus qu’une visite avant la récompense
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Section héro ---------- */

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const getReducedSnapshot = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getReducedServerSnapshot = () => false;

export default function Hero() {
  const { navigate } = useRouter();
  const reduced = useSyncExternalStore(subscribeReduced, getReducedSnapshot, getReducedServerSnapshot);

  const scrollToProduct = () => {
    document.querySelector('#produit')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#F3F5F9] pb-16 pt-24 sm:pb-28 sm:pt-36">
      {/* Visuel architectural Liquid Glass 4K en fond avec parallaxe douce */}
      <div
        aria-hidden
        data-parallax="0.22"
        className="lg-fade pointer-events-none absolute inset-x-0 -top-12 -z-10 h-[720px] [mask-image:linear-gradient(to_bottom,#000_52%,transparent_97%)] sm:h-[1040px]"
      >
        <div className="hero-art-drift relative h-full w-full">
          <img
            src={HERO_IMAGE_4K}
            alt=""
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-95"
          />
        </div>
      </div>

      {/* Faisceau de lumière argentée subtil derrière le titre */}
      <div aria-hidden className="hero-silver-beam -z-10" />

      {/* Voile lumineux pour une lisibilité typographique irréprochable */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(62%_42%_at_50%_24%,rgba(243,245,249,0.74)_0%,rgba(243,245,249,0.22)_58%,transparent_100%)]"
      />

      {/* Orbes optiques flottantes avec profondeurs de parallaxe distinctes */}
      <span
        aria-hidden
        data-parallax="-0.32"
        className="glass-orb left-[5%] top-[16%] hidden h-44 w-44 md:block"
        style={{ ['--orb-dur' as string]: '22s' }}
      />
      <span
        aria-hidden
        data-parallax="0.18"
        className="glass-orb right-[6%] top-[30%] hidden h-28 w-28 md:block"
        style={{ ['--orb-dur' as string]: '18s', animationDelay: '-6s' }}
      />
      <span
        aria-hidden
        data-parallax="-0.22"
        className="glass-orb bottom-[18%] left-[12%] hidden h-16 w-16 lg:block"
        style={{ ['--orb-dur' as string]: '15s', animationDelay: '-3s' }}
      />

      {/* Fondu porcelaine bas de héro + ligne d’horizon lumineuse */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-b from-transparent via-[#F3F5F9]/82 to-[#07090E]/[0.06] sm:h-72"
      />
      <span aria-hidden className="hero-horizon-seam" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p
            className="lg-enter lg lg-clear mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11.5px] font-medium tracking-[0.02em] text-[#0A0C10] sm:mb-5 sm:px-4 sm:text-[12px]"
            style={delay(T.kicker)}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2451E0] shadow-[0_0_8px_rgba(36,81,224,0.65)]" aria-hidden />
            Fidélité QR code · Sans engagement
          </p>

          <h1 className="text-balance text-[clamp(2.35rem,9vw,6.45rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-[#0A0C10] sm:leading-[0.95] sm:tracking-[-0.055em]">
            <span className="hero-title-mask">
              <span className="hero-title-line" style={delay(T.line1)}>
                Faites revenir
              </span>
            </span>
            <span className="hero-title-mask">
              <span className="hero-title-sheen" style={delay(T.line2)}>
                vos clients.
              </span>
            </span>
          </h1>

          <p
            className="lg-enter mx-auto mt-4 max-w-xl text-balance text-[clamp(0.95rem,1.6vw,1.24rem)] font-normal leading-[1.52] text-[#444C5B] sm:mt-6 sm:leading-[1.55]"
            style={delay(T.subtitle)}
          >
            Transformez chaque visite en retour régulier : fidélité par QR code, relances ciblées et avis Google réunis dans un seul espace.
          </p>

          <div
            className="lg-enter mt-6 flex w-full flex-col items-stretch gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-3"
            style={delay(T.actions)}
          >
            <button
              type="button"
              onClick={() => navigate({ name: 'signup' })}
              className={`group ${signatureButton('carbon', 'lg')} min-h-[48px] whitespace-nowrap`}
            >
              Commencer
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={scrollToProduct}
              className={`${signatureButton('glass', 'lg')} min-h-[48px] whitespace-nowrap`}
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden />
              Voir le produit
            </button>
          </div>

          <p
            className="lg-enter mt-3.5 text-[12px] font-medium text-[#525966] sm:mt-4 sm:text-[12.5px]"
            style={delay(T.actions + 90)}
          >
            Dès 49 € HT/mois · Clients illimités · Sans engagement · Sans application
          </p>
        </div>

        <div className="mt-9 sm:mt-14">
          <ProductFrame />
        </div>
      </div>
    </section>
  );
}
