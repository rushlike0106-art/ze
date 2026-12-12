'use client';
import { ArrowLeft, FileText, Info } from 'lucide-react';
import { Logo } from '@/bolt/components/Navbar';
import { Button, Reveal, WordReveal, SectionTag, DemoBadge } from '@/bolt/components/ui';
import { ReportRows } from '@/bolt/components/ReportRows';
import { DEMO_REPORT } from '@/bolt/lib/data';
import { useRouter } from '@/bolt/lib/router';

import { useRevealObserver } from '@/bolt/lib/hooks';

export default function Report() {
  useRevealObserver();
  const { navigate } = useRouter();
  const d = DEMO_REPORT;

  return (
    <div className="min-h-screen bg-ink-50/50">
      <header className="sticky top-0 z-40 glass shadow-glass">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-6">
          <Logo onClick={() => navigate({ name: 'landing' })} />
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden sm:inline-flex"><DemoBadge /></span>
            <Button variant="ghost" onClick={() => navigate({ name: 'landing' })}>
              <ArrowLeft className="h-4 w-4" />
              Retour au site
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 pb-24">
        <div className="max-w-2xl">
          <Reveal variant="scale">
            <SectionTag>
              <FileText className="h-3.5 w-3.5" />
              Rapport de performance
            </SectionTag>
          </Reveal>
          <WordReveal
            as="h1"
            text="Votre bilan, en un coup d’œil."
            className="mt-6 text-balance text-4xl font-semibold tracking-[-0.02em] text-ink-950 sm:text-5xl"
          />
          <Reveal delay={200}>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-500">
              {d.period}. Chiffres entièrement fictifs, présentés pour illustrer le suivi proposé par ReClient AI.
            </p>
          </Reveal>
        </div>

        {/* Bandeau de transparence */}
        <Reveal variant="up" className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p className="text-[13.5px] leading-relaxed text-amber-800">
              Ce rapport est une simulation. Il ne contient ni témoignage, ni résultat commercial réel, ni garantie
              financière. Aucun de ces chiffres ne provient d’un commerce existant.
            </p>
          </div>
        </Reveal>

        {/* Lignes du rapport */}
        <ReportRows rows={d.rows} demo />

        {/* Lecture du bilan */}
        <Reveal variant="up" className="mt-10">
          <div className="rounded-3xl bg-ink-950 p-8 sm:p-10">
            <h2 className="text-xl font-semibold tracking-tight text-white">Comment lire ce rapport ?</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {[
                { t: 'Fidélisation', d: '148 clients inscrits et 612 visites montrent un rendez-vous régulier installé avec la clientèle.' },
                { t: 'Réactivation', d: '37 clients revenus sur 54 relancés illustrent l’effet d’une relance au bon moment.' },
                { t: 'Équilibre', d: 'Avec un abonnement fictif de 297 € sur le trimestre, le rapport reste un simple exercice de démonstration.' },
              ].map((c) => (
                <div key={c.t}>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-300">{c.t}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">{c.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="white" size="lg" onClick={() => navigate({ name: 'dashboard' })}>
                Explorer l’espace de démonstration
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10"
                onClick={() => navigate({ name: 'signup' })}
              >
                Créer mon compte (démonstration)
              </Button>
            </div>
          </div>
        </Reveal>
      </main>
    </div>
  );
}
