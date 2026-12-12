'use client';
import { Overview } from '@/bolt/components/Overview';
import { HistoryRows } from '@/bolt/components/HistoryRows';
import { TeamRows } from '@/bolt/components/TeamRows';
import { Kpi } from '@/bolt/components/Kpi';
import { BarChart, LineChart, RingGauge } from '@/bolt/components/charts';
import { Sidebar, MobileTabBar, type NavGroup } from '@/bolt/components/Sidebar';
import { LoyaltyCard, QrSvg } from '@/bolt/components/LoyaltyCard';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  LayoutDashboard, Users, UserMinus, QrCode, Send, Star, BarChart3, History, UsersRound,
  Receipt, Settings, LifeBuoy, Sun, Moon, X, Sparkles, Crown, ArrowRight,
  Plus, Search, ScanLine, ChevronRight,
} from 'lucide-react';
import { Avatar, Button, Stars, StatNumber, Check as CheckIcon } from '@/bolt/components/ui';
import { Logo } from '@/bolt/components/Navbar';
import { PLANS, PLAN_RANK, type PlanId } from '@/bolt/lib/plans';
import { DEMO_CLIENTS, DEMO_INACTIVE, DEMO_REVIEWS, DEMO_HISTORY, DEMO_TEAM, type DemoClient } from '@/bolt/lib/demo-data';
import { DashboardFrame, DashboardTitle } from '@/bolt/components/DashboardFrame';
import { useRouter } from '@/bolt/lib/router';

type Theme = 'light' | 'dark';

function subscribeTheme(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains('dark');
}

function getThemeServerSnapshot(): boolean {
  return false;
}

const NAV = [
  { id: 'apercu', label: 'Vue d’ensemble', icon: LayoutDashboard },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'inactifs', label: 'Clients inactifs', icon: UserMinus },
  { id: 'fidelite', label: 'Fidélité', icon: QrCode },
  { id: 'relances', label: 'Relances', icon: Send },
  { id: 'avis', label: 'Avis Google', icon: Star },
  { id: 'stats', label: 'Statistiques', icon: BarChart3 },
  { id: 'historique', label: 'Historique', icon: History },
  { id: 'equipe', label: 'Équipe', icon: UsersRound },
  { id: 'abonnement', label: 'Abonnement', icon: Crown },
  { id: 'facturation', label: 'Facturation', icon: Receipt },
  { id: 'parametres', label: 'Paramètres', icon: Settings },
  { id: 'assistance', label: 'Assistance', icon: LifeBuoy },
] as const;

type SectionId = (typeof NAV)[number]['id'];

const NAV_GROUPS: Array<{ title: string; ids: SectionId[] }> = [
  { title: 'Pilotage', ids: ['apercu', 'stats', 'historique'] },
  { title: 'Clients', ids: ['clients', 'inactifs', 'fidelite'] },
  { title: 'Croissance', ids: ['relances', 'avis'] },
  { title: 'Compte', ids: ['equipe', 'abonnement', 'facturation', 'parametres', 'assistance'] },
];
const MOBILE_TABS: SectionId[] = ['apercu', 'clients', 'fidelite', 'avis'];
const MOBILE_LABELS: Partial<Record<SectionId, string>> = { apercu: 'Accueil', avis: 'Avis' };
const CARD_URL = 'https://demo.reclient.ai/carte/atelier-leon';

/* ------- Sections verrouillées selon l'offre ------- */
const LOCKED: Partial<Record<SectionId, PlanId>> = {
  inactifs: 'premium',
  relances: 'premium',
  avis: 'premium',
  stats: 'business', // statistiques avancées
};

/* ------- KPI ------- */
/* ------- Bandeau de démonstration ------- */
function DemoBanner() {
  return (
    <div className="dk-well mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
      <p className="flex items-center gap-2 text-[12px] text-ink-600 dark:text-ink-300">
        <ScanLine className="h-3.5 w-3.5" aria-hidden />
        Espace de démonstration · données fictives, aucune action réelle.
      </p>
      <span className="rounded-full bg-accent-600/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-accent-700 dark:bg-accent-400/15 dark:text-accent-300">Démo</span>
    </div>
  );
}

/* ------- Placeholder verrouillé ------- */
function LockedPanel({ plan, section, minimum }: { plan: PlanId; section: string; minimum: PlanId }) {
  const need = minimum === 'premium' ? 'Premium IA' : 'Business ou Premium IA';
  return (
    <div className="dk-panel relative overflow-hidden p-10 text-center">
      <div className="pointer-events-none absolute inset-0 bg-white/60 backdrop-blur-[2px] dark:bg-ink-950/60" />
      <div className="relative mx-auto max-w-sm">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-950 text-white">
          <Sparkles className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-lg font-semibold text-ink-950 dark:text-white">« {section} » n’est pas incluse dans l’offre {PLANS.find((p) => p.id === plan)!.name}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-600 dark:text-ink-200">
          Cette rubrique fait partie de l’offre {need}. Changez d’offre en haut à droite pour comparer les trois espaces.
        </p>
      </div>
    </div>
  );
}

