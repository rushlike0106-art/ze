'use client';
import { useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { Reveal } from '@/bolt/components/ui';
import { useTiltGlare } from '@/bolt/lib/hooks';
import { useRouter } from '@/bolt/lib/router';

const TOTAL_STAMPS = 10;

export default function CounterExperience() {
  const [stamps, setStamps] = useState(7);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const tiltRef = useTiltGlare<HTMLDivElement>(3.2);
  const { navigate } = useRouter();

  const complete = stamps >= TOTAL_STAMPS;
  const remaining = Math.max(0, TOTAL_STAMPS - stamps);

  const handleStamp = () => {
    if (complete) return;
    const next = stamps + 1;
    setStamps(next);
    if (next === TOTAL_STAMPS) {
      setJustUnlocked(true);
    }
  };

  const handleReset = () => {
    setStamps(7);
    setJustUnlocked(false);
  };

  const progress = Math.round((stamps / TOTAL_STAMPS) * 100);

  return (
    <section
      id="experience"
      className="rc-cinema rc-lazy-section relative scroll-mt-24 overflow-hidden py-14 text-white sm:scroll-mt-32 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* En-tête éditorial épuré */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="blur">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#9EB8FF]">
              Essayez le geste
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-3 text-balance text-[clamp(1.95rem,5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.042em] text-white sm:mt-4">
              Un seul geste à la caisse.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/[0.66] sm:mt-5 sm:text-[16px]">
              Touchez la carte ou le bouton ci-dessous pour vivre une visite validée :
              tampon ajouté, récompense débloquée, relation entretenue.
            </p>
          </Reveal>
        </div>

        {/* Scène asymétrique : sculpture QR en verre optique pur + Pass interactif */}
        <div className="mt-9 grid items-stretch gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          {/* Plinthe QR optique en verre fumé (aucune photo) */}
          <Reveal variant="left" className="h-full">
            <div className="rc-glass-monolith relative flex h-full min-h-[290px] flex-col justify-between p-5 sm:min-h-[340px] sm:p-9">
              {/* Halo lumineux interne + anneaux concentriques optiques */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[44%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(104,156,255,0.28),rgba(104,156,255,0.06)_56%,transparent)] blur-2xl sm:h-[360px] sm:w-[360px]"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[44%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.12] sm:h-[340px] sm:w-[340px]"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[44%] h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.18] sm:h-[256px] sm:w-[256px]"
              />

              {/* Ligne supérieure discrète */}
              <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-medium text-white/[0.58] sm:text-[11.5px]">
                <span>Support comptoir</span>
                <span>QR code uniquement</span>
              </div>

              {/* Plaque centrale en verre gravé au laser */}
              <div className="relative z-10 my-6 flex items-center justify-center sm:my-8">
                <div className="lg-float-slow relative flex h-[146px] w-[146px] items-center justify-center rounded-[28px] border border-white/[0.34] bg-[linear-gradient(155deg,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.06)_52%,rgba(140,182,255,0.16)_100%)] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.72),inset_0_-1px_1px_rgba(128,168,255,0.34),0_28px_64px_-20px_rgba(0,0,0,0.68),0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:h-[196px] sm:w-[196px] sm:rounded-[34px]">
                  <div className="flex h-[108px] w-[108px] items-center justify-center rounded-[18px] border border-white/[0.4] bg-white/[0.94] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_10px_28px_-10px_rgba(0,0,0,0.45)] sm:h-[144px] sm:w-[144px] sm:rounded-[22px] sm:p-3.5">
                    <svg
                      viewBox="0 0 64 64"
                      className="h-full w-full text-[#0B0E16]"
                      aria-hidden
                    >
                      <rect x="4" y="4" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="10" y="10" width="8" height="8" rx="1.5" fill="currentColor" />
                      <rect x="40" y="4" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="46" y="10" width="8" height="8" rx="1.5" fill="currentColor" />
                      <rect x="4" y="40" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="10" y="46" width="8" height="8" rx="1.5" fill="currentColor" />
                      <rect x="30" y="8" width="5" height="5" rx="1" fill="currentColor" />
                      <rect x="30" y="18" width="5" height="5" rx="1" fill="currentColor" />
                      <rect x="8" y="30" width="5" height="5" rx="1" fill="currentColor" />
                      <rect x="18" y="30" width="5" height="5" rx="1" fill="currentColor" />
                      <rect x="29" y="29" width="6" height="6" rx="1.5" fill="#2451E0" />
                      <rect x="40" y="30" width="5" height="5" rx="1" fill="currentColor" />
                      <rect x="52" y="30" width="8" height="5" rx="1" fill="currentColor" />
                      <rect x="30" y="40" width="5" height="5" rx="1" fill="currentColor" />
                      <rect x="40" y="40" width="8" height="5" rx="1" fill="currentColor" />
                      <rect x="54" y="40" width="6" height="10" rx="1" fill="currentColor" />
                      <rect x="30" y="51" width="10" height="9" rx="1.5" fill="currentColor" />
                      <rect x="46" y="54" width="14" height="6" rx="1" fill="currentColor" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Légende éditoriale inférieure */}
              <div className="relative z-10">
                <p className="text-[11.5px] font-medium text-white/[0.66] sm:text-[12px]">
                  Comptoir · Sans application à installer
                </p>
                <p className="mt-1.5 max-w-md text-[17.5px] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[21px]">
                  Le client scanne en deux secondes. Vous validez pendant l’encaissement.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Pass fidélité interactif — Signature Le Tampon de Retour (tactile au doigt) */}
          <Reveal variant="right" delay={120} className="h-full">
            <div
              ref={tiltRef}
              className={`plan-card lg-tilt relative flex h-full flex-col justify-between rounded-[28px] border p-5 transition-colors duration-500 sm:rounded-[30px] sm:p-8 ${
                complete
                  ? 'rc-pass-reward border-[#93C5FD]/45 shadow-[0_36px_100px_-30px_rgba(96,152,255,0.45)]'
                  : 'plan-premium border-white/[0.14]'
              }`}
            >
              <span className="plan-sweep" aria-hidden />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-medium text-white/[0.58]">Atelier Léon</p>
                    <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.025em] text-white sm:text-[22px]">
                      Camille Moreau
                    </h3>
                  </div>
                  <p className="text-right text-[22px] font-semibold leading-none tracking-[-0.04em] text-white tabular-nums sm:text-[24px]">
                    {stamps}
                    <span className="text-[14px] font-normal text-white/[0.45]"> / {TOTAL_STAMPS}</span>
                  </p>
                </div>

                {/* Barre fine de progression */}
                <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.1] sm:mt-5">
                  <div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-white/70 to-[#93C5FD] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: `scaleX(${progress / 100})` }}
                  />
                </div>

                {/* Grille des 10 Tampons de Retour — tapable directement au doigt */}
                <ol
                  className="mt-6 grid grid-cols-5 gap-2 sm:mt-7 sm:gap-3"
                  aria-label={`${stamps} tampons sur ${TOTAL_STAMPS}`}
                >
                  {Array.from({ length: TOTAL_STAMPS }, (_, i) => {
                    const filled = i < stamps;
                    const isFinal = i === TOTAL_STAMPS - 1;
                    const isNext = i === stamps && !complete;
                    return (
                      <li key={i} className="list-none">
                        <button
                          type="button"
                          onClick={() => {
                            if (!filled && !complete) handleStamp();
                          }}
                          disabled={filled || complete}
                          aria-label={filled ? `Tampon ${i + 1} validé` : `Ajouter le tampon ${stamps + 1}`}
                          className={`rc-stamp-slot w-full min-h-[44px] transition-transform duration-150 ${
                            !filled && !complete ? 'cursor-pointer active:scale-[0.9] hover:border-white/50 hover:bg-white/[0.08]' : ''
                          } ${isNext ? 'border-white/45 bg-white/[0.07] text-white/80' : ''} ${
                            filled ? 'is-filled' : ''
                          } ${filled && isFinal ? 'is-reward' : ''}`}
                        >
                          {filled ? (
                            <Check className="h-4 w-4" strokeWidth={2.7} aria-hidden />
                          ) : (
                            <span className="text-[12px] font-medium tabular-nums">{i + 1}</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>

                {/* Retour dynamique clair */}
                <div className="mt-6 border-t border-white/[0.1] pt-4 sm:mt-7 sm:pt-5" aria-live="polite">
                  {complete ? (
                    <div>
                      <p className="text-[15px] font-semibold text-[#BFDBFE]">
                        Coupe offerte débloquée
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-white/[0.72]">
                        Récompense liée uniquement aux 10 visites validées. Relance douce prête si aucun retour sous 45 jours.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[14.5px] font-medium text-white">
                        Plus que {remaining} visite{remaining > 1 ? 's' : ''} avant la coupe offerte
                      </p>
                      <p className="mt-1 text-[12.5px] text-white/[0.58]">
                        {justUnlocked
                          ? 'Récompense validée.'
                          : 'Seuil et récompense entièrement personnalisables pour votre salon.'}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions interactives */}
              <div className="relative z-10 mt-8 flex flex-col gap-2.5 sm:flex-row">
                {complete ? (
                  <>
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'signup', plan: 'premium' })}
                      className="plan-cta-premium rc-sheen group inline-flex h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[13.5px] font-semibold"
                    >
                      Créer ma carte
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.06] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-white/[0.12]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                      Rejouer
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleStamp}
                    className="plan-cta-premium rc-sheen group inline-flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[13.5px] font-semibold active:scale-[0.98]"
                  >
                    Valider une visite (+1 tampon)
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-8 text-center text-[11.5px] text-white/[0.45]">
          Simulation interactive avec des données fictives. Aucune visite réelle enregistrée.
        </p>
      </div>
    </section>
  );
}
