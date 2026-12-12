/**
 * Configuration commerciale officielle ReClient AI (source de vérité unique).
 * Séparée des données de démonstration fictives (`./demo-data.ts`) pour faciliter
 * l’intégration directe au véritable projet ReClient AI.
 */

export type PlanId = 'essential' | 'business' | 'premium';

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  tagline: string;
  features: string[];
  highlight?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: 49,
    tagline: 'Posez les fondations de votre fidélité.',
    features: [
      'Gestion des clients',
      'Clients illimités',
      'Fidélité par QR code',
      'Import CSV',
      'Statistiques essentielles',
      '500 e-mails / mois · 0 SMS',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    price: 89,
    tagline: 'Pilotez votre relation client en profondeur.',
    features: [
      'Toutes les fonctionnalités Essential',
      'Statistiques avancées',
      'Campagnes manuelles',
      'Outils de relation client supplémentaires',
      '2 000 e-mails / mois · 50 SMS',
    ],
  },
  {
    id: 'premium',
    name: 'Premium IA',
    price: 99,
    tagline: 'Votre commerce, propulsé par l’IA.',
    highlight: true,
    features: [
      'Toutes les fonctionnalités Business',
      'Relances automatiques',
      'Récupération des clients inactifs',
      'Réponses IA aux avis Google',
      'Parrainage',
      'Site internet professionnel',
      'Assistance prioritaire',
      '5 000 e-mails / mois · 200 SMS · 100 réponses IA',
      '1 site vitrine + 1 domaine inclus',
    ],
  },
];

export const PLAN_RANK: Record<PlanId, number> = { essential: 0, business: 1, premium: 2 };

export const PLAN_QUOTA_LINES: Record<PlanId, string> = {
  essential: '500 e-mails · 0 SMS · clients illimités',
  business: '2 000 e-mails · 50 SMS · clients illimités',
  premium: '5 000 e-mails · 200 SMS · 100 réponses IA',
};

export const PLAN_SUMMARIES: Record<PlanId, string> = {
  essential: 'Essential — 49 € HT/mois · 500 e-mails inclus · 0 SMS inclus · clients illimités.',
  business: 'Business — 89 € HT/mois · 2 000 e-mails inclus · 50 SMS inclus · clients illimités.',
  premium: 'Premium IA — 99 € HT/mois · 5 000 e-mails inclus · 200 SMS inclus · 100 réponses IA · clients illimités.',
};

export const FEATURE_MATRIX: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: 'Gestion des clients', values: [true, true, true] },
  { label: 'Clients illimités', values: [true, true, true] },
  { label: 'Fidélité par QR code', values: [true, true, true] },
  { label: 'Import CSV', values: [true, true, true] },
  { label: 'Statistiques essentielles', values: [true, true, true] },
  { label: 'Statistiques avancées', values: [false, true, true] },
  { label: 'Campagnes manuelles', values: [false, true, true] },
  { label: 'Outils de relation client supplémentaires', values: [false, true, true] },
  { label: 'Relances automatiques', values: [false, false, true] },
  { label: 'Récupération des clients inactifs', values: [false, false, true] },
  { label: 'Réponses IA aux avis Google', values: [false, false, true] },
  { label: 'Parrainage', values: [false, false, true] },
  { label: 'Site internet professionnel', values: [false, false, true] },
  { label: 'Assistance prioritaire', values: [false, false, true] },
  { label: 'E-mails inclus / mois', values: ['500', '2 000', '5 000'] },
  { label: 'SMS inclus / mois', values: ['0', '50', '200'] },
  { label: 'Recharge SMS supplémentaire', values: ['100 SMS · 7 €', '100 SMS · 7 €', '100 SMS · 7 €'] },
  { label: 'Réponses IA / mois', values: ['0', '0', '100'] },
  { label: 'Site vitrine + domaine', values: [false, false, '1 + 1'] },
];

export const SIMULATOR_PRESETS = [
  { label: 'Petit salon', clients: 60, spend: 28, rate: 12 },
  { label: 'Salon établi', clients: 120, spend: 35, rate: 15 },
  { label: 'Multi-fauteuils', clients: 260, spend: 42, rate: 18 },
] as const;

export const FAQ_ITEMS = [
  {
    q: 'Mes clients doivent-ils installer une application ?',
    a: 'Non. Le programme fonctionne depuis le navigateur du téléphone : le client scanne le QR code, rejoint votre programme et consulte ses tampons. Rien à installer, ni pour vous, ni pour eux.',
  },
  {
    q: 'Que se passe-t-il si mon client perd son QR code ?',
    a: 'Chaque client possède un identifiant personnel à 8 chiffres. Vous pouvez retrouver son compte et lui renvoyer son accès en quelques secondes depuis l’espace commerçant.',
  },
  {
    q: 'L’IA peut-elle publier des réponses aux avis sans mon accord ?',
    a: 'Non. Les réponses proposées par l’IA sont préparées pour une publication manuelle : vous les relisez, les modifiez ou les refusez avant toute publication.',
  },
  {
    q: 'Puis-je importer mes clients existants ?',
    a: 'Oui. L’import CSV est inclus dans toutes les offres : importez votre fichier en quelques minutes et lancez votre programme avec votre base existante.',
  },
  {
    q: 'Comment fonctionne le site internet de l’offre Premium IA ?',
    a: 'Nous créons une vitrine professionnelle à votre image : vos services, vos horaires, votre équipe et un lien direct vers votre programme de fidélité.',
  },
  {
    q: 'Quand les SMS sont-ils activés ?',
    a: 'Les offres incluent 0 SMS en Essential, 50 SMS/mois en Business et 200 SMS/mois en Premium IA. Une recharge supplémentaire de 100 SMS est proposée à 7 €. Les envois de SMS sont activés uniquement après la confirmation du paiement.',
  },
  {
    q: 'Y a-t-il un engagement ?',
    a: 'Les abonnements sont mensuels et sans engagement. Vous pouvez arrêter ou changer d’offre à tout moment depuis votre espace.',
  },
  {
    q: 'Que comprend l’assistance prioritaire ?',
    a: 'Avec l’offre Premium IA, vos demandes passent en priorité dans notre file de traitement, par e-mail et par téléphone aux heures ouvrées.',
  },
] as const;

export function planById(id?: string | null): Plan {
  return PLANS.find((p) => p.id === id) || PLANS[2]!;
}

export function isPlanId(raw?: string | null): raw is PlanId {
  return raw === 'essential' || raw === 'business' || raw === 'premium';
}
