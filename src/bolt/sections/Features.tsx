import { useRef } from 'react';
import {
  QrCode, RefreshCcw, Star, Gift, BarChart3, Globe, ArrowRight, Sparkles, Check,
  TrendingUp,
} from 'lucide-react';
import { Reveal, Stars } from '@/bolt/components/ui';
import { useRouter } from '@/bolt/lib/router';

/* ================= Carte générique ================= */

function FeatureShell({
  id,
  tag,
  title,
  description,
  visual,
  reverse = false,
}: {
  id?: string;
  tag: string;
  title: string;
  description: string;
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div id={id} className="grid items-center gap-8 py-12 sm:gap-12 sm:py-24 lg:grid-cols-2 lg:gap-24">
      <Reveal variant={reverse ? 'right' : 'left'} className={reverse ? 'lg:order-2' : ''}>
        <p className="text-[12px] font-medium tracking-[0.04em] text-[#274EC8]">{tag}</p>
        <h3 className="mt-3.5 max-w-md text-balance text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0C0D10]">{title}</h3>
        <p className="mt-5 max-w-md text-[16px] leading-[1.65] text-[#585F6B]">{description}</p>
      </Reveal>
      <Reveal variant={reverse ? 'left' : 'right'} delay={120} className={reverse ? 'lg:order-1' : ''}>
        <div data-parallax={reverse ? '-0.06' : '0.06'}>
          {visual}
        </div>
      </Reveal>
    </div>
  );
}

/* ================= Primitives ================= */

function QrMark({ className = '' }: { className?: string }) {
  const size = 15;
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const finder = (x < 5 && y < 5) || (x >= size - 5 && y < 5) || (x < 5 && y >= size - 5);
      if (finder) continue;
      if ((x * 5 + y * 7 + x * y) % 4 < 2) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }
  }
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} fill="currentColor" role="img" aria-label="QR code de démonstration, non scannable">
      {[[0, 0], [size - 5, 0], [0, size - 5]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0h5v5H0z" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="1.5" y="1.5" width="2" height="2" />
        </g>
      ))}
      {cells}
    </svg>
  );
}

