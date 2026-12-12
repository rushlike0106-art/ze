import Link from 'next/link';
import { BookOpen, FileSpreadsheet, Mail, ShieldCheck } from 'lucide-react';
import { SupportForm } from '@/components/support-form';
import { MarketingV54Shell } from '@/components/marketing-v54/shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { features } from '@/lib/config';

const guides = [
  { icon: FileSpreadsheet, title: 'Importer mes clients', text: 'Le modèle CSV indique les colonnes reconnues et le consentement. Les doublons sont ignorés, avec le détail à l’écran.' },
  { icon: ShieldCheck, title: 'Gérer la fidélité', text: 'Définissez vos récompenses et validez les visites depuis votre espace professionnel. Le portail client indépendant est en préparation.' },
  { icon: Mail, title: 'Préparer une relance', text: 'Choisissez les clients autorisés et préparez votre message. Vous validez avant tout envoi, sans consentement implicite.' },
  { icon: BookOpen, title: 'Comprendre mes statistiques', text: 'Les statistiques distinguent les visites confirmées, les estimations et l’attribution non causale.' },
  { icon: Mail, title: "Contacter l'assistance", text: 'Utilisez le formulaire ci-dessous : votre demande est enregistrée et le support vous répondra manuellement.' },
];

const services = [
  { label: 'Stockage des données', value: features.supabase ? 'Supabase configuré' : 'Stockage local', configured: true },
  { label: 'Envoi d’e-mail', value: features.emailSending ? 'Configuré' : 'Non configuré', configured: features.emailSending },
  { label: 'Stripe (mode test)', value: features.stripe ? 'Configuré' : 'Non configuré', configured: features.stripe },
  { label: 'IA générative', value: features.generativeAi ? 'Configurée' : 'Modèles locaux', configured: features.generativeAi },
  { label: 'Planificateur', value: features.scheduler ? 'Actif' : 'Inactif', configured: features.scheduler },
];

export default function HelpPage() {
  return (
    <MarketingV54Shell>
      <header className="max-w-3xl border-b border-[#DDE2E8] pb-8">
        <p className="rc54-eyebrow">Centre d’aide</p>
        <h1 className="mt-3 text-[clamp(34px,4vw,48px)] font-semibold tracking-[-0.035em] text-[#15171A]">Comment pouvons-nous vous aider ?</h1>
        <p className="rc54-lede mt-4">Retrouvez les informations utiles ou contactez notre équipe.</p>
      </header>

        <section aria-labelledby="guides-title" className="mt-10">
          <p className="rc54-eyebrow">Rubriques</p>
          <h2 id="guides-title" className="mt-2 text-[clamp(28px,3vw,36px)] font-semibold tracking-[-0.03em] text-[#15171A]">Les étapes utiles</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {guides.map((guide) => (
              <Card key={guide.title}>
                <CardHeader>
                  <guide.icon className="h-6 w-6 text-[#606872]" aria-hidden="true" />
                  <CardTitle>{guide.title}</CardTitle>
                </CardHeader>
                <CardContent><p className="rc54-lede text-sm">{guide.text}</p></CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <p className="rc54-eyebrow">Environnement</p>
                <CardTitle>État des services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-[var(--line)] text-sm">
                  {services.map((service) => (
                    <li key={service.label} className="flex flex-wrap items-center justify-between gap-3 py-3">
                      <span>{service.label}</span>
                      <span className="rounded-full border border-[#DDE2E8] bg-white/70 px-2.5 py-0.5 text-xs font-medium text-[#15171A]">{service.value}</span>
                    </li>
                  ))}
                </ul>
                <details className="rc54-note mt-4">
                  <summary className="cursor-pointer font-medium text-[#15171A]">Zone administrateurs et développeurs</summary>
                  <p className="mt-2">Les automatisations s’exécutent manuellement : <code className="rounded bg-[#F7F8FA] px-1.5 py-0.5">npm run jobs:automations</code>.</p>
                </details>
              </CardContent>
            </Card>
            <p className="rc54-note">Conformité : <Link href="/confidentialite" className="font-medium text-[#15171A] underline underline-offset-4">confidentialité</Link> et <Link href="/cgu" className="font-medium text-[#15171A] underline underline-offset-4">CGU</Link>.</p>
          </div>
          <SupportForm />
        </section>
    </MarketingV54Shell>
  );
}
