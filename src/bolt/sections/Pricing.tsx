import { useMemo, useState, type CSSProperties } from 'react';
import { Check, Plus, ArrowRight, Minus, UsersRound } from 'lucide-react';
import { Reveal, Check as CheckIcon } from '@/bolt/components/ui';
import {
  PLANS,
  FEATURE_MATRIX,
  PLAN_QUOTA_LINES,
  PLAN_SUMMARIES,
  SIMULATOR_PRESETS,
  FAQ_ITEMS,
  type Plan,
} from '@/bolt/lib/plans';
import { useRouter } from '@/bolt/lib/router';
import { useAnimatedNumber, useTiltGlare } from '@/bolt/lib/hooks';

function Cell({ v, premium = false }: { v: string | boolean; premium?: boolean }) {
  if (v === true)
    return (
      <span className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full ${premium ? 'bg-[#0C0D10] text-white' : 'bg-[#0C0D10]/[0.06] text-[#0C0D10]'}`}>
        <Check style={{ width: 13, height: 13 }} strokeWidth={2.4} aria-label="Inclus" />
      </span>
    );
  if (v === false) return <span className="mx-auto block w-3 text-center text-[14px] leading-none text-[#0C0D10]/25" aria-label="Non inclus">—</span>;
  return <span className={`text-[12.5px] tabular-nums ${premium ? 'font-semibold text-[#0C0D10]' : 'font-medium text-[#585F6B]'}`}>{v}</span>;
}

function PremiumCell({ v }: { v: string | boolean }) {
  if (v === true)
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0C0D10] shadow-[0_4px_12px_-4px_rgba(255,255,255,0.45)]">
        <Check style={{ width: 13, height: 13 }} strokeWidth={2.6} aria-label="Inclus" />
      </span>
    );
  if (v === false) return <span className="mx-auto block w-3 text-center text-[14px] leading-none text-white/30" aria-label="Non inclus">—</span>;
  return <span className="text-[12.5px] font-semibold text-white tabular-nums">{v}</span>;
}

function fillPercent(value: number, min: number, max: number) {
  return `${Math.round(((value - min) / (max - min)) * 1000) / 10}%`;
}

const euro = (value: number) => value.toLocaleString('fr-FR', { maximumFractionDigits: 0 });

/* ---------- Monolithe Premium IA avec inclinaison tactile 3D & reflet ---------- */
function PremiumPlanCard({
  p,
  selected,
  onChoose,
  onSelect,
  onKeyDown,
}: {
  p: Plan;
  selected: boolean;
  onChoose: () => void;
  onSelect: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}) {
  const tiltRef = useTiltGlare<HTMLDivElement>(3.2);

  return (
    <div className="relative flex h-full flex-col">
      <span className="plan-glow" aria-hidden />
      <div
        ref={tiltRef}
        role="radio"
        tabIndex={selected ? 0 : -1}
        aria-checked={selected}
        onClick={onChoose}
        onKeyDown={onKeyDown}
        className={`plan-card plan-premium plan-premium-tilt relative flex h-full flex-1 cursor-pointer flex-col rounded-[30px] p-5 text-white outline-none focus-visible:ring-2 focus-visible:ring-[#B9CCDF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F5F9] sm:p-6 ${
          selected ? 'plan-selected-ring' : ''
        }`}
      >
        <span className="plan-sweep" aria-hidden />

        {/* En-tête de palier inspiré de Netflix — version verre obsidienne & saphir */}
        <div className="relative z-10 rounded-[22px] border border-white/[0.16] bg-[linear-gradient(135deg,#253B74_0%,#131C38_52%,#0B0F1A_100%)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_-14px_rgba(0,0,0,0.6)]">
          <div className="flex min-h-[22px] items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B9CCDF]">
              Premium
            </span>
            {selected ? (
              <span className="plan-selected-badge inline-flex items-center gap-1 rounded-full bg-white/[0.14] px-2.5 py-0.5 text-[10.5px] font-semibold text-white ring-1 ring-white/25">
                <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden />
                Sélectionné
              </span>
            ) : (
              <span className="text-[11px] font-medium text-white/[0.62]">
                Mensuel
              </span>
            )}
          </div>
          <h3 className="mt-2.5 text-[26px] font-semibold leading-none tracking-[-0.03em] text-white">
            {p.name}
          </h3>
          <p className="mt-2 text-[13px] leading-snug text-white/[0.72]">
            {p.tagline}
          </p>
          <div className="mt-5 flex items-baseline gap-1.5 border-t border-white/[0.12] pt-4">
            <span className="text-[46px] font-semibold leading-none tracking-[-0.05em] text-white tabular-nums">
              {p.price} €
            </span>
            <span className="text-[12px] font-normal text-white/[0.6]">HT / mois</span>
          </div>
        </div>

        <p className="relative z-10 mt-4 px-1 text-[12px] font-medium text-[#B8CCFF]">
          {PLAN_QUOTA_LINES[p.id]}
        </p>

        {/* Chiffres clés sans surcharge de boîtes — séparateurs hairlines */}
        <dl
          className="relative z-10 mt-7 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-white/[0.12] py-5"
          aria-label="Ce que Premium IA ajoute"
        >
          {[
            ['4×', 'volume SMS'],
            ['2,5×', 'volume e-mails'],
            ['100', 'réponses IA / mois'],
            ['Inclus', 'site vitrine + domaine'],
          ].map(([big, small]) => (
            <div key={big}>
              <dt className="text-[11px] leading-snug text-white/55">{small}</dt>
              <dd className="mt-1 text-[20px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
                {big}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="relative z-10 mt-7 flex-1 space-y-3">
          {p.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/[0.82]">
              <span className="mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-white/[0.14]">
                <CheckIcon className="h-2.5 w-2.5 text-white" />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="plan-cta-premium rc-sheen group relative z-10 mt-8 inline-flex h-12 min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[14px] font-semibold tracking-[-0.01em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985]"
        >
          Passer en Premium IA
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* ---------- Simulateur minimaliste en verre fumé (3 offres + scénarios) ---------- */
function ProfitabilitySimulator() {
  const { navigate } = useRouter();
  const [selectedPlanId, setSelectedPlanId] = useState<Plan['id']>('premium');
  const [clients, setClients] = useState(120);
  const [averageSpend, setAverageSpend] = useState(35);
  const [returnRate, setReturnRate] = useState(15);
  const estimate = useMemo(
    () => Math.round(clients * (returnRate / 100) * averageSpend),
    [clients, averageSpend, returnRate],
  );
  const selectedPlan = useMemo(
    () => PLANS.find((plan) => plan.id === selectedPlanId) ?? PLANS[2]!,
    [selectedPlanId],
  );
  const subscription = selectedPlan.price;
  const difference = estimate - subscription;
  const shownEstimate = useAnimatedNumber(estimate);
  const shownDifference = useAnimatedNumber(Math.abs(difference));
  const returning = Math.round(clients * (returnRate / 100));
  const breakEven = Math.max(1, Math.ceil(subscription / averageSpend));

  const rows = [
    { label: 'Clients suivis', value: `${clients}`, min: 20, max: 500, step: 10, current: clients, onChange: setClients, fill: fillPercent(clients, 20, 500) },
    { label: 'Panier moyen', value: `${averageSpend} €`, min: 15, max: 100, step: 5, current: averageSpend, onChange: setAverageSpend, fill: fillPercent(averageSpend, 15, 100) },
    { label: 'Retour estimé', value: `${returnRate} %`, min: 5, max: 40, step: 1, current: returnRate, onChange: setReturnRate, fill: fillPercent(returnRate, 5, 40) },
  ];

  return (
    <Reveal variant="scale" className="mt-20">
      <div className="plan-premium relative isolate overflow-hidden rounded-[32px] text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="rc-aurora absolute -left-24 -top-32 h-[420px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(96,136,255,0.28),transparent)] blur-3xl" />
          <div className="absolute -bottom-40 right-0 h-[380px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(200,214,240,0.14),transparent)] blur-3xl" />
        </div>
        <div className="grid gap-8 p-5 sm:gap-10 sm:p-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-14">
          <div>
            <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#9EB8FF]">
              Simulateur indicatif · Données de démonstration
            </p>
            <h3 className="mt-3.5 text-balance text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-[1.06] tracking-[-0.038em] text-white">
              Et si quelques clients revenaient ?
            </h3>
            <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-white/[0.68]">
              Choisissez une offre ou un scénario pour estimer un chiffre d’affaires potentiel. Aucun résultat financier n’est garanti.
            </p>

            {/* Scénarios rapides en un clic */}
            <div className="mt-5 flex flex-wrap gap-2" aria-label="Scénarios rapides">
              {SIMULATOR_PRESETS.map((preset) => {
                const isPreset = clients === preset.clients && averageSpend === preset.spend && returnRate === preset.rate;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setClients(preset.clients);
                      setAverageSpend(preset.spend);
                      setReturnRate(preset.rate);
                    }}
                    className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors duration-200 active:scale-[0.97] ${
                      isPreset
                        ? 'border-[#9EB8FF]/70 bg-[#9EB8FF]/20 text-white'
                        : 'border-white/[0.14] bg-white/[0.04] text-white/[0.72] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Sélecteur des 3 offres — grandes cibles tactiles */}
            <div
              role="radiogroup"
              aria-label="Choisir l’offre à simuler"
              className="mt-5 grid w-full grid-cols-1 gap-1.5 rounded-2xl border border-white/[0.12] bg-white/[0.05] p-1.5 backdrop-blur-xl sm:inline-flex sm:w-auto sm:flex-nowrap sm:rounded-full"
            >
              {PLANS.map((plan) => {
                const active = plan.id === selectedPlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-xl px-4 py-2 text-[13px] font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[40px] sm:rounded-full sm:text-[12.5px] ${
                      active
                        ? 'bg-white text-[#0B0D14] shadow-[0_6px_18px_-6px_rgba(255,255,255,0.55)]'
                        : 'text-white/[0.74] hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    {plan.name} · {plan.price} €
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-5 sm:mt-7">
              {rows.map((row) => (
                <div key={row.label} className="block">
                  <div className="flex items-center justify-between gap-3 text-[13.5px] font-medium text-white/85">
                    <span className="flex items-center gap-2">
                      {row.label === 'Clients suivis' && <UsersRound className="h-4 w-4 text-white/50" aria-hidden />}
                      {row.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => row.onChange(Math.max(row.min, row.current - row.step))}
                        disabled={row.current <= row.min}
                        aria-label={`Diminuer ${row.label}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 transition-colors hover:bg-white/[0.14] active:scale-[0.92] disabled:opacity-35"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden />
                      </button>
                      <strong className="min-w-[54px] text-center text-[14px] font-semibold text-white tabular-nums">{row.value}</strong>
                      <button
                        type="button"
                        onClick={() => row.onChange(Math.min(row.max, row.current + row.step))}
                        disabled={row.current >= row.max}
                        aria-label={`Augmenter ${row.label}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 transition-colors hover:bg-white/[0.14] active:scale-[0.92] disabled:opacity-35"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={row.min}
                    max={row.max}
                    step={row.step}
                    value={row.current}
                    onChange={(e) => row.onChange(Number(e.target.value))}
                    aria-label={row.label}
                    className="rc-range mt-3.5 w-full"
                    style={{ '--fill': row.fill } as CSSProperties}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-white/[0.12] bg-white/[0.045] p-5 backdrop-blur-2xl sm:rounded-[26px] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[12.5px] font-medium text-white/[0.74]">
                Chiffre d’affaires potentiel / mois
              </p>
              <span className="rounded-full border border-white/[0.14] bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-white/[0.78]">
                Offre {selectedPlan.name}
              </span>
            </div>
            <p className="mt-3 text-[clamp(3rem,6.5vw,4.5rem)] font-semibold leading-none tracking-[-0.055em] text-white tabular-nums" aria-live="polite">
              {euro(shownEstimate)} <span className="text-[0.52em] font-medium text-white/55">€</span>
            </p>
            <p className="mt-3 text-[12.5px] text-white/[0.68]">
              Hypothèse : environ <strong className="font-semibold text-white tabular-nums">{returning}</strong> client{returning > 1 ? 's' : ''} revenu{returning > 1 ? 's' : ''} · montant de l’offre couvert dès <strong className="font-semibold text-[#9EB8FF] tabular-nums">{breakEven} visite{breakEven > 1 ? 's' : ''}</strong> au panier moyen saisi.
            </p>
            <div className="mt-6 space-y-3 border-t border-white/[0.1] pt-5">
              <div className="flex items-center justify-between gap-4 text-[13.5px]">
                <span className="text-white/[0.68]">Abonnement {selectedPlan.name}</span>
                <span className="font-semibold text-white tabular-nums">− {euro(subscription)} € HT</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-3.5">
                <span className="max-w-[250px] text-[12.5px] leading-snug text-white/[0.78]">
                  Écart indicatif après abonnement <span className="block text-[11.5px] text-white/50">(ce n’est pas un bénéfice net)</span>
                </span>
                <span className={`shrink-0 text-[24px] font-semibold tracking-[-0.035em] tabular-nums ${difference >= 0 ? 'text-[#86EFAC]' : 'text-[#FDE68A]'}`}>
                  {difference >= 0 ? '' : '− '}{euro(shownDifference)} €
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'signup', plan: selectedPlan.id })}
              className="plan-cta-premium rc-sheen group relative mt-6 inline-flex h-12 min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[13.5px] font-semibold tracking-[-0.01em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985]"
            >
              Commencer avec {selectedPlan.name} · {selectedPlan.price} € HT/mois
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </button>
            <p className="mt-4 text-[11.5px] leading-relaxed text-white/[0.56]">
              Distinction importante : le chiffre d’affaires potentiel ne tient compte ni des charges, ni des impôts, ni des achats fournisseurs. Il ne constitue donc pas un bénéfice et ne représente aucune garantie de résultat. Montants affichés hors taxes.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Pricing() {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState('');
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPlanId, setSelectedPlanId] = useState<Plan['id']>('premium');

  const handlePlanKeyDown = (index: number) => (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedPlanId(PLANS[index]!.id);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (index + 1) % PLANS.length;
      setSelectedPlanId(PLANS[next]!.id);
      const group = e.currentTarget.closest('[role="radiogroup"]');
      group?.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (index - 1 + PLANS.length) % PLANS.length;
      setSelectedPlanId(PLANS[prev]!.id);
      const group = e.currentTarget.closest('[role="radiogroup"]');
      group?.querySelectorAll<HTMLElement>('[role="radio"]')[prev]?.focus();
    }
  };

  return (
    <section id="tarifs" className="rc-lazy-section relative scroll-mt-24 overflow-hidden bg-[#F3F5F9] py-14 sm:scroll-mt-32 sm:py-28">
      {/* Lueur optique ambiante discrète derrière la carte Premium IA */}
      <div
        aria-hidden
        data-parallax="0.16"
        className="pointer-events-none absolute right-[8%] top-[18%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(68,112,240,0.12),transparent)] blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="blur">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#525966]">Tarifs</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-balance text-[clamp(2.15rem,4.8vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.042em] text-[#0A0C10]">
              Choisissez votre prochain niveau.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-4 text-[16px] leading-relaxed text-[#525966]">
              Mensuel, sans engagement et clients illimités sur chaque offre.
            </p>
          </Reveal>
        </div>

        {/* Cartes tarifaires interactives et sélectionnables (radiogroup) */}
        <div
          role="radiogroup"
          aria-label="Choisir une offre ReClient AI"
          className="mt-12 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-7"
        >
          {PLANS.map((p, index) => {
            const dark = Boolean(p.highlight);
            const selected = selectedPlanId === p.id;
            if (dark) {
              return (
                <Reveal key={p.id} variant="scale" delay={140} className="h-full">
                  <PremiumPlanCard
                    p={p}
                    selected={selected}
                    onChoose={() => setSelectedPlanId(p.id)}
                    onSelect={() => navigate({ name: 'signup', plan: p.id })}
                    onKeyDown={handlePlanKeyDown(index)}
                  />
                </Reveal>
              );
            }
            const isBusiness = p.id === 'business';
            const finish = isBusiness ? 'plan-silver' : 'plan-porcelain';
            const headerClass = isBusiness
              ? 'border-[#2451E0]/[0.18] bg-[linear-gradient(135deg,#DFE9FC_0%,#ECF2FE_54%,#CDDDF9_100%)] text-[#0B1B40]'
              : 'border-[#0A0C10]/[0.07] bg-[linear-gradient(135deg,#F0F3F8_0%,#F9FAFC_56%,#E7ECF4_100%)] text-[#0A0C10]';
            const tierLabel = isBusiness ? 'Croissance' : 'Essentiel';
            return (
              <Reveal key={p.id} variant="up" delay={index * 90} className="h-full">
                <div
                  role="radio"
                  tabIndex={selected ? 0 : -1}
                  aria-checked={selected}
                  onClick={() => setSelectedPlanId(p.id)}
                  onKeyDown={handlePlanKeyDown(index)}
                  className={`plan-card ${finish} relative flex h-full cursor-pointer flex-col rounded-[30px] p-5 outline-none focus-visible:ring-2 focus-visible:ring-[#3558C8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F5F9] sm:p-6 ${
                    selected ? 'plan-selected-ring' : ''
                  }`}
                >
                  {/* En-tête de palier inspiré de Netflix — verre clair teinté */}
                  <div className={`rounded-[22px] border p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.92)] ${headerClass}`}>
                    <div className="flex min-h-[22px] items-center justify-between gap-2">
                      <span className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${isBusiness ? 'text-[#2451E0]' : 'text-[#525966]'}`}>
                        {tierLabel}
                      </span>
                      {selected ? (
                        <span className="plan-selected-badge inline-flex items-center gap-1 rounded-full bg-[#0A0C10] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                          <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden />
                          Sélectionné
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium opacity-65">
                          Mensuel
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 text-[24px] font-semibold leading-none tracking-[-0.025em]">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-snug opacity-75">
                      {p.tagline}
                    </p>
                    <div className="mt-5 flex items-baseline gap-1.5 border-t border-current/[0.1] pt-4">
                      <span className="text-[44px] font-semibold leading-none tracking-[-0.045em] tabular-nums">
                        {p.price} €
                      </span>
                      <span className="text-[12px] font-normal opacity-70">HT / mois</span>
                    </div>
                  </div>

                  <p className="mt-4 px-1 text-[12px] font-medium text-[#525966]">
                    {PLAN_QUOTA_LINES[p.id]}
                  </p>

                  <ul className="mt-5 flex-1 space-y-3 border-t border-[#0A0C10]/[0.06] px-1 pt-5">
                    {p.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#383D47]">
                        <span className={`mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full ${isBusiness ? 'bg-[#2451E0]/[0.12]' : 'bg-[#0A0C10]/[0.06]'}`}>
                          <CheckIcon className={`h-2.5 w-2.5 ${isBusiness ? 'text-[#2451E0]' : 'text-[#0A0C10]'}`} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate({ name: 'signup', plan: p.id });
                    }}
                    className="lg lg-clear lg-interactive relative mt-8 inline-flex h-12 min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[14px] font-medium text-[#0A0C10] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2451E0]"
                  >
                    Sélectionner
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Résumé dynamique accessible de l’offre sélectionnée avec accès direct */}
        <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center justify-between gap-3 rounded-2xl border border-[#0A0C10]/[0.07] bg-white/[0.76] px-5 py-3 shadow-[inset_0_1px_0_#fff] backdrop-blur-md sm:flex-row sm:gap-4">
          <p aria-live="polite" className="text-center text-[13px] font-medium text-[#0A0C10] sm:text-left">
            {PLAN_SUMMARIES[selectedPlanId]}
          </p>
          <button
            type="button"
            onClick={() => navigate({ name: 'signup', plan: selectedPlanId })}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0A0C10] px-4 text-[12.5px] font-semibold text-white transition-transform duration-150 hover:bg-[#1A1E28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2451E0] active:scale-[0.97]"
          >
            Continuer
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>

        {/* Réassurance acheteur épurée + règle SMS */}
        <Reveal variant="blur" delay={140}>
          <div className="mt-8 space-y-3 border-t border-[#0C0D10]/[0.06] pt-7 text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#383D47]">
              <span>Sans engagement</span>
              <span aria-hidden>·</span>
              <span>Changement d’offre à tout moment</span>
              <span aria-hidden>·</span>
              <span>Import CSV inclus</span>
              <span aria-hidden>·</span>
              <span>Données exportables</span>
            </div>
            <p className="text-[12px] text-[#525966]">
              Recharge SMS supplémentaire : <strong className="font-semibold text-[#0A0C10]">100 SMS pour 7 €</strong> · SMS disponibles uniquement après confirmation du paiement.
            </p>
          </div>
        </Reveal>

        {/* Comparatif mobile intuitif (synchronisé avec l’offre sélectionnée) */}
        <Reveal variant="up" className="mt-14 md:hidden">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#585F6B]">Comparatif</p>
            <h3 className="mt-2.5 text-balance text-[1.65rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0C0D10]">
              Tout ce qui est inclus.
            </h3>
          </div>
          <div
            role="tablist"
            aria-label="Comparer les offres"
            className="mt-6 grid grid-cols-3 gap-1 rounded-2xl border border-[#0A0C10]/[0.08] bg-white/75 p-1 backdrop-blur-md"
          >
            {PLANS.map((plan) => {
              const active = plan.id === selectedPlanId;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`min-h-[42px] cursor-pointer rounded-xl px-2 py-2 text-[12px] font-semibold transition-all duration-200 ${
                    active
                      ? plan.highlight
                        ? 'bg-[#0C0E14] text-white shadow-sm'
                        : 'bg-[#0A0C10] text-white shadow-sm'
                      : 'text-[#525966]'
                  }`}
                >
                  <span className="block truncate">{plan.name.replace(' IA', '')}</span>
                  <span className={`block text-[10.5px] font-normal tabular-nums ${active ? 'text-white/75' : 'text-[#525966]/80'}`}>
                    {plan.price} €
                  </span>
                </button>
              );
            })}
          </div>
          {(() => {
            const idx = Math.max(0, PLANS.findIndex((pl) => pl.id === selectedPlanId));
            const currentPlan = PLANS[idx]!;
            const isStar = Boolean(currentPlan.highlight);
            return (
              <div className={`mt-4 overflow-hidden rounded-[26px] border ${isStar ? 'border-white/[0.12] bg-[#0E1118] text-white' : 'border-[#0A0C10]/[0.08] bg-white/85 text-[#0A0C10]'} shadow-[0_18px_40px_-24px_rgba(12,18,36,0.28)]`}>
                <div className={`flex items-center justify-between border-b px-4 py-3.5 ${isStar ? 'border-white/[0.1]' : 'border-[#0A0C10]/[0.06]'}`}>
                  <span className="text-[14.5px] font-semibold">{currentPlan.name}</span>
                  <span className={`text-[12.5px] font-medium tabular-nums ${isStar ? 'text-white/70' : 'text-[#525966]'}`}>
                    {currentPlan.price} € HT/mois
                  </span>
                </div>
                <ul className={`divide-y ${isStar ? 'divide-white/[0.08]' : 'divide-[#0A0C10]/[0.05]'}`}>
                  {FEATURE_MATRIX.map((row) => {
                    const value = row.values[idx] ?? false;
                    return (
                      <li key={row.label} className="flex items-center justify-between gap-3 px-4 py-3">
                        <span className={`text-[13px] ${isStar ? 'text-white/85' : 'text-[#2D323B]'}`}>{row.label}</span>
                        <span className="shrink-0">{isStar ? <PremiumCell v={value} /> : <Cell v={value} />}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })()}
          <p className="mt-4 text-center text-[11.5px] text-[#585F6B]">
            Tarifs mensuels HT, TVA en sus. Sans engagement.
          </p>
        </Reveal>

        {/* Tableau comparatif complet (tablette et ordinateur) */}
        <Reveal variant="up" className="mt-20 hidden md:block">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#585F6B]">Comparatif</p>
            <h3 className="mt-3 text-balance text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0C0D10]">
              Tout ce qui change d’une offre à l’autre.
            </h3>
          </div>
          <div className="glass-panel relative mt-10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-separate border-spacing-0">
                <caption className="sr-only">Comparatif des offres Essential, Business et Premium IA</caption>
                <thead>
                  <tr>
                    <th scope="col" className="sticky left-0 z-10 bg-white/80 px-6 py-5 text-left text-[12px] font-medium text-[#585F6B] backdrop-blur-md">Fonctionnalité</th>
                    {PLANS.map((p) => {
                      const star = Boolean(p.highlight);
                      return (
                        <th
                          key={p.id}
                          scope="col"
                          className={`px-5 py-5 text-center ${star ? 'bg-[#0C0E14] text-white' : 'bg-white/80 text-[#0C0D10] backdrop-blur-md'}`}
                        >
                          <span className="block text-[14.5px] font-semibold tracking-tight">{p.name}</span>
                          <span className={`mt-0.5 block text-[11.5px] font-normal tabular-nums ${star ? 'text-white/65' : 'text-[#585F6B]'}`}>{p.price} € HT/mois</span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {FEATURE_MATRIX.map((row) => (
                    <tr key={row.label} className="group">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 border-t border-[#0C0D10]/[0.05] bg-white/75 px-6 py-3.5 text-left text-[13.5px] font-normal text-[#2D323B] backdrop-blur-md transition-colors group-hover:bg-white/95"
                      >
                        {row.label}
                      </th>
                      {row.values.map((v, j) => {
                        const star = Boolean(PLANS[j]?.highlight);
                        return (
                          <td
                            key={j}
                            className={`border-t px-5 py-3.5 text-center transition-colors ${
                              star
                                ? 'border-white/[0.07] bg-[#10131B] group-hover:bg-[#171B26]'
                                : 'border-[#0C0D10]/[0.05] bg-white/65 group-hover:bg-white/90'
                            }`}
                          >
                            {star ? <PremiumCell v={v} /> : <Cell v={v} />}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-[12px] text-[#585F6B]">
            <Minus className="h-3 w-3" aria-hidden />
            Un tiret indique une fonctionnalité non incluse. Tarifs mensuels HT, TVA en sus.
          </p>
        </Reveal>

        <ProfitabilitySimulator />

        {/* FAQ épurée */}
        <div id="faq" className="mt-16 scroll-mt-24 sm:mt-20 sm:scroll-mt-32">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal variant="blur">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#585F6B]">Questions fréquentes</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-balance text-[clamp(1.95rem,4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0C0D10]">
                Vos questions. Nos réponses.
              </h2>
            </Reveal>
          </div>
          <div className="mx-auto mt-12 max-w-3xl divide-y divide-[#0C0D10]/[0.07]">
            {FAQ_ITEMS.map((f, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={f.q} delay={i * 45}>
                  <div>
                    <h3>
                      <button
                        type="button"
                        className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#274EC8]"
                        onClick={() => setOpenFaq(open ? null : i)}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-trigger-${i}`}
                      >
                        <span className="text-[16px] font-medium leading-snug tracking-[-0.015em] text-[#0A0C10]">{f.q}</span>
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'bg-[#0A0C10] text-white' : 'text-[#525966] hover:bg-[#0A0C10]/[0.06]'}`}>
                          <Plus className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'rotate-45' : ''}`} strokeWidth={2} aria-hidden />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                      className={`rc-acc ${open ? 'is-open' : ''}`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-6 text-[14.5px] leading-[1.7] text-[#585F6B]">{f.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Contact en verre sombre */}
        <div id="contact" className="mt-16 scroll-mt-24 sm:mt-20 sm:scroll-mt-32">
          <Reveal variant="scale">
            <div className="plan-premium relative mx-auto max-w-4xl overflow-hidden rounded-[36px] px-6 py-16 text-center sm:px-14 sm:py-20">
              <div className="pointer-events-none absolute inset-0" aria-hidden>
                <div className="rc-aurora absolute left-1/2 top-[-160px] h-72 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(96,136,255,.35),transparent)] blur-3xl" />
              </div>
              <div className="relative z-10">
                <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
                  Une question avant de vous lancer ?
                </h2>
                <p className="mx-auto mt-4 max-w-md text-[15.5px] leading-relaxed text-white/70">
                  Notre équipe répond aux commerçants du lundi au vendredi. Écrivez-nous, nous revenons vers vous rapidement.
                </p>
                <form
                  className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    if (pending) return;
                    const form = event.currentTarget;
                    const email = new FormData(form).get('email');
                    setFeedback('');
                    setPending(true);
                    try {
                      const response = await fetch('/api/support', {
                        method: 'POST', headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, subject: 'Demande de contact', message: 'Je souhaite être contacté au sujet de ReClient AI.' }),
                      });
                      if (!response.ok) throw new Error();
                      setFeedback('Votre demande a été enregistrée.');
                      form.reset();
                    } catch {
                      setFeedback('La demande a échoué. Réessayez.');
                    } finally {
                      setPending(false);
                    }
                  }}
                >
                  <input
                    name="email" type="email"
                    required
                    aria-label="Votre e-mail professionnel"
                    placeholder="Votre e-mail professionnel"
                    className="h-[52px] flex-1 rounded-full border border-white/[0.18] bg-white/[0.08] px-6 text-[14.5px] text-white placeholder-white/50 backdrop-blur-md outline-none transition-all focus:border-white/55 focus:bg-white/[0.12] focus:ring-4 focus:ring-white/10"
                  />
                  <button
                    type="submit" disabled={pending}
                    className="plan-cta-premium rc-sheen relative h-[52px] cursor-pointer whitespace-nowrap rounded-full px-8 text-[14.5px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] disabled:opacity-60"
                  >
                    {pending ? 'Envoi…' : 'Être contacté'}
                  </button>
                </form>
                {feedback && <p role="status" className="mx-auto mt-4 text-[14px] text-white">{feedback}</p>}
                <p className="mt-6 text-[12.5px] text-white/55">
                  <a href="mailto:contact@reclientai.fr" className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">contact@reclientai.fr</a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