/* ==================================================================== */

export default function Dashboard() {
  const plan = useSearchParams().get('offre');
  const { navigate } = useRouter();
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);
  const [section, setSection] = useState<SectionId>('apercu');
  const [planSel, setPlanSel] = useState<PlanId>(PLANS.find((offer) => offer.id === plan)?.id || 'premium');
  const [showPlanSwitcher, setShowPlanSwitcher] = useState(false);
  const [search, setSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const [clients, setClients] = useState(DEMO_CLIENTS);
  const [team, setTeam] = useState<Array<{ name: string; initials: string; role: string; access: string }>>([...DEMO_TEAM]);
  const [reviews, setReviews] = useState(DEMO_REVIEWS.map(r => ({ ...r, reply: String(r.reply), status: String(r.status) })));
  const [contacted, setContacted] = useState<string[]>([]);
  const [rules, setRules] = useState<boolean[]>([true, true, false]);
  const [dialog, setDialog] = useState<{ title: string; text: string; field?: string; initial?: string; save?: (value: string) => void } | null>(null);
  const [notice, setNotice] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const switcherRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (dialog) dialogRef.current?.showModal(); }, [dialog]);
  useEffect(() => {
    const matched = PLANS.find((offer) => offer.id === plan)?.id;
    if (matched) setPlanSel(matched);
  }, [plan]);
  useEffect(() => {
    if (!showPlanSwitcher) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShowPlanSwitcher(false); };
    const onClick = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) setShowPlanSwitcher(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [showPlanSwitcher]);

  function addClient(name: string) {
    const added: DemoClient = { name, initials: name.slice(0, 2).toUpperCase(), phone: '—', status: 'nouveau', visits: 0, stamps: 0, lastVisit: '—' };
    setClients(previous => [...previous, added]);
  }

  function editReply(author: string, reply: string) {
    setDialog({ title: 'Modifier la réponse', text: author, field: 'Réponse', initial: reply,
      save: value => setReviews(previous => previous.map(r => r.author === author ? { ...r, reply: value } : r)) });
  }

  const rank = PLAN_RANK[planSel];
  const currentPlan = PLANS.find((p) => p.id === planSel)!;
  const isLocked = (s: SectionId): boolean => {
    const need = LOCKED[s];
    return !!need && rank < PLAN_RANK[need];
  };
  const navItem = (id: SectionId) => {
    const n = NAV.find((x) => x.id === id)!;
    const need = LOCKED[id];
    return {
      id: n.id,
      label: n.label,
      icon: n.icon,
      lockLabel: isLocked(id) && need ? (PLAN_RANK[need] === 2 ? 'Premium IA' : 'Business+') : undefined,
    };
  };
  const navGroups: NavGroup[] = NAV_GROUPS.map((g) => ({ title: g.title, items: g.ids.map(navItem) }));
  const mobileItems = MOBILE_TABS.map((id) => ({ ...navItem(id), label: MOBILE_LABELS[id] ?? navItem(id).label }));

  const filteredClients = useMemo(
    () => clients.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())),
    [clients, search]
  );

  const themeBtn = (
    <button
      onClick={() => {
        const next = !getThemeSnapshot();
        const apply = () => {
          document.documentElement.classList.toggle('dark', next);
          try { localStorage.setItem('rc-theme', next ? 'dark' : 'light'); } catch { /* stockage indisponible */ }
        };
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
        if (doc.startViewTransition && !reduce) doc.startViewTransition(apply); else apply();
      }}
      className="dk-well flex h-10 w-10 items-center justify-center text-ink-600 transition-colors hover:text-ink-950 dark:text-ink-300 dark:hover:text-white cursor-pointer"
      aria-label={dark ? 'Passer en thème clair' : 'Passer en thème sombre'}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );

  /* ---------------- rendu des sections ---------------- */
  function renderSection() {
    if (isLocked(section)) {
      return <LockedPanel minimum={LOCKED[section]!} plan={planSel} section={NAV.find((n) => n.id === section)!.label} />;
    }

    switch (section) {
      case 'apercu':
        return (
          <Overview kpis={<>
              <Kpi featured label="Visites ce mois" value={214} delta="+8 %" up hint="vs 198 le mois dernier" spark={[160, 172, 168, 181, 190, 204, 209, 214]} />
              <Kpi label="Clients inscrits" value={128} delta="+12" up hint="12 nouveaux ce mois" spark={[88, 94, 97, 103, 110, 118, 124, 128]} />
              <Kpi label="Note Google" value={4.8} delta="+0,2" up hint="sur 96 avis" spark={[4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8]} />
              <Kpi label="Clients revenus" value={37} delta="+23" up hint="grâce aux relances" spark={[4, 8, 11, 14, 22, 27, 33, 37]} />
            </>} chartTitle="Visites hebdomadaires"
            bars={[38, 44, 41, 52, 49, 58, 55, 63, 61, 72, 78, 84]}
            compare={[34, 36, 39, 40, 42, 45, 44, 48, 50, 53, 55, 58]}
            startLabel="Sept." endLabel="Déc."
            insights={<>
              <section className="dk-panel flex items-center gap-5 p-5" aria-label="Objectif de fidélisation">
                <RingGauge value={0.72} label="72 %" caption="de retour" size={104} />
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Taux de retour</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600 dark:text-ink-300">72 % de vos clients reviennent sous 60 jours. Objectif : 80 %.</p>
                </div>
              </section>
              <section className="dk-panel flex flex-col p-5" aria-label="Clients à relancer">
                <div className="flex items-center justify-between">
                  <p className="text-[14px] font-semibold text-ink-950 dark:text-white">À relancer</p>
                  <span className="dk-num text-[22px] font-semibold text-ink-950 dark:text-white">{DEMO_INACTIVE.length}</span>
                </div>
                <p className="mt-1 text-[12.5px] text-ink-600 dark:text-ink-300">Clients sans visite depuis plus de 30 jours (premier seuil de relance).</p>
                <div className="mt-4 flex -space-x-2">
                  {DEMO_INACTIVE.slice(0, 5).map((c, i) => (
                    <span key={c.name} className="rounded-full ring-2 ring-white dark:ring-[#16191E]"><Avatar initials={c.initials} tone={i + 2} size="sm" /></span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSection(rank >= 2 ? 'inactifs' : 'relances')}
                  className="mt-4 flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-ink-950 px-4 text-[12.5px] font-semibold text-white transition-transform hover:-translate-y-px dark:bg-white dark:text-ink-950 cursor-pointer"
                >
                  {rank >= 2 ? 'Préparer la relance' : 'Découvrir Premium IA'} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </button>
              </section>
            </>}
            actions={[
                    { icon: <ScanLine className="h-[18px] w-[18px]" />, t: 'Enregistrer une visite', d: 'Rechercher un client', s: 'fidelite' },
                    { icon: <Send className="h-[18px] w-[18px]" />, t: 'Envoyer une relance', d: rank >= 2 ? '3 clients inactifs prêts' : 'Offre Premium IA', s: rank >= 2 ? 'inactifs' : 'relances' },
                    { icon: <Star className="h-[18px] w-[18px]" />, t: 'Répondre à un avis', d: rank >= 2 ? '1 réponse IA à valider' : 'Offre Premium IA', s: rank >= 2 ? 'avis' : 'avis' },
                  ].map(a => ({ ...a, href: '#'+a.s, click: event => { event.preventDefault(); setSection(a.s as SectionId); } }))}
            clients={clients.slice(0, 5).map(c => ({ ...c, detail: (c.stamps ?? c.visits)+' tampons' }))}
            clientsHref="#clients" openClients={event => { event.preventDefault(); setSection('clients'); }} />
        );

      case 'clients':
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500 dark:text-ink-300" aria-hidden />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher un client…"
                  aria-label="Rechercher un client"
                  className="dk-input dk-input-icon h-10 w-full"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setDialog({ title: 'Importer un exemple CSV', text: 'Ajoutez une fiche exemple à la liste locale de démonstration.', save: () => addClient('Client exemple ' + (clients.length + 1)) })}>
                  Importer CSV
                </Button>
                <Button variant="dark" onClick={() => setDialog({ title: 'Ajouter une fiche de démonstration', text: 'Utilisez un nom fictif.', field: 'Nom', save: addClient })}>
                  <Plus className="h-4 w-4" /> Ajouter
                </Button>
              </div>
            </div>
            <div className="dk-panel overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-ink-100 text-left dark:border-white/10">
                      {['Client', 'Téléphone', 'Visites', 'Tampons', 'Dernière visite', 'Statut'].map((h) => (
                        <th key={h} className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-ink-600 dark:text-ink-300">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100 dark:divide-white/10">
                    {filteredClients.map((c, i) => (
                      <tr key={c.name} className="dk-hover-row">
                        <td className="px-5 py-3">
                          <span className="flex items-center gap-3">
                            <Avatar initials={c.initials} tone={i} size="sm" />
                            <span className="text-[13.5px] font-medium text-ink-950 dark:text-white">{c.name}</span>
                          </span>
                        </td>
                        <td className="px-5 py-3 text-[13px] text-ink-600 dark:text-ink-200">{c.phone}</td>
                        <td className="px-5 py-3 text-[13px] text-ink-700 dark:text-ink-200">{c.visits}</td>
                        <td className="px-5 py-3">
                          <span className="flex items-center gap-2.5">
                            <span className="dk-num w-5 text-[13px] font-semibold text-ink-950 dark:text-white">{c.stamps ?? c.visits}</span>
                            <span className="dk-stamps" role="img" aria-label={`${Math.min(10, c.stamps ?? c.visits)} tampons sur 10 pour la prochaine récompense`}>
                              {Array.from({ length: 10 }).map((_, k) => <i key={k} data-on={k < Math.min(10, c.stamps ?? c.visits)} />)}
                            </span>
                          </span>
                        </td>
                        <td className="px-5 py-3 text-[13px] text-ink-600 dark:text-ink-200">{c.lastVisit}</td>
                        <td className="px-5 py-3">
                          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            c.status === 'actif'
                              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                              : c.status === 'nouveau'
                                ? 'bg-accent-50 text-accent-600 dark:bg-accent-500/15 dark:text-accent-300'
                                : 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400'
                          }`}>
                            {c.status === 'actif' ? 'Actif' : c.status === 'nouveau' ? 'Nouveau' : 'À relancer'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {search && filteredClients.length === 0 && (
              <p className="text-center text-[14px] text-ink-600 dark:text-ink-300">Aucun client ne correspond à « {search} » dans cette démonstration.</p>
            )}
          </div>
        );

      case 'inactifs':
        return (
          <div className="space-y-4">
            <div className="dk-panel dk-hero p-5 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-end gap-4">
                  <span className="dk-num text-[56px] font-semibold leading-none text-ink-950 dark:text-white">{DEMO_INACTIVE.length}</span>
                  <div className="pb-1">
                    <p className="text-[15px] font-semibold text-ink-950 dark:text-white">clients à récupérer</p>
                    <p className="text-[12.5px] text-ink-600 dark:text-ink-300">Sans visite depuis plus de 30 jours. Vous validez chaque relance avant envoi.</p>
                  </div>
                </div>
                <dl className="flex gap-6 text-[12.5px]">
                  <div><dt className="dk-eyebrow">Prioritaires</dt><dd className="dk-num mt-1 text-[20px] font-semibold text-ink-950 dark:text-white">{DEMO_INACTIVE.filter(c => c.days >= 60).length}</dd></div>
                  <div><dt className="dk-eyebrow">Déjà relancés</dt><dd className="dk-num mt-1 text-[20px] font-semibold text-ink-950 dark:text-white">{contacted.length}</dd></div>
                </dl>
              </div>
            </div>
            {[...DEMO_INACTIVE].sort((a, b) => b.days - a.days).map((c, i) => (
              <div key={c.name} className="dk-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <Avatar initials={c.initials} tone={i} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[14px] font-semibold text-ink-950 dark:text-white">{c.name}</p>
                    <span className={`dk-chip ${c.days >= 90 ? 'dk-chip-danger' : c.days >= 60 ? 'dk-chip-warn' : 'dk-chip-soft'}`}>
                      {c.days >= 90 ? 'Dernière relance' : c.days >= 60 ? 'Prioritaire' : 'Relance douce'}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-ink-600 dark:text-ink-300">Inactif depuis <span className="dk-num font-semibold">{c.days} jours</span> · dernière visite : {c.lastVisit}</p>
                  <div className="dk-meter mt-2" role="img" aria-label={`${c.days} jours d’inactivité, seuils à 30, 60 et 90 jours`}>
                    <span style={{ width: `${Math.min(100, (c.days / 90) * 100)}%` }} />
                  </div>
                  <p className="mt-2.5 flex items-start gap-2 rounded-xl border border-accent-200/60 bg-accent-50/70 px-3 py-2 text-[12.5px] leading-relaxed text-accent-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-100">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600 dark:text-accent-300" aria-hidden /> {c.suggested}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Button variant="outline" onClick={() => setDialog({ title: 'Aperçu du message', text: 'Bonjour ' + c.name.split(' ')[0] + ', votre salon serait heureux de vous revoir.' })}>Aperçu du message</Button>
                  <Button variant="dark" disabled={contacted.includes(c.name)} onClick={() => setContacted(previous => [...previous, c.name])}>
                    <Send className="h-3.5 w-3.5" /> {contacted.includes(c.name) ? 'Relance simulée' : 'Relancer'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        );

      case 'fidelite':
        return (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <LoyaltyCard shop="Atelier Léon" client="Camille R. · membre depuis mars" stamps={7} total={10} reward="Coupe offerte" url={CARD_URL} />
              <div className="dk-panel flex items-center gap-5 p-5">
                <div className="shrink-0 rounded-xl bg-white p-1.5 shadow-[0_1px_3px_rgba(17,20,24,0.12)]">
                  <QrSvg value={CARD_URL} label="QR code d’inscription au programme" className="h-20 w-20" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-ink-950 dark:text-white">QR code du commerce</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600 dark:text-ink-300">À présenter en boutique : le client scanne et rejoint le programme.</p>
                  </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="dk-panel p-5">
                <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Récompenses du programme</p>
                <div className="mt-4 space-y-2.5">
                  {[
                    { t: 'Coupe offerte', p: '10 tampons', ok: false },
                  ].map((r) => (
                    <div key={r.t} className="flex items-center justify-between rounded-xl border border-ink-100 px-4 py-3 dark:border-white/10">
                      <span className="text-[13.5px] text-ink-800 dark:text-ink-100">{r.t}</span>
                      <span className={`text-[12px] font-semibold ${r.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-ink-600 dark:text-ink-300'}`}>{r.p}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="dk-panel p-5">
                <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Coupes validées ce mois</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 dark:text-white"><StatNumber value={248} /></p>
                <p className="text-[12.5px] text-ink-600 dark:text-ink-300">+ 214 visites validées — données fictives</p>
              </div>
            </div>
          </div>
        );

      case 'relances':
        return (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { l: 'Relances envoyées (30 j)', v: 42 },
                { l: 'Clients revenus', v: 11 },
                { l: 'Taux de retour', v: 26, s: '%' },
              ].map((s) => (
                <div key={s.l} className="dk-panel p-5">
                  <p className="text-[13px] text-ink-600 dark:text-ink-200">{s.l}</p>
                  <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink-950 dark:text-white">
                    <StatNumber value={s.v} suffix={s.s || ''} />
                  </p>
                </div>
              ))}
            </div>
            <div className="dk-panel p-5">
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Relances automatiques</p>
              </div>
              <div className="dk-well mt-4 divide-y divide-[var(--cg-border)]">
                {[
                  { t: 'Absence de 30 jours', d: 'Message doux avec rappel des tampons disponibles' },
                  { t: 'Absence de 60 jours', d: 'Offre de retour valable 2 semaines' },
                  { t: 'Absence de 90 jours', d: 'Invitation à redécouvrir le salon' },
                ].map((r, index) => (
                  <div key={r.t} className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-medium text-ink-950 dark:text-white">{r.t}</p>
                      <p className="text-[12.5px] text-ink-600 dark:text-ink-300">{r.d}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={rules[index]}
                      aria-label={`${r.t} : ${rules[index] ? 'activée' : 'désactivée'}`}
                      onClick={() => setRules(previous => previous.map((v, k) => (k === index ? !v : v)))}
                      className="dk-switch"
                    >
                      <span />
                    </button>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] text-ink-600 dark:text-ink-300">Démonstration : aucun message n’est réellement envoyé.</p>
            </div>
          </div>
        );

      case 'avis':
        return (
          <div className="space-y-4">
            <div className="dk-panel flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-5">
                <div>
                  <p className="text-4xl font-semibold tracking-tight text-ink-950 dark:text-white">4,8</p>
                  <Stars n={5} className="mt-1" />
                </div>
                <div className="h-12 w-px bg-ink-100 dark:bg-white/10" />
                <div>
                  <p className="text-[14px] font-semibold text-ink-950 dark:text-white">46 nouveaux avis</p>
                  <p className="text-[12.5px] text-ink-600 dark:text-ink-300">collectés sur 90 jours — données fictives</p>
                </div>
              </div>

            </div>
            {reviews.map((r) => (
              <div key={r.author} className="dk-panel p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Stars n={r.rating} />
                    <span className="text-[13.5px] font-semibold text-ink-950 dark:text-white">{r.author}</span>
                    <span className="text-[12px] text-ink-600 dark:text-ink-300">{r.date}</span>
                  </div>
                  {r.status === 'publiée' ? (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <CheckIcon className="h-3 w-3" /> Réponse publiée
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-full bg-accent-50 px-2.5 py-1 text-[11px] font-semibold text-accent-600 dark:bg-accent-500/15 dark:text-accent-300">
                      <Sparkles className="h-3 w-3" /> Réponse IA à valider
                    </span>
                  )}
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink-600 dark:text-ink-200">« {r.text} »</p>
                {r.reply && (
                  <div className="mt-3 flex gap-2.5 rounded-xl bg-ink-50 p-3.5 dark:bg-white/5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent-600 text-white">
                      <Sparkles className="h-3 w-3" />
                    </span>
                    <p className="text-[12.5px] leading-relaxed text-ink-600 dark:text-ink-200">{r.reply}</p>
                  </div>
                )}
                {r.status !== 'publiée' && (
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" onClick={() => editReply(r.author, r.reply)}>Modifier</Button>
                    <Button variant="dark" onClick={() => r.reply.trim() ? setReviews(previous => previous.map(item => item.author === r.author ? { ...item, status: 'publiée' } : item)) : editReply(r.author, '')}>Publier la réponse</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        );

      case 'stats':
        return (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Kpi dark={dark} label="Visites / semaine" value={86} delta="+12 %" up spark={[60, 66, 63, 71, 75, 80, 83, 86]} />
              <Kpi dark={dark} label="Nouveaux clients" value={18} delta="+5" up spark={[9, 12, 11, 13, 15, 16, 17, 18]} />
              <Kpi dark={dark} label="Récompenses offertes" value={9} delta="-2" up={false} spark={[14, 13, 15, 12, 11, 10, 10, 9]} />
              <Kpi dark={dark} label="Taux de réactivation" value={9.2} suffix=" %" delta="+1,8 pt" up spark={[5.2, 6, 6.4, 7, 7.8, 8.4, 8.9, 9.2]} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="dk-panel p-5">
                <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Répartition des visites par jour</p>
                <div className="mt-6">
                  <BarChart data={[['Lun', 42], ['Mar', 58], ['Mer', 71], ['Jeu', 64], ['Ven', 88], ['Sam', 100], ['Dim', 18]]} unit=" %" height="h-44" />
                </div>
              </div>
              <div className="dk-panel p-5">
                <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Chiffre d’affaires estimé par semaine</p>
                <div className="mt-6"><LineChart values={[580, 610, 590, 660, 705, 740, 790, 860]} labels={['Sem. 1','Sem. 2','Sem. 3','Sem. 4','Sem. 5','Sem. 6','Sem. 7','Sem. 8']} unit=" €" height="h-44" ariaLabel="Chiffre d’affaires estimé" startLabel="Il y a 8 sem." endLabel="Cette semaine" /></div>
                <p className="mt-3 text-[12.5px] text-ink-600 dark:text-ink-300">Estimation : visites × panier moyen fictif de 15 €. Il ne s’agit pas d’un montant encaissé.</p>
              </div>
            </div>
          </div>
        );

      case 'historique':
        return (
          <div className="dk-panel">
            <div className="border-b border-ink-100 px-5 py-4 dark:border-white/10">
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Activité récente</p>
            </div>
            <HistoryRows rows={DEMO_HISTORY.map((h, index) => ({ ...h, id: String(index), tag: h.plan }))} />
          </div>
        );

      case 'equipe':
        return (
          <div className="dk-panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4 dark:border-white/10">
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Membres de l’équipe</p>
              <Button variant="outline" onClick={() => setDialog({ title: 'Inviter un membre', text: 'Invitation locale de démonstration.', field: 'Nom fictif', save: name => setTeam(previous => [...previous, { name, initials: name.slice(0, 2).toUpperCase(), role: 'Membre', access: 'Invitation simulée' }]) })}>
                <Plus className="h-4 w-4" /> Inviter
              </Button>
            </div>
            <TeamRows members={team.map((m, index) => ({ ...m, id: String(index) }))} />
          </div>
        );

      case 'abonnement':
        return (
          <div className="space-y-4">
            <div className="dk-panel p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-950 text-white">
                    <Crown className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[16px] font-semibold text-ink-950 dark:text-white">Offre actuelle : {currentPlan.name}</p>
                    <p className="text-[13px] text-ink-600 dark:text-ink-300">{currentPlan.price} € HT/mois · sans engagement</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[12px] font-semibold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  Démonstration — aucun paiement
                </span>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {PLANS.map((p) => {
                const active = p.id === planSel;
                return (
                  <div key={p.id} className={`dk-plan dk-plan-${PLANS.indexOf(p)} flex flex-col p-6 ${active ? 'is-current' : ''}`}>
                    <div className="flex items-center justify-between">
                      <p className="text-[15px] font-semibold text-ink-950 dark:text-white">{p.name}</p>
                      {active && <span className="dk-chip dk-chip-soft">Actuelle</span>}
                    </div>
                    <p className="dk-num mt-3 text-[34px] font-semibold leading-none tracking-tight text-ink-950 dark:text-white">{p.price} €<span className="ml-1 text-[13px] font-normal tracking-normal text-ink-600 dark:text-ink-300">HT/mois</span></p>
                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-[var(--cg-border)] pt-5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-[13px] leading-snug text-ink-700 dark:text-ink-100">
                          <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600 dark:text-accent-300" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={active ? 'outline' : 'dark'}
                      className="mt-6 w-full"
                      disabled={active}
                      onClick={() => setPlanSel(p.id)}
                    >
                      {active ? 'Offre en cours' : `Passer à ${p.name}`}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'facturation':
        return (
          <div className="space-y-4">
            <div className="dk-panel p-6">
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Prochaine échéance</p>
              <p className="mt-1 text-[13px] text-ink-600 dark:text-ink-300">Démonstration — aucun moyen de paiement n’est enregistré.</p>
            </div>
            <div className="dk-panel overflow-hidden">
              <div className="border-b border-ink-100 px-5 py-4 dark:border-white/10">
                <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Historique de facturation (fictif)</p>
              </div>
              <div className="divide-y divide-ink-100 dark:divide-white/10">
                {[
                  { d: '1 déc. 2026', a: `${currentPlan.price},00 € HT`, s: 'Payée (simulation)' },
                  { d: '1 nov. 2026', a: `${currentPlan.price},00 € HT`, s: 'Payée (simulation)' },
                  { d: '1 oct. 2026', a: `${currentPlan.price},00 € HT`, s: 'Payée (simulation)' },
                ].map((f, i) => (
                  <div key={i} className="dk-hover-row flex items-center justify-between px-5 py-3.5">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-100 text-ink-500 dark:bg-white/10 dark:text-ink-200">
                        <Receipt className="h-4 w-4" />
                      </span>
                      <span className="text-[13.5px] text-ink-800 dark:text-ink-100">Abonnement {currentPlan.name} — {f.d}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[13.5px] font-medium text-ink-950 dark:text-white">{f.a}</span>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">{f.s}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'parametres':
        return (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="dk-panel p-6">
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Informations du commerce</p>
              <div className="mt-5 space-y-4">
                <label className="block">
                  <span className="text-[13px] font-medium text-ink-600 dark:text-ink-200">Nom du commerce</span>
                  <input defaultValue="Atelier Léon" className="dk-input mt-1.5 h-11 w-full" />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-ink-600 dark:text-ink-200">Ville</span>
                  <input defaultValue="Paris 11ᵉ" className="dk-input mt-1.5 h-11 w-full" />
                </label>
              </div>
            </div>
            <div className="dk-panel p-6">
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Apparence</p>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-ink-100 px-4 py-3.5 dark:border-white/10">
                <span className="text-[13.5px] text-ink-800 dark:text-ink-100">Thème de l’espace</span>
                <div className="flex gap-1.5 rounded-full bg-ink-100 p-1 dark:bg-white/10">
                  {(['light', 'dark'] as Theme[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        const next = t === 'dark';
                        document.documentElement.classList.toggle('dark', next);
                        try { localStorage.setItem('rc-theme', next ? 'dark' : 'light'); } catch { /* stockage indisponible */ }
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                        dark === (t === 'dark') ? 'bg-white text-ink-950 shadow-soft dark:bg-ink-700 dark:text-white' : 'text-ink-500'
                      }`}
                    >
                      {t === 'light' ? 'Clair' : 'Sombre'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-ink-100 px-4 py-3.5 dark:border-white/10">
                <span className="text-[13.5px] text-ink-800 dark:text-ink-100">Réponses IA aux avis (validation manuelle)</span>
                <span className={`relative h-6 w-11 rounded-full transition-colors ${rank >= 2 ? 'bg-accent-600' : 'bg-ink-200 dark:bg-white/20'}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${rank >= 2 ? 'left-[22px]' : 'left-0.5'}`} />
                </span>
              </div>
              {rank < 2 && <p className="mt-2 text-[12px] text-ink-600 dark:text-ink-300">Réservé à l’offre Premium IA.</p>}
            </div>
          </div>
        );

      case 'assistance':
        return (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="dk-panel p-6">
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Ressources d’aide</p>
              <div className="mt-5 space-y-2.5">
                {[
                  { t: 'Démarrer avec le QR code', d: 'Guide en 3 minutes', section: 'fidelite' },
                  { t: 'Importer mes clients', d: 'Modèle CSV inclus', section: 'clients' },
                  { t: 'Configurer les relances', d: 'Bonnes pratiques', section: 'relances' },
                  { t: 'Comprendre mes statistiques', d: 'Visite guidée', section: 'stats' },
                ].map((r) => (
                  <button key={r.t} onClick={() => setSection(r.section as SectionId)} className="group flex w-full items-center justify-between rounded-xl border border-ink-100 px-4 py-3.5 text-left transition-all hover:border-accent-300 dark:border-white/10 cursor-pointer">
                    <span>
                      <span className="block text-[13.5px] font-medium text-ink-950 dark:text-white">{r.t}</span>
                      <span className="block text-[12px] text-ink-600 dark:text-ink-300">{r.d}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-ink-300 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </div>
            <div className="dk-panel p-6">
              <p className="text-[14px] font-semibold text-ink-950 dark:text-white">Contacter l’équipe</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600 dark:text-ink-200">
                {rank >= 2
                  ? 'Avec l’offre Premium IA, vous bénéficiez de l’assistance prioritaire (réponse sous 2 heures ouvrées).'
                  : 'L’assistance prioritaire est incluse dans l’offre Premium IA.'}
              </p>
              <Button variant="dark" className="mt-5" onClick={() => setDialog({ title: 'Assistance de démonstration', text: 'La demande reste dans la démonstration.', field: 'Message', save: () => setNotice('Demande de démonstration enregistrée pour cette visite.') })}>
                Ouvrir une demande (démonstration)
              </Button>
              <p className="mt-3 text-[12px] text-ink-600 dark:text-ink-300">Démonstration : aucun message réel n’est envoyé.</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  }

  const sectionLabel = NAV.find((n) => n.id === section)!.label;

  return (
    <div className={dark ? 'dark' : ''}>
      <DashboardFrame header={
          <div className="flex h-16 items-center gap-2 px-3 sm:gap-4 sm:px-6">
            <button
              className="dk-well flex h-10 w-10 items-center justify-center text-ink-600 lg:hidden dark:text-ink-300 cursor-pointer"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={sidebarOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={sidebarOpen}
              aria-controls="dk-sidebar"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <LayoutDashboard className="h-4 w-4" />}
            </button>
            <div className="flex items-center gap-3">
              <Logo dark={dark} onClick={() => navigate({ name: 'landing' })} />
              <span className="hidden rounded-full bg-ink-950/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-ink-600 md:block dark:bg-white/[0.07] dark:text-ink-300">
                Espace commerçant · démo
              </span>
            </div>
            <label className="dk-well ml-4 hidden h-10 max-w-xs flex-1 items-center gap-2 px-3 xl:flex">
              <Search className="h-4 w-4 text-ink-400 dark:text-ink-300" aria-hidden />
              <span className="sr-only">Rechercher un client</span>
              <input
                type="search"
                value={search}
                onChange={(e) => { setSearch(e.target.value); if (e.target.value) setSection('clients'); }}
                placeholder="Rechercher un client…"
                className="h-full w-full bg-transparent text-[13px] text-ink-950 outline-none placeholder:text-ink-400 dark:text-white dark:placeholder:text-ink-300"
              />
            </label>

            <div className="ml-auto flex items-center gap-2.5">
              {/* Sélecteur d'offre pour comparer */}
              <div ref={switcherRef} className="relative">
                <button
                  onClick={() => setShowPlanSwitcher(!showPlanSwitcher)}
                  className="dk-well flex h-10 items-center gap-2 px-3.5 text-[12.5px] font-medium text-ink-800 transition-colors dark:text-ink-100 cursor-pointer"
                  aria-expanded={showPlanSwitcher}
                >
                  <Crown className="h-3.5 w-3.5 text-accent-500" />
                  <span className="hidden sm:inline">{currentPlan.name}</span>
                  <ChevronRight className={`h-3 w-3 transition-transform ${showPlanSwitcher ? 'rotate-90' : ''}`} />
                </button>
                {showPlanSwitcher && (
                  <div className="dk-glass absolute right-0 top-12 z-50 w-64 animate-scale-in overflow-hidden rounded-2xl border shadow-lift">
                    <p className="border-b border-ink-100 px-4 py-3 text-[12px] font-semibold text-ink-600 dark:text-ink-300 dark:border-white/10">
                      Comparer les trois espaces
                    </p>
                    {PLANS.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => { setPlanSel(p.id); setSection('apercu'); setShowPlanSwitcher(false); }}
                        className={`flex w-full items-center justify-between px-4 py-3 text-left text-[13.5px] transition-colors cursor-pointer ${
                          p.id === planSel ? 'bg-accent-50 font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-300' : 'text-ink-700 hover:bg-ink-50 dark:text-ink-100 dark:hover:bg-white/5'
                        }`}
                      >
                        {p.name}
                        <span className="text-[12px] font-normal text-ink-600 dark:text-ink-300">{p.price} € HT/mois</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {themeBtn}
              <Button variant="ghost" className="hidden sm:inline-flex dark:text-white dark:hover:bg-white/10" onClick={() => navigate({ name: 'landing' })}>
                Quitter la démo
              </Button>
            </div>
          </div>
      } sidebar={<>
          <Sidebar
            groups={navGroups}
            active={section}
            onSelect={(id) => { setSection(id as SectionId); setSidebarOpen(false); }}
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed((c) => !c)}
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            footer={
              <div className="dk-well p-4">
                <p className="text-[12.5px] font-semibold text-ink-950 dark:text-white">Rapport de performance</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-ink-600 dark:text-ink-300">Bilan de démonstration sur 90 jours.</p>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'report' })}
                  className="mt-3 flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-ink-950 px-3 text-[12px] font-semibold text-white transition-transform hover:-translate-y-px dark:bg-white dark:text-ink-950 cursor-pointer"
                >
                  Ouvrir le rapport <ArrowRight className="h-3 w-3" aria-hidden />
                </button>
              </div>
            }
          />
          <MobileTabBar
            items={mobileItems}
            active={section}
            onSelect={(id) => setSection(id as SectionId)}
            onMore={() => setSidebarOpen(true)}
          />
      </>}>

            <DemoBanner />
            {notice && <p role="status" className="dk-panel mb-4 p-4">{notice}</p>}
            {dialog && <dialog ref={dialogRef} onClose={() => setDialog(null)} className="m-auto w-[min(90vw,28rem)] rounded-2xl bg-white p-6 text-ink-950 shadow-lift backdrop:bg-black/40">
              <form onSubmit={event => {
                event.preventDefault();
                const value = String(new FormData(event.currentTarget).get('value') || '').trim();
                if (dialog.field && !value) return;
                dialog.save?.(value);
                dialogRef.current?.close();
              }}>
                <h2 className="text-xl font-semibold">{dialog.title}</h2><p className="my-4 text-sm">{dialog.text}</p>
                {dialog.field && <label className="block text-sm">{dialog.field}<input name="value" className="dk-input mt-2 h-11 w-full" required maxLength={500} defaultValue={dialog.initial} /></label>}
                <div className="mt-5 flex justify-end gap-2">
                  {dialog.save && <Button type="button" variant="outline" onClick={() => dialogRef.current?.close()}>Annuler</Button>}
                  <Button type="submit" variant="dark">{dialog.save ? 'Valider' : 'Fermer'}</Button>
                </div>
              </form>
            </dialog>}
            <div key={`bar-${section}`} className="rc-route-bar" aria-hidden />
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div key={`title-${section}`} className="rc-title-in">
                <DashboardTitle>{sectionLabel}</DashboardTitle>
                <p className="mt-1 text-[13.5px] text-ink-600 dark:text-ink-300">
                  {currentPlan.name} · Données de démonstration
                </p>
              </div>
            </div>
            <div key={section} className="rc-stagger">
              {renderSection()}
            </div>
          </DashboardFrame>
    </div>
  );
}
