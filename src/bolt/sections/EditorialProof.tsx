import { Check, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { Reveal } from '@/bolt/components/ui';

const KEY_FACTS = [
  { value: '0', label: 'application à télécharger pour vos clients' },
  { value: '10 sec', label: 'pour valider une visite au comptoir' },
  { value: '1', label: 'seul écran pour suivre tout votre salon' },
  { value: '100 %', label: 'sous votre contrôle avant chaque envoi' },
];

export default function EditorialProof() {
  return (
    <section className="rc-lazy-section relative overflow-hidden bg-[#F3F5F9] py-14 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="blur" className="max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#525966]">
            Conçu pour le vrai quotidien
          </p>
          <h2 className="mt-3 text-balance text-[clamp(1.95rem,4.8vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.042em] text-[#0A0C10] sm:mt-4">
            Aussi soigné que votre savoir-faire.
          </h2>
        </Reveal>

        {/* Vitrines optiques en verre pur (aucune photo) */}
        <div className="mt-9 grid gap-8 sm:mt-12 md:grid-cols-2 md:gap-10">
          {/* 01 · Côté client — Silhouette de pass optique */}
          <Reveal variant="up" className="flex flex-col">
            <div className="rc-pure-glass-tile flex aspect-[4/3] w-full items-center justify-center p-5 sm:p-8">
              {/* Onde lumineuse sous le verre */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(132,178,255,0.42),transparent)] blur-2xl"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-white/80"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute h-[180px] w-[180px] rounded-full border border-white/90"
              />

              {/* Carte mobile en verre dépoli flottante */}
              <div className="lg lg-frosted lg-float-slow relative w-full max-w-[260px] rounded-[28px] p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0C10] text-white">
                    <Smartphone className="h-4 w-4" strokeWidth={1.8} aria-hidden />
                  </span>
                  <span className="text-[11px] font-medium text-[#525966] tabular-nums">
                    Pass web
                  </span>
                </div>
                <p className="mt-5 text-[15px] font-semibold tracking-[-0.02em] text-[#0A0C10]">
                  Atelier Léon
                </p>
                <p className="mt-0.5 text-[12px] text-[#525966] tabular-nums">
                  8 / 10 visites validées
                </p>
                <div className="mt-4 flex gap-1.5" aria-hidden>
                  {Array.from({ length: 10 }, (_, idx) => (
                    <span
                      key={idx}
                      className={`h-2 flex-1 rounded-full ${
                        idx < 8 ? 'bg-[#2451E0]' : 'bg-[#0A0C10]/[0.1]'
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#0A0C10]/[0.06] pt-3 text-[11px] font-medium text-[#525966]">
                  <span>Coupe offerte bientôt</span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#15803D] text-white">
                    <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[12px] font-medium text-[#2451E0]">01 · Côté client</p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-[#0A0C10]">
                Rien à installer. Juste scanner.
              </h3>
              <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#525966]">
                Votre client ouvre sa carte depuis le navigateur de son téléphone en deux secondes.
                Fini les cartes carton perdues ou oubliées dans une veste.
              </p>
            </div>
          </Reveal>

          {/* 02 · Côté salon — Verre superposé de validation humaine */}
          <Reveal variant="up" delay={140} className="flex flex-col">
            <div className="rc-pure-glass-tile flex aspect-[4/3] w-full items-center justify-center p-5 sm:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-14 -left-10 h-60 w-60 rounded-full bg-[radial-gradient(closest-side,rgba(148,190,255,0.44),transparent)] blur-2xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute right-10 top-10 h-28 w-28 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),transparent)] blur-xl"
              />

              {/* Double feuillet de verre illustrant le contrôle avant envoi */}
              <div className="relative flex w-full max-w-[290px] flex-col gap-3">
                <div className="lg lg-clear rounded-[22px] px-4 py-3.5 opacity-80">
                  <div className="flex items-center justify-between text-[11.5px] font-medium text-[#525966]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#2451E0]" aria-hidden />
                      Réponse suggérée · Avis 5★
                    </span>
                    <span>En attente</span>
                  </div>
                </div>

                <div className="lg lg-frosted lg-float-slow-alt rounded-[26px] p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0A0C10] text-white shadow-[0_8px_20px_-8px_rgba(10,12,16,0.5)]">
                      <ShieldCheck className="h-5 w-5" strokeWidth={1.9} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold tracking-[-0.015em] text-[#0A0C10]">
                        Validation requise
                      </p>
                      <p className="text-[12px] text-[#525966]">
                        Aucun message ne part sans vous
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#0A0C10]/[0.06] pt-3.5">
                    <span className="text-[11.5px] font-medium text-[#525966]">
                      Relance douce · 45 j
                    </span>
                    <span className="rounded-full bg-[#0A0C10] px-3 py-1 text-[11px] font-medium text-white">
                      Approuver
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[12px] font-medium text-[#2451E0]">02 · Côté salon</p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-[#0A0C10]">
                Zéro bruit. Zéro envoi forcé.
              </h3>
              <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#525966]">
                Vous restez seul maître de votre image : chaque réponse IA aux avis Google et chaque
                relance client reste soumise à votre validation.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Repères concrets non encadrés */}
        <div
          data-reveal
          className="reveal-stagger mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-[#0C0D10]/[0.07] py-10 sm:mt-20 sm:gap-x-8 sm:gap-y-10 sm:py-12 lg:grid-cols-4"
        >
          {KEY_FACTS.map((item) => (
            <div key={item.value + item.label}>
              <p className="text-[clamp(2.2rem,4vw,3.1rem)] font-semibold leading-none tracking-[-0.045em] text-[#0C0D10] tabular-nums">
                {item.value}
              </p>
              <p className="mt-3 max-w-[180px] text-[13.5px] leading-snug text-[#585F6B]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