function Initials({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${className}`}>
      {label}
    </span>
  );
}

function Chip({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`rounded-md px-2 py-1 text-[10px] font-medium ${dark ? 'bg-[#111113] text-white' : 'border border-[#111113]/[0.1] text-[#111113]'}`}>
      {children}
    </span>
  );
}

/* ================= Visuels ================= */

/* Fidélité : la carte client dans son téléphone et le scan en caisse */
function QrVisual() {
  const stamps = 8;
  return (
    <div className="rc-card rc-sheen rc-card-static rounded-[28px] p-5 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-semibold text-[#111113]">Carte de fidélité</p>
          <p className="mt-1 text-[11px] text-[#626873]">Dans le navigateur du client, sans application.</p>
        </div>
        <span className="rounded-full bg-[#3558C8]/[0.08] px-2.5 py-1 text-[10px] font-semibold text-[#3558C8] tabular-nums">{stamps}/10</span>
      </div>

      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        {/* Maquette de smartphone */}
        <div className="relative w-[188px] max-w-full shrink-0 rounded-[34px] border border-[#111113]/[0.14] bg-[#111113] p-[6px] shadow-[0_16px_40px_-20px_rgba(17,17,19,0.35)]">
          <div className="relative overflow-hidden rounded-[28px] bg-[#FAFAF9]">
            <div className="flex items-center justify-between px-4 pt-2.5 text-[7.5px] font-medium text-[#626873]">
              <span>9:41</span>
              <span className="h-[9px] w-[38px] rounded-full bg-[#111113]" />
              <span>100 %</span>
            </div>
            <div className="px-3.5 pb-4 pt-3">
              <p className="text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#626873]">Ma carte</p>
              <p className="mt-1 text-[13px] font-semibold tracking-tight text-[#111113]">Atelier Léon</p>
              <div className="mt-2.5 rounded-xl bg-[#111113] p-3 text-white">
                <p className="text-[7.5px] text-white/50">Camille Moreau</p>
                <p className="mt-1 text-[20px] font-semibold leading-none tabular-nums">
                  8<span className="text-[9px] font-normal text-white/50">/10 tampons</span>
                </p>
                <div className="mt-2 grid grid-cols-10 gap-[3px]">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span key={i} className={`aspect-square rounded-full ${i < stamps ? 'bg-white' : 'bg-white/15'}`} />
                  ))}
                </div>
                <p className="mt-2 text-[7px] leading-relaxed text-white/45">Plus que 2 tampons avant la coupe offerte.</p>
              </div>
              <div className="mt-2 rounded-lg bg-white px-2.5 py-2">
                <p className="text-[7px] text-[#626873]">Prochaine récompense</p>
                <p className="text-[8.5px] font-medium text-[#111113]">Coupe offerte</p>
              </div>
              <p className="mt-2 text-center text-[6.5px] leading-relaxed text-[#626873]">
                Seuils et récompenses personnalisables.
              </p>
            </div>
          </div>
        </div>

        {/* Caisse */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 rounded-2xl bg-[#FAFAF9] p-3.5">
            <div className="rounded-lg border border-[#111113]/[0.08] bg-white p-1.5">
              <QrMark className="h-14 w-14 text-[#111113]" />
            </div>
            <div className="min-w-0">
              <p className="text-[11.5px] font-medium text-[#111113]">QR code en caisse</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[#626873]">
                Le client scanne, s’inscrit, consulte ses tampons. Inscription au comptoir possible sans smartphone.
              </p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 divide-x divide-[#111113]/[0.07] text-center">
            {['Scanner', 'S’inscrire', 'Tamponner'].map((step, i) => (
              <div key={step} className="px-2">
                <p className="text-[9px] font-semibold text-[#3558C8] tabular-nums">0{i + 1}</p>
                <p className="mt-0.5 text-[10px] text-[#111113]">{step}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[9.5px] leading-relaxed text-[#626873]/80">
            Chaque commerce choisit son seuil de tampons et ses récompenses.
          </p>
        </div>
      </div>
      <p className="mt-4 text-[10px] text-[#626873]/80">Démonstration · QR illustratif non scannable</p>
    </div>
  );
}

/* Relances : les clients absents et le message proposé */
function InactiveVisual() {
  const rows = [
    { name: 'Sofia M.', initials: 'SM', days: 42, last: 'Il y a 6 semaines' },
    { name: 'Antoine L.', initials: 'AL', days: 63, last: 'Il y a 9 semaines' },
    { name: 'Julien R.', initials: 'JR', days: 49, last: 'Il y a 7 semaines' },
  ];
  return (
    <div className="rc-card rc-sheen rc-card-static rounded-[28px] p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold text-[#111113]">Clients à relancer</p>
        <span className="text-[10.5px] text-[#626873]">3 cette semaine</span>
      </div>
      <ul className="mt-4 divide-y divide-[#111113]/[0.06]">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center gap-3 py-3">
            <Initials label={r.initials} className="bg-[#111113]/[0.05] text-[#111113]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium text-[#111113]">{r.name}</p>
              <p className="text-[10.5px] text-[#626873]">{r.last}</p>
            </div>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 tabular-nums">{r.days} j</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-2xl border border-[#111113]/[0.07] bg-[#FAFAF9] p-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3558C8]">
            <Sparkles className="h-3 w-3" aria-hidden /> Relance personnalisée
          </span>
          <span className="text-[10px] text-[#626873]">E-mail · canal autorisé</span>
        </div>
        <div className="mt-2.5 rounded-xl rounded-tl-sm bg-white px-3 py-2.5 text-[12px] leading-relaxed text-[#111113] shadow-[0_1px_2px_rgba(17,17,19,0.04)]">
          « Bonjour Sofia, cela fait quelque temps que nous ne vous avons pas vu. Au plaisir de vous retrouver au salon. »
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-[#626873]">
          <span>Préparée par l’IA</span>
          <span aria-hidden>·</span>
          <span>validée par vous</span>
          <span aria-hidden>·</span>
          <span>manuelle ou automatique</span>
        </div>
      </div>
      <p className="mt-3 text-[10px] leading-relaxed text-[#626873]/80">
        Rien n’est envoyé sans votre validation. SMS disponibles après confirmation du paiement.
      </p>
    </div>
  );
}

/* Avis Google : l’avis et la réponse assistée */
function ReviewsVisual() {
  return (
    <div className="rc-card rc-sheen rc-card-static rounded-[28px] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Stars n={5} />
          <span className="text-[10.5px] text-[#626873]">Élodie P. · il y a 2 jours</span>
        </div>
        <span className="rounded-full bg-[#111113]/[0.05] px-2 py-0.5 text-[10px] text-[#626873]">Avis fictif</span>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[#111113]">
        « Coupe impeccable, accueil chaleureux. La carte de fidélité est très pratique. »
      </p>

      <div className="mt-5 rounded-2xl border border-[#3558C8]/[0.14] bg-[#3558C8]/[0.04] p-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3558C8]">
            <Sparkles className="h-3 w-3" aria-hidden /> Réponse proposée par l’IA
          </span>
          <span className="text-[10px] text-[#626873]">Publication manuelle</span>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-[#111113]">
          Merci Élodie pour ce retour ! Au plaisir de vous retrouver très bientôt au salon.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Chip>Modifier</Chip>
          <span className="text-[10px] text-[#626873]">Vous relisez, puis publiez vous-même.</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[10.5px] text-[#626873]">
        <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden />
        4,8 de moyenne · 46 nouveaux avis · démonstration
      </div>
    </div>
  );
}

/* Parrainage : le cercle qui s’agrandit */
function ReferralVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#111113] p-6 shadow-[0_1px_2px_rgba(17,17,19,0.06),0_24px_64px_-24px_rgba(17,17,19,0.4)] sm:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(53,88,200,.4),transparent)] blur-xl" aria-hidden />
      <div className="relative flex items-center justify-between">
        <p className="text-[13px] font-semibold text-white">Parrainage</p>
        <span className="rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[10px] font-medium text-white/70">Démonstration</span>
      </div>
      <div className="relative mt-8 flex items-center justify-center gap-4">
        <div className="flex flex-col items-center gap-2">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#111113]">
            <Gift className="h-5 w-5" aria-hidden />
          </span>
          <p className="text-[10.5px] text-white/55">Camille M.</p>
        </div>
        <div className="relative flex-1">
          <div className="h-px w-full bg-gradient-to-r from-white/25 via-[#3558C8] to-white/25" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-[#111113] px-3 py-1 text-[9.5px] font-medium text-white/70">
            code de partage
          </span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3558C8] text-white">
            <span className="text-[15px] font-semibold">+1</span>
          </span>
          <p className="text-[10.5px] text-white/55">Sa sœur rejoint</p>
        </div>
      </div>
      <div className="relative mt-8 grid grid-cols-3 gap-2.5 text-center">
        {[
          { v: '12', l: 'Parrainages fictifs' },
          { v: '24 €', l: 'Offerts — démo' },
          { v: '9', l: 'Nouveaux clients' },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-3">
            <p className="text-[18px] font-semibold text-white tabular-nums">{s.v}</p>
            <p className="mt-0.5 text-[9.5px] leading-tight text-white/45">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Statistiques : le graphique réellement visible */
function StatsVisual() {
  const bars = [34, 52, 41, 66, 58, 78, 90, 72, 84, 96];
  return (
    <div className="rc-card rc-sheen rc-card-static rounded-[28px] p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold text-[#111113]">Activité du salon</p>
          <p className="text-[11px] text-[#626873]">Février</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-600">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden /> +31 %
        </span>
      </div>
      <div className="mt-6 flex h-40 items-end gap-2 sm:gap-3">
        {bars.map((h, i) => (
          <div key={i} className="group relative flex h-full flex-1 items-end">
            <div
              className={`rc-bar-grow w-full rounded-lg transition-all duration-300 ${i === bars.length - 1 ? 'bg-[#3558C8]' : 'bg-[#111113]/[0.08] group-hover:bg-[#3558C8]/25'}`}
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { v: '612', l: 'Visites' },
          { v: '128', l: 'Clients actifs' },
          { v: '9,2 %', l: 'Réactivation' },
        ].map((s) => (
          <div key={s.l} className="rounded-xl bg-[#FAFAF9] px-3 py-3 text-center">
            <p className="text-[17px] font-semibold text-[#111113] tabular-nums">{s.v}</p>
            <p className="text-[10.5px] text-[#626873]">{s.l}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[10px] text-[#626873]/80">Données de démonstration · chiffres fictifs</p>
    </div>
  );
}

/* Site personnalisé : ordinateur et mobile */
function WebsiteVisual() {
  return (
    <div className="rc-card rc-sheen rc-card-static rounded-[28px] p-6 sm:p-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-[13px] font-semibold text-[#111113]">Votre site vitrine</p>
        <span className="rounded-full border border-[#111113]/[0.08] px-2.5 py-1 text-[10px] text-[#626873]">Démonstration</span>
      </div>

      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-[#111113]/[0.08]">
          <div className="flex items-center gap-1.5 border-b border-[#111113]/[0.06] bg-[#FAFAF9] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111113]/[0.12]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#111113]/[0.12]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#111113]/[0.12]" />
            <span className="ml-2 truncate text-[8.5px] text-[#626873]">atelier-leon.fr</span>
          </div>
          <div className="bg-[#111113] px-5 py-7">
            <p className="text-[15px] font-semibold tracking-tight text-white">Atelier Léon</p>
            <p className="mt-1 text-[9.5px] text-white/50">Barbier · Paris 11ᵉ</p>
            <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-[9px] font-semibold text-[#111113]">Découvrir nos services</span>
          </div>
          <div className="grid grid-cols-3 gap-2 p-3">
            {[
              { t: 'Coupe', p: '25 €' },
              { t: 'Barbe', p: '15 €' },
              { t: 'Coupe + barbe', p: '35 €' },
            ].map((s) => (
              <div key={s.t} className="rounded-lg bg-[#FAFAF9] p-2.5">
                <p className="text-[9px] font-medium text-[#111113]">{s.t}</p>
                <p className="text-[8.5px] text-[#626873]">{s.p}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden w-[88px] shrink-0 overflow-hidden rounded-[14px] border border-[#111113]/[0.1] bg-white shadow-sm sm:block">
          <div className="mx-auto mt-1.5 h-1 w-6 rounded-full bg-[#111113]/[0.12]" />
          <div className="mt-2 bg-[#111113] px-2.5 py-4">
            <p className="text-[8px] font-semibold text-white">Atelier Léon</p>
            <p className="mt-0.5 text-[6.5px] text-white/50">Barbier</p>
            <span className="mt-2 inline-block rounded-full bg-white px-1.5 py-0.5 text-[5.5px] font-semibold text-[#111113]">Services</span>
          </div>
          <div className="space-y-1.5 p-2">
            <div className="rounded bg-[#FAFAF9] px-1.5 py-1 text-[6px] text-[#111113]">Coupe · 25 €</div>
            <div className="rounded bg-[#FAFAF9] px-1.5 py-1 text-[6px] text-[#111113]">Barbe · 15 €</div>
            <div className="rounded bg-[#FAFAF9] px-1.5 py-1 text-[6px] text-[#111113]">Duo · 35 €</div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {['Vitrine élégante', 'Horaires & services', 'Lien fidélité'].map((t) => (
          <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-[#111113]/[0.08] px-2.5 py-1 text-[10px] font-medium text-[#626873]">
            <Check className="h-2.5 w-2.5 text-[#111113]" aria-hidden /> {t}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[10px] text-[#626873]/80">Site et domaine inclus selon les conditions de l’offre Premium IA.</p>
    </div>
  );
}

/* ================= Section ================= */

const SUMMARY = [
  { icon: QrCode, t: 'Fidélisation', d: 'QR code, tampons et récompenses, sans carte physique.' },
  { icon: RefreshCcw, t: 'Clients inactifs', d: 'Détectez les absences et relancez au bon moment.' },
  { icon: Star, t: 'Avis Google', d: 'Collectez des avis authentiques, répondez avec l’IA.' },
  { icon: Gift, t: 'Parrainage', d: 'Vos meilleurs clients deviennent vos ambassadeurs.' },
  { icon: BarChart3, t: 'Statistiques', d: 'Comprenez votre activité en un coup d’œil.' },
  { icon: Globe, t: 'Site internet', d: 'Une vitrine élégante incluse avec Premium IA.' },
];

export default function Features() {
  const { navigate } = useRouter();
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <section id="fonctionnalites" className="rc-lazy-section relative scroll-mt-24 overflow-hidden bg-[#F3F5F9] py-14 sm:scroll-mt-32 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="blur">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#585F6B]">Fonctionnalités</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-balance text-[clamp(2.15rem,4.8vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.042em] text-[#0C0D10]">
              Tout ce qu’il faut pour remplir votre agenda.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-[#585F6B]">
              Six outils, l’essentiel du quotidien.
            </p>
          </Reveal>
        </div>

        {/* Sommaire minimaliste en cascade */}
        <div data-reveal className="reveal-stagger mt-12">
          <div ref={gridRef} className="grid gap-x-10 gap-y-7 border-y border-[#0C0D10]/[0.06] py-10 sm:grid-cols-2 lg:grid-cols-3">
            {SUMMARY.map((f) => (
              <div key={f.t} className="group flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/85 text-[#0A0C10] shadow-[inset_0_1px_0_#fff,0_0_0_0.5px_rgba(10,12,16,0.08)] transition-colors duration-200 group-hover:bg-[#0A0C10] group-hover:text-white">
                  <f.icon className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#0A0C10]">{f.t}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[#525966]">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sections visuelles détaillées — textes concis, priorité aux démonstrations */}
        <div className="mt-10 divide-y divide-[#0A0C10]/[0.06]">
          <FeatureShell
            tag="Fidélisation"
            title="La carte fidélité dans leur poche."
            description="Un QR code en caisse : le client rejoint le programme et consulte ses tampons. Sans application à installer."
            visual={<QrVisual />}
          />
          <FeatureShell
            tag="Réactivation"
            title="Clients inactifs relancés au bon moment."
            description="Repérez les absents, relancez-les par e-mail ou SMS — messages préparés par l’IA, toujours validés par vous."
            visual={<InactiveVisual />}
            reverse
          />
          <FeatureShell
            tag="Réputation"
            title="Des avis Google qui travaillent pour vous."
            description="Collectez des avis authentiques. L’IA prépare vos réponses, vous publiez après relecture."
            visual={<ReviewsVisual />}
          />
          <FeatureShell
            tag="Parrainage"
            title="Vos clients deviennent ambassadeurs."
            description="Récompensez clairement le parrain comme son proche à chaque recommandation validée."
            visual={<ReferralVisual />}
            reverse
          />
          <FeatureShell
            tag="Pilotage"
            title="Statistiques claires, décisions simples."
            description="Suivez vos visites, votre taux de retour et vos campagnes en un coup d’œil."
            visual={<StatsVisual />}
          />
          <FeatureShell
            tag="Premium IA"
            title="Votre site internet, inclus."
            description="Une vitrine professionnelle à votre image, reliée directement à votre programme QR code."
            visual={<WebsiteVisual />}
            reverse
          />
        </div>

        <Reveal variant="up" className="mt-12 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center sm:gap-3">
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
            className="lg lg-clear lg-interactive group inline-flex h-12 min-h-[48px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 text-[14px] font-medium text-[#0C0D10] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274EC8]"
          >
            Explorer l’espace de démonstration
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
