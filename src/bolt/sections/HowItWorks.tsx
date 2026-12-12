import { useEffect, useRef, useState } from 'react';
import { ScanLine, BadgeCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { Reveal } from '@/bolt/components/ui';
import { useRouter } from '@/bolt/lib/router';

/* --- Illustration animée étape 1 : le scan --- */
function ScanArt({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden>
      <rect x="30" y="30" width="60" height="60" rx="10" stroke="currentColor" strokeWidth="3" className="text-ink-200" />
      <rect x="30" y="30" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="3.5" className="text-ink-900" />
      <rect x="74" y="30" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="3.5" className="text-ink-900" />
      <rect x="30" y="74" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="3.5" className="text-ink-900" />
      <rect x="74" y="74" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="3.5" className="text-[#3558C8]" />
      <rect x="56" y="56" width="8" height="8" rx="2" className="text-ink-300" fill="currentColor" />
      <g className={active ? 'scanline-anim' : ''} style={{ opacity: active ? 1 : 0.25 }}>
        <line x1="22" y1="60" x2="98" y2="60" stroke="#3558C8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="60" cy="60" r="34" fill="rgba(53,88,200,.10)" />
      </g>
    </svg>
  );
}

/* --- Illustration animée étape 2 : la validation --- */
function ValidateArt({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden>
      <rect x="20" y="34" width="80" height="52" rx="12" stroke="currentColor" strokeWidth="3" className="text-ink-200" />
      <circle cx="42" cy="56" r="8" stroke="currentColor" strokeWidth="3" className="text-ink-400" />
      <line x1="58" y1="52" x2="88" y2="52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-ink-300" />
      <line x1="58" y1="64" x2="80" y2="64" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-ink-200" />
      <g className={active ? 'pop-anim' : ''} style={{ transformOrigin: '86px 40px' }}>
        <circle cx="86" cy="40" r="14" className="text-[#111113]" fill="currentColor" />
        <path d="M80 40l4 4 8-8" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className={active ? 'float-points' : ''} style={{ opacity: active ? 1 : 0 }}>
        <rect x="60" y="18" width="34" height="16" rx="8" className="text-emerald-500" fill="currentColor" />
        <text x="77" y="29.5" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">+1 tampon</text>
      </g>
    </svg>
  );
}

/* --- Illustration animée étape 3 : la relation --- */
function RelationshipArt({ active }: { active: boolean }) {
  const pulses = [0, 1, 2];
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="2" className="text-ink-100" />
      <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" className="text-ink-200" />
      {pulses.map((i) => (
        <circle
          key={i}
          cx="60"
          cy="60"
          r="30"
          stroke="#3558C8"
          strokeWidth="2"
          className={active ? 'pulse-ring' : ''}
          style={{ animationDelay: `${i * 1.2}s`, opacity: active ? undefined : 0.15 }}
        />
      ))}
      <circle cx="60" cy="60" r="13" className="text-[#111113]" fill="currentColor" />
      <path d="M55 60l3.5 3.5L66 56" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="14" r="9" className="text-ink-950" fill="currentColor" />
      <path d="M56.5 14l2.5 2.5 4.5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="102" cy="82" r="7" className="text-ink-300" fill="currentColor" />
      <circle cx="20" cy="82" r="7" className="text-ink-300" fill="currentColor" />
    </svg>
  );
}

const STEPS = [
  {
    icon: ScanLine,
    n: '01',
    title: 'Le client scanne le QR code',
    text: 'Une seconde suffit : le client rejoint le programme de fidélité depuis son téléphone, sans installation.',
    Art: ScanArt,
  },
  {
    icon: BadgeCheck,
    n: '02',
    title: 'Vous validez la visite',
    text: 'Depuis votre espace, validez chaque visite en un geste. Un tampon par visite : à 10 tampons, la coupe est offerte.',
    Art: ValidateArt,
  },
  {
    icon: HeartHandshake,
    n: '03',
    title: 'ReClient AI entretient la relation',
    text: 'Relances des clients inactifs, demandes d’avis, parrainage : le logiciel vous aide à rester présent entre deux visites.',
    Art: RelationshipArt,
  },
];

export default function HowItWorks() {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(-1); // -1 = pas encore visible

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          timers = [0, 1400, 2800].map((d, i) => setTimeout(() => setStep(i), d));
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section id="fonctionnement" className="rc-lazy-section relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#F3F5F9] via-white to-[#F3F5F9] py-14 sm:scroll-mt-32 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="left" className="max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#585F6B]">Fonctionnement</p>
          <h2 className="mt-4 text-balance text-[clamp(2.15rem,4.8vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.042em] text-[#0C0D10]">
            Simple dès le premier jour.
          </h2>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[#585F6B]">
            ReClient AI s’intègre à votre quotidien sans le compliquer.
          </p>
        </Reveal>

        <div ref={sectionRef} className="mt-16 grid gap-6 lg:grid-cols-3">
          {STEPS.map((s, i) => {
            const active = step >= i;
            return (
              <Reveal key={s.n} delay={i * 110} variant="up" className="h-full">
                <div className="rc-card rc-sheen relative flex h-full flex-col rounded-[30px] p-8">
                  <div className="flex items-center justify-between">
                    <span className={`text-[12px] font-medium tabular-nums transition-colors duration-500 ${active ? 'text-[#0C0D10]' : 'text-[#585F6B]/70'}`}>
                      {s.n}
                    </span>
                    <s.icon className={`h-4 w-4 transition-colors duration-500 ${active ? 'text-[#274EC8]' : 'text-[#585F6B]/45'}`} aria-hidden />
                  </div>
                  <h3 className={`mt-5 text-[19px] font-semibold tracking-[-0.02em] transition-colors duration-500 ${active ? 'text-[#0C0D10]' : 'text-[#585F6B]'}`}>
                    {s.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-[#585F6B]">{s.text}</p>
                  <div className={`mt-7 h-28 w-28 transition-all duration-700 ${active ? 'scale-100 opacity-100' : 'scale-90 opacity-40'}`}>
                    <s.Art active={active} />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="up" className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => navigate({ name: 'signup' })}
            className="btn-carbon group inline-flex h-12 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-7 text-[14px] font-medium text-white transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274EC8] active:scale-[0.98]"
          >
            Commencer
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </button>
          <p className="text-[12px] text-[#525966]">Illustrations de démonstration · données fictives</p>
        </Reveal>
      </div>

      <style>{`
        .scanline-anim { animation: scan-y 2.2s ease-in-out infinite; }
        @keyframes scan-y { 0%,100% { transform: translateY(-24px); } 50% { transform: translateY(24px); } }
        .pop-anim { animation: pop-in .6s cubic-bezier(.34,1.56,.64,1) both; }
        @keyframes pop-in { from { transform: scale(0); } to { transform: scale(1); } }
        .float-points { animation: pts-rise 2.4s ease-in-out infinite; }
        @keyframes pts-rise { 0% { transform: translateY(0); opacity: 1; } 70% { opacity: 1; } 100% { transform: translateY(-14px); opacity: 0; } }
        .pulse-ring { animation: ring-out 3.6s ease-out infinite; transform-origin: 60px 60px; }
        @keyframes ring-out { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.55); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .scanline-anim, .float-points, .pulse-ring { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
