import { ArrowRight, Play } from 'lucide-react';
import { Reveal } from '@/bolt/components/ui';
import { useRouter } from '@/bolt/lib/router';
import { useTiltGlare } from '@/bolt/lib/hooks';

export default function ClosingCta() {
  const { navigate } = useRouter();
  const tiltRef = useTiltGlare<HTMLDivElement>(1.8);

  return (
    <section className="rc-lazy-section relative overflow-hidden bg-[#F3F5F9] px-4 pb-16 pt-6 sm:px-6 sm:pb-24 sm:pt-8">
      <Reveal variant="scale">
        <div
          ref={tiltRef}
          className="plan-premium lg-tilt relative isolate mx-auto max-w-5xl overflow-hidden rounded-[30px] px-5 py-12 text-center sm:rounded-[36px] sm:px-14 sm:py-20"
        >
          <span className="plan-sweep" aria-hidden />
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
            <div className="rc-aurora absolute left-1/2 top-[-200px] h-80 w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(96,136,255,.45),transparent)] blur-3xl" />
          </div>
          <div className="relative z-10">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#9EB8FF]">
              ReClient AI · Sans engagement
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-balance text-[clamp(2.2rem,5.2vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white">
              La prochaine visite commence ici.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-white/[0.72]">
              Donnez à vos clients une raison de revenir. Les SMS sont activés après confirmation du paiement.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate({ name: 'signup' })}
                className="plan-cta-premium rc-sheen group relative inline-flex h-[52px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 text-[15px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] sm:w-auto"
              >
                Commencer
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => navigate({ name: 'dashboard' })}
                className="inline-flex h-[52px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-8 text-[15px] font-medium text-white backdrop-blur-xl transition-all duration-200 hover:border-white/50 hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] sm:w-auto"
              >
                <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden />
                Voir la démo
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
