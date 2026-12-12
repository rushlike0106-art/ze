import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MarketingV54Shell } from '@/components/marketing-v54/shell';
import { Reveal } from '@/components/marketing/reveal';

const productSections = [
  {
    title: 'Votre fichier client',
    text: 'Retrouvez les coordonnées, l’historique et les visites de vos clients au même endroit.',
  },
  {
    title: 'Votre programme de fidélité',
    text: 'Définissez vos récompenses et validez les visites directement depuis votre espace professionnel.',
  },
  {
    title: 'Vos relances',
    text: 'Identifiez les clients absents et préparez des messages personnalisés, dans le respect de leur consentement.',
  },
  {
    title: 'Votre réputation',
    text: 'Facilitez les avis Google et préparez des réponses assistées par IA selon votre offre.',
  },
];

export default function ProductPage() {
  return (
    <MarketingV54Shell>
      <section className="py-4">
        <p className="rc54-eyebrow">Produit</p>
        <h1 className="mt-4 text-[clamp(34px,4vw,48px)] font-semibold tracking-[-0.035em] text-[#15171A]">Tout ce dont vous avez besoin pour fidéliser.</h1>
        <p className="rc54-lede mt-5 max-w-2xl">
          {'Gardez le contrôle de votre relation client, depuis la première visite jusqu’à la suivante.'}
        </p>
      </section>

      <section className="mt-10 border-t border-[#DDE2E8] py-12">
        <p className="rc54-eyebrow">Votre espace professionnel</p>
        <h2 className="mt-3 text-[clamp(28px,3vw,36px)] font-semibold tracking-[-0.03em] text-[#15171A]">Quatre outils, une même relation client.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {productSections.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <div className="h-full rounded-[18px] border border-[#DDE2E8] bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-[#15171A]">{item.title}</h3>
                <p className="rc54-lede mt-3">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 space-y-1">
          <p className="rc54-note">Fonctionnalités selon l’abonnement et la disponibilité des intégrations.</p>
          <p className="rc54-note">Le portail fidélité indépendant est en préparation. Un QR code seul ne permet pas de créditer des points.</p>
        </div>
      </section>

      <section className="mt-4 border-t border-[#DDE2E8] py-12">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <h2 className="text-[clamp(28px,3vw,36px)] font-semibold tracking-[-0.03em] text-[#15171A]">Voir le produit en action.</h2>
            <p className="rc54-note mt-3">Une démonstration fictive et locale, sans donnée personnelle réelle ni service connecté.</p>
          </div>
          <Button href="/demo" size="lg" className="rounded-[10px] bg-[#15171A] !text-white shadow-sm hover:bg-[#343840]">
            Voir la démonstration <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </MarketingV54Shell>
  );
}
