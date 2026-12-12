'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, BarChart3, Gift, LayoutDashboard, Mail, QrCode, Send, Star, Users,
} from 'lucide-react';
import { Reveal, StatNumber } from '@/bolt/components/ui';
import { BarChart } from '@/bolt/components/charts';
import { useRouter } from '@/bolt/lib/router';
import { DEMO_CLIENTS, DEMO_HISTORY, DEMO_INACTIVE, DEMO_WEEK_VISITS } from '@/bolt/lib/demo-data';

/* ---------- Primitives de la présentation ---------- */

function PanelHeader({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <p className="text-[14px] font-semibold text-[#111113]">{title}</p>
      <span className="text-[11px] text-[#626873]">{meta}</span>
    </div>
  );
}

function Kpi({ label, value, detail }: { label: string; value: React.ReactNode; detail: string }) {
  return (
    <div className="rc-card rc-card-static rounded-2xl px-4 py-4">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#4B515B]">{label}</p>
      <p className="mt-1.5 text-[24px] font-semibold leading-none tracking-tight text-[#111113] tabular-nums">{value}</p>
      <p className="mt-1.5 text-[11.5px] text-[#4B515B]">{detail}</p>
    </div>
  );
}

function StatusChip({ status }: { status: 'actif' | 'a-relancer' | 'nouveau' }) {
  const map = {
    actif: { label: 'Actif', className: 'bg-emerald-50 text-emerald-700' },
    'a-relancer': { label: 'À relancer', className: 'bg-amber-50 text-amber-700' },
    nouveau: { label: 'Nouveau', className: 'bg-[#3558C8]/[0.08] text-[#3558C8]' },
  }[status];
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${map.className}`}>{map.label}</span>;
}

/* QR stylisé de démonstration : illustration, jamais scannable. */
function QrDemo({ className = '' }: { className?: string }) {
  const size = 21;
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder = (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
      if (inFinder) continue;
      if ((x * 7 + y * 11 + x * y) % 5 < 2) {
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" rx="0.15" />);
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} fill="currentColor" role="img" aria-label="QR code de démonstration, non scannable">
      {[[0, 0], [size - 7, 0], [0, size - 7]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0h7v7H0z" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="2" y="2" width="3" height="3" />
        </g>
      ))}
      {cells}
    </svg>
  );
}

/* ---------- Panneaux ---------- */

const HISTORY_ICONS: Record<string, typeof QrCode> = { qr: QrCode, star: Star, mail: Mail, users: Users, card: Gift };

function DashboardPanel() {
  return (
    <div className="grid gap-4">
      <PanelHeader title="Tableau de bord" meta="Atelier Léon · démonstration" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Clients fidélisés" value={<StatNumber value={148} />} detail="Inscrits au programme" />
        <Kpi label="Visites" value={<StatNumber value={612} />} detail="90 derniers jours" />
        <Kpi label="Revenus après relance" value={<StatNumber value={37} />} detail="Clients inactifs revenus" />
        <Kpi label="Avis Google" value={<StatNumber value={46} />} detail="Collectés via ReClient AI" />
      </div>
      <div className="rounded-xl border border-[#111113]/[0.06] bg-white">
        <div className="flex items-center justify-between border-b border-[#111113]/[0.06] px-4 py-3">
          <p className="text-[12px] font-semibold text-[#111113]">Activité récente</p>
          <span className="text-[10.5px] text-[#626873]">Aujourd’hui</span>
        </div>
        <ul className="divide-y divide-[#111113]/[0.05]">
          {DEMO_HISTORY.slice(0, 5).map((item) => {
            const Icon = HISTORY_ICONS[item.icon] ?? Users;
            return (
              <li key={item.text} className="flex items-center gap-3 px-4 py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#111113]/[0.04] text-[#111113]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <p className="min-w-0 flex-1 truncate text-[12px] text-[#111113]">{item.text}</p>
                <span className="shrink-0 text-[10.5px] text-[#626873]">{item.date}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function ClientsPanel() {
  return (
    <div className="grid gap-4">
      <PanelHeader title="Clients" meta="8 affichés · 128 au total · démonstration" />
      <div className="overflow-hidden rounded-xl border border-[#111113]/[0.06] bg-white">
        <div className="hidden grid-cols-[1.6fr_0.6fr_1fr_0.7fr] gap-4 border-b border-[#111113]/[0.06] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#626873] sm:grid">
          <span>Client</span>
          <span className="text-right">Visites</span>
          <span>Dernière visite</span>
          <span className="text-right">Statut</span>
        </div>
        <ul className="divide-y divide-[#111113]/[0.05]">
          {DEMO_CLIENTS.map((c) => (
            <li key={c.name} className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2.5 sm:grid-cols-[1.6fr_0.6fr_1fr_0.7fr] sm:gap-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111113]/[0.05] text-[10px] font-semibold text-[#111113]">
                  {c.initials}
                </span>
                <span className="truncate text-[12.5px] font-medium text-[#111113]">{c.name}</span>
              </div>
              <span className="hidden text-right text-[12px] text-[#626873] tabular-nums sm:block">{c.visits}</span>
              <span className="hidden text-[12px] text-[#626873] sm:block">{c.lastVisit}</span>
              <span className="justify-self-end"><StatusChip status={c.status} /></span>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-[10.5px] text-[#626873]">
        Clients fictifs. Aucune donnée personnelle réelle.
      </p>
    </div>
  );
}

function LoyaltyPanel() {
  const stamps = 8;
  const total = 10;
  return (
    <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
      <div className="grid gap-4">
        <PanelHeader title="Fidélité" meta="Carte client · démonstration" />
        <div className="rounded-xl border border-[#111113]/[0.06] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-semibold text-[#111113]">Camille Moreau</p>
              <p className="text-[10.5px] text-[#626873]">Membre depuis mars · 14 visites</p>
            </div>
            <span className="rounded-full bg-[#3558C8]/[0.08] px-2.5 py-1 text-[10px] font-semibold text-[#3558C8] tabular-nums">
              {stamps}/{total} tampons
            </span>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-1.5" aria-label={`${stamps} tampons sur ${total}`}>
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                className={`flex aspect-square items-center justify-center rounded-full text-[10px] sm:text-[9px] ${
                  i < stamps ? 'bg-[#111113] text-white' : 'bg-[#111113]/[0.05] text-[#626873]'
                }`}
              >
                {i < stamps ? '✓' : i + 1}
              </span>
            ))}
          </div>
          <div className="mt-4 rounded-lg bg-[#FAFAF9] px-3 py-2.5">
            <p className="text-[11px] font-medium text-[#111113]">Prochaine récompense</p>
            <p className="text-[11px] text-[#626873]">Coupe offerte — plus que 2 tampons.</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Scanner', 'S’inscrire', 'Tamponner'].map((step, i) => (
            <div key={step} className="rounded-lg border border-[#111113]/[0.06] bg-white px-2 py-2 text-center">
              <span className="text-[9.5px] font-semibold text-[#3558C8]">{i + 1}</span>
              <p className="text-[10.5px] text-[#111113]">{step}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#111113]/[0.06] bg-white p-5">
        <div className="rounded-xl border border-[#111113]/[0.08] p-3">
          <QrDemo className="h-28 w-28 text-[#111113]" />
        </div>
        <p className="mt-3 text-center text-[11px] font-medium text-[#111113]">QR code en caisse</p>
        <p className="mt-1 text-center text-[10.5px] leading-relaxed text-[#626873]">
          Illustration de démonstration, non scannable. L’inscription au comptoir reste possible sans smartphone.
        </p>
      </div>
    </div>
  );
}

function RelancesPanel() {
  return (
    <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-4">
        <PanelHeader title="Relances" meta="Clients inactifs · démonstration" />
        <div className="rounded-xl border border-[#111113]/[0.06] bg-white">
          <ul className="divide-y divide-[#111113]/[0.05]">
            {DEMO_INACTIVE.slice(0, 3).map((c) => (
              <li key={c.name} className="flex items-center gap-3 px-4 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111113]/[0.05] text-[10px] font-semibold text-[#111113]">
                  {c.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-medium text-[#111113]">{c.name}</p>
                  <p className="text-[10.5px] text-[#626873]">{c.lastVisit}</p>
                </div>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 tabular-nums">{c.days} j</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-[10.5px] text-[#626873]">
          Relances manuelles ou automatiques selon votre offre. SMS disponibles uniquement après confirmation du paiement.
        </p>
      </div>
      <div className="grid gap-4">
        <PanelHeader title="Message préparé" meta="À valider avant envoi" />
        <div className="rounded-xl border border-[#111113]/[0.06] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3558C8]/[0.08] px-2.5 py-1 text-[10px] font-semibold text-[#3558C8]">
              <Send className="h-3 w-3" /> Proposition IA
            </span>
            <span className="text-[10.5px] text-[#626873]">Canal autorisé : e-mail</span>
          </div>
          <div className="mt-3 rounded-lg bg-[#FAFAF9] px-3.5 py-3 text-[12px] leading-relaxed text-[#111113]">
            Bonjour Sofia, cela fait quelque temps que nous ne vous avons pas vu. Au plaisir de vous retrouver au salon.
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-md border border-[#111113]/[0.08] px-2.5 py-1 text-[10.5px] text-[#111113]">Relire</span>
            <span className="rounded-md border border-[#111113]/[0.08] px-2.5 py-1 text-[10.5px] text-[#111113]">Modifier</span>
            <span className="rounded-md bg-[#111113] px-2.5 py-1 text-[10.5px] font-medium text-white">Valider l’envoi</span>
          </div>
          <p className="mt-3 text-[10px] leading-relaxed text-[#626873]">
            Aucune relance automatique n’est présentée comme garantissant un retour du client.
          </p>
        </div>
      </div>
    </div>
  );
}

const WEEK_VISITS = DEMO_WEEK_VISITS;

function StatsPanel() {
  return (
    <div className="grid gap-4">
      <PanelHeader title="Statistiques" meta="12 dernières semaines · démonstration" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Visites" value={<StatNumber value={612} />} detail="90 derniers jours" />
        <Kpi label="Clients actifs" value={<StatNumber value={128} />} detail="Au moins une visite" />
        <Kpi label="Réactivation" value={<StatNumber value={9.2} suffix=" %" />} detail="Après relance" />
        <Kpi label="CA enregistré" value={<StatNumber value={9180} suffix=" €" />} detail="Visites valorisées à 15 €" />
      </div>
      <div className="rounded-xl border border-[#111113]/[0.06] bg-white p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-[12px] font-semibold text-[#111113]">Visites par semaine</p>
          <span className="text-[10.5px] text-[#626873] tabular-nums">612 visites</span>
        </div>
        <div className="mt-4">
          <BarChart
            tone="light"
            data={WEEK_VISITS.map((v, i): [string, number] => [`S${i + 1}`, v])}
            captions={WEEK_VISITS.map((_, i) => `Semaine ${i + 1}`)}
            unit=" visites"
            max={70}
            segments={2}
            highlight={WEEK_VISITS.length - 1}
            height="h-36"
          />
        </div>
        <p className="mt-2 text-[10px] text-[#626873]">
          Le CA enregistré correspond aux visites du salon, pas à un revenu généré par ReClient AI.
        </p>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */

const TABS = [
  { id: 'dashboard', label: 'Tableau de bord', shortLabel: 'Tableau', icon: LayoutDashboard, panel: DashboardPanel },
  { id: 'clients', label: 'Clients', shortLabel: 'Clients', icon: Users, panel: ClientsPanel },
  { id: 'loyalty', label: 'Fidélité', shortLabel: 'Fidélité', icon: QrCode, panel: LoyaltyPanel },
  { id: 'relances', label: 'Relances', shortLabel: 'Relances', icon: Send, panel: RelancesPanel },
  { id: 'stats', label: 'Statistiques', shortLabel: 'Stats', icon: BarChart3, panel: StatsPanel },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function ProductStage() {
  const { navigate } = useRouter();
  const [active, setActive] = useState<TabId>('dashboard');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);
  const ActivePanel = TABS.find((t) => t.id === active)?.panel ?? DashboardPanel;

  useEffect(() => {
    const measure = () => {
      const el = tabRefs.current[TABS.findIndex((t) => t.id === active)];
      if (el) setIndicator({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = TABS.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    const target = TABS[next];
    if (!target) return;
    setActive(target.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="produit" className="rc-lazy-section relative scroll-mt-24 overflow-hidden bg-[#F3F5F9] py-14 sm:scroll-mt-32 sm:py-28">
      <div
        aria-hidden
        data-parallax="-0.15"
        className="pointer-events-none absolute left-1/2 top-[34%] h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(68,112,240,0.08),transparent)] blur-2xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="blur">
            <span className="text-[12px] font-medium tracking-[0.04em] text-[#585F6B]">Le logiciel</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-3 text-balance text-[clamp(1.95rem,4.8vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.042em] text-[#0C0D10] sm:mt-4">
              Votre salon. Un seul écran.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-[#585F6B] sm:mt-5 sm:text-[16px]">
              Clients, fidélité, relances, statistiques : l’essentiel de votre quotidien réuni au même endroit.
            </p>
          </Reveal>
        </div>

        {/* Navigation de présentation — lisible et scrollable au pouce sur mobile */}
        <Reveal variant="scale" delay={100} className="mt-8 flex justify-center sm:mt-9">
          <div
            role="tablist"
            aria-label="Aperçu du logiciel"
            className="lg lg-frosted relative flex w-full max-w-3xl snap-x snap-mandatory gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {indicator && (
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-1.5 left-0 top-1.5 rounded-full bg-[#0C0D10] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_18px_-8px_rgba(12,13,16,0.5)] transition-[transform,width] duration-[380ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{ width: indicator.w, transform: `translateX(${indicator.x}px)` }}
              />
            )}
            {TABS.map((tab, i) => {
              const selected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`relative z-10 inline-flex min-h-[44px] flex-1 shrink-0 cursor-pointer snap-center items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[12px] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274EC8] active:scale-[0.97] sm:gap-2 sm:px-4 sm:text-[12.5px] ${
                    selected
                      ? `text-white ${indicator ? '' : 'bg-[#0C0D10]'}`
                      : 'text-[#585F6B] hover:text-[#0C0D10]'
                  }`}
                >
                  <tab.icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Fenêtre produit en verre optique */}
        <Reveal variant="scale" delay={140} className="mx-auto mt-7 max-w-5xl">
          <div data-parallax="-0.06" className="lg lg-ultra lg-caustic rounded-[34px] p-2.5 sm:p-3">
            <div className="overflow-hidden rounded-[24px] bg-white/90 ring-1 ring-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl">
              <div className="flex h-11 items-center justify-between border-b border-[#0C0D10]/[0.05] px-4">
                <div className="flex items-center gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0C0D10]/[0.10]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0C0D10]/[0.10]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0C0D10]/[0.10]" />
                </div>
                <span className="hidden text-[11px] text-[#585F6B] sm:inline">
                  espace.reclient.ai
                </span>
                <span className="text-[11px] font-medium text-[#585F6B]">Démonstration</span>
              </div>

              <div
                key={active}
                role="tabpanel"
                id={`panel-${active}`}
                aria-labelledby={`tab-${active}`}
                tabIndex={0}
                className="min-h-[340px] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#274EC8] rc-panel-in sm:min-h-[360px] sm:p-6"
              >
                <ActivePanel />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3.5">
            <div className="flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => navigate({ name: 'signup' })}
                className="btn-carbon group inline-flex h-12 min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[14px] font-medium text-white transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274EC8] active:scale-[0.98]"
              >
                Commencer
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => navigate({ name: 'dashboard' })}
                className="lg lg-clear lg-interactive group inline-flex h-12 min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[13.5px] font-medium text-[#0C0D10] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274EC8]"
              >
                Explorer la démo complète
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </button>
            </div>
            <p className="max-w-md text-center text-[11.5px] leading-relaxed text-[#585F6B]">
              Aperçu de démonstration avec des données fictives · Sans engagement.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
