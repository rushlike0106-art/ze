'use client';
import { useState, type ReactNode, type MouseEventHandler } from 'react';
import { ChevronRight } from 'lucide-react';
import { Avatar } from './ui';
import { LineChart } from './charts';

/** `icon` est un élément React (et non un composant) pour rester sérialisable
 *  depuis une page serveur vers ce composant client (frontière RSC). */
type Shortcut = { icon: ReactNode; t: string; d: string; href: string; click?: MouseEventHandler<HTMLAnchorElement> };
type Client = { id?: string; initials: string; name: string; lastVisit: string; detail: string; status: string };
type Props = { kpis: ReactNode; chartTitle: string; badge?: ReactNode; bars: number[]; startLabel: string; endLabel: string;
  actions: Shortcut[]; clients: Client[]; clientsHref: string; openClients?: MouseEventHandler<HTMLAnchorElement>; showClients?: boolean;
  /** Previous-period series, same length as `bars`. */
  compare?: number[];
  /** Optional bento tiles shown beside the chart (rating, relances…). */
  insights?: ReactNode;
  /** Optional recent-activity tile. */
  activity?: ReactNode };

const PERIODS = [
  { weeks: 4, label: '4 sem.' },
  { weeks: 8, label: '8 sem.' },
  { weeks: 12, label: '12 sem.' },
] as const;

export function Overview({ kpis, chartTitle, badge, bars, startLabel, endLabel, actions, clients, clientsHref, openClients, showClients = true, compare, insights, activity }: Props) {
  const [weeks, setWeeks] = useState<number>(Math.min(12, bars.length));
  const count = Math.min(weeks, bars.length);
  const shown = bars.slice(-count);
  const shownCompare = compare?.slice(-count);
  const offset = bars.length - count;
  const total = shown.reduce((s, v) => s + v, 0);
  const prevTotal = shownCompare?.reduce((s, v) => s + v, 0);
  const evolution = prevTotal ? Math.round(((total - prevTotal) / prevTotal) * 100) : null;

  return (
    <div className="rc-stagger flex flex-col gap-4 lg:gap-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis}
      </div>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        <section className="dk-panel p-5 sm:p-6 lg:col-span-2" aria-label={chartTitle}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">{chartTitle}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[12.5px] text-ink-600 dark:text-ink-300">
                <span className="dk-num text-[22px] font-semibold text-ink-950 dark:text-white">{total.toLocaleString('fr-FR')}</span>
                {total === 1 ? 'visite' : 'visites'} sur {count} semaines
                {evolution !== null && (
                  <span className={`font-semibold tabular-nums ${evolution >= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
                    {evolution >= 0 ? '+' : ''}{evolution} % vs période précédente
                  </span>
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {badge}
              <div className="dk-well flex p-0.5" role="group" aria-label="Période affichée">
                {PERIODS.filter((p) => p.weeks <= bars.length).map((p) => (
                  <button
                    key={p.weeks}
                    type="button"
                    aria-pressed={count === p.weeks}
                    onClick={() => setWeeks(p.weeks)}
                    className={`min-h-8 rounded-[10px] px-2.5 text-[12px] font-medium tabular-nums transition-colors cursor-pointer ${
                      count === p.weeks
                        ? 'bg-white text-ink-950 shadow-[0_1px_3px_rgba(17,20,24,0.12)] dark:bg-white/10 dark:text-white'
                        : 'text-ink-600 hover:text-ink-950 dark:text-ink-300 dark:hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {shownCompare && (
            <div className="mt-4 flex items-center gap-4 text-[11.5px] text-ink-600 dark:text-ink-300" aria-hidden>
              <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-accent-600 dark:bg-accent-400" /> Période actuelle</span>
              <span className="flex items-center gap-1.5"><span className="h-0 w-4 border-t-2 border-dashed border-ink-400 dark:border-silver/50" /> Période précédente</span>
            </div>
          )}
          <div className="mt-5">
            <LineChart
              key={count}
              values={shown}
              compare={shownCompare}
              ariaLabel={chartTitle}
              height="h-52"
              startLabel={count === bars.length ? startLabel : `Il y a ${count} sem.`}
              endLabel={endLabel}
              labels={shown.map((_, i) => `Semaine ${offset + i + 1}`)}
              unit=" visites"
            />
          </div>
        </section>

        {insights ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">{insights}</div> : <Shortcuts actions={actions} />}
      </div>

      <div className={`grid gap-4 lg:gap-5 ${insights ? 'md:grid-cols-2 xl:grid-cols-3' : ''}`}>
        {insights && <Shortcuts actions={actions} />}
        {showClients && <section className="dk-panel" aria-label="Derniers clients">
          <div className="dk-divider flex items-center justify-between border-b px-5 py-4">
            <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Derniers clients</p>
            <a href={clientsHref} onClick={openClients} className="rounded-md text-[12.5px] font-medium text-accent-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500 dark:text-accent-300 cursor-pointer">Tout voir</a>
          </div>
          <div className="divide-y divide-ink-950/[0.06] dark:divide-white/[0.06]">
            {clients.length === 0 && <p className="px-5 py-4 text-sm text-ink-600 dark:text-ink-300">Aucun client enregistré.</p>}
            {clients.map((c, i) => (
              <div key={c.id ?? c.name} className="dk-hover-row flex items-center gap-3.5 px-5 py-3">
                <Avatar initials={c.initials} tone={i} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-medium text-ink-950 dark:text-white">{c.name}</p>
                  <p className="text-[12px] text-ink-600 dark:text-ink-300">{c.lastVisit}</p>
                </div>
                <span hidden={!c.detail} className="hidden rounded-full bg-ink-950/[0.05] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-ink-600 sm:inline dark:bg-white/[0.07] dark:text-ink-300">{c.detail}</span>
                <span className={`h-2 w-2 rounded-full ${c.status === 'actif' ? 'bg-emerald-500' : c.status === 'nouveau' ? 'bg-accent-500 dark:bg-accent-400' : 'bg-amber-400'}`} aria-label={c.status === 'actif' ? 'Actif' : c.status === 'nouveau' ? 'Nouveau' : 'À relancer'} />
              </div>
            ))}
          </div>
        </section>}
        {activity}
      </div>
    </div>
  );
}

function Shortcuts({ actions }: { actions: Shortcut[] }) {
  return (
    <section className="dk-panel p-5" aria-label="Raccourcis utiles">
      <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Raccourcis utiles</p>
      <div className="mt-4 flex flex-col gap-2">
        {actions.map((a) => (
          <a
            key={a.t}
            href={a.href}
            onClick={a.click}
            className="dk-well group flex w-full items-center gap-3.5 p-3 text-left transition-[border-color,transform] duration-200 hover:-translate-y-px hover:border-accent-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500 cursor-pointer"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors group-hover:bg-accent-700 dark:bg-white/[0.08] dark:text-accent-300 dark:group-hover:bg-accent-400/20">
              <span className="[&_svg]:h-[18px] [&_svg]:w-[18px]" aria-hidden>{a.icon}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold text-ink-950 dark:text-white">{a.t}</span>
              <span className="block truncate text-[12px] text-ink-600 dark:text-ink-300">{a.d}</span>
            </span>
            <ChevronRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 dark:text-ink-300" aria-hidden />
          </a>
        ))}
      </div>
    </section>
  );
}
