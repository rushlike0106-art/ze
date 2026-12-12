/**
 * Données de démonstration strictement fictives.
 * Ce module est volontairement isolé des composants visuels et de la configuration
 * commerciale (`./plans.ts`) afin d’être remplacé facilement par de vraies requêtes API.
 */

export interface DemoClient {
  name: string;
  initials: string;
  visits: number;
  points?: number;
  /** Tampons de fidélité (système tampons : 1 visite = 1 tampon). */
  stamps?: number;
  lastVisit: string;
  status: 'actif' | 'a-relancer' | 'nouveau';
  phone: string;
}

export const DEMO_HERO_VISITS_30 = [
  7, 9, 8, 11, 10, 13, 15, 9, 10, 12, 11, 14, 16, 12, 11,
  13, 12, 15, 17, 13, 12, 14, 13, 16, 18, 14, 15, 17, 16, 19,
];

export const DEMO_WEEK_VISITS = [38, 44, 41, 52, 47, 58, 55, 61, 49, 57, 53, 57];

export const DEMO_CLIENTS: DemoClient[] = [
  { name: 'Camille Moreau', initials: 'CM', visits: 14, points: 280, lastVisit: 'Il y a 3 jours', status: 'actif', phone: '+33 6 12 34 56 78' },
  { name: 'Karim Benali', initials: 'KB', visits: 9, points: 180, lastVisit: 'Il y a 1 semaine', status: 'actif', phone: '+33 6 23 45 67 89' },
  { name: 'Léa Fontaine', initials: 'LF', visits: 7, points: 140, lastVisit: 'Il y a 2 semaines', status: 'actif', phone: '+33 6 34 56 78 90' },
  { name: 'Thomas Girard', initials: 'TG', visits: 6, points: 120, lastVisit: 'Il y a 4 jours', status: 'nouveau', phone: '+33 6 45 67 89 01' },
  { name: 'Sofia Marchetti', initials: 'SM', visits: 5, points: 100, lastVisit: 'Il y a 6 semaines', status: 'a-relancer', phone: '+33 6 56 78 90 12' },
  { name: 'Antoine Lefèvre', initials: 'AL', visits: 8, points: 160, lastVisit: 'Il y a 9 semaines', status: 'a-relancer', phone: '+33 6 67 89 01 23' },
  { name: 'Nadia Haddad', initials: 'NH', visits: 12, points: 240, lastVisit: 'Il y a 5 jours', status: 'actif', phone: '+33 6 78 90 12 34' },
  { name: 'Julien Roux', initials: 'JR', visits: 3, points: 60, lastVisit: 'Il y a 7 semaines', status: 'a-relancer', phone: '+33 6 89 01 23 45' },
];

export const DEMO_INACTIVE: (DemoClient & { days: number; suggested: string })[] = [
  { ...DEMO_CLIENTS[4]!, days: 42, suggested: 'Relance douce : « Vous nous avez manqué », rappel de votre prochaine récompense' },
  { ...DEMO_CLIENTS[5]!, days: 63, suggested: 'Relance prioritaire : offre de retour valable 2 semaines' },
  { ...DEMO_CLIENTS[7]!, days: 49, suggested: 'Relance douce avec rappel de ses points disponibles' },
  { name: 'Marc Dubreuil', initials: 'MD', visits: 4, points: 80, lastVisit: 'Il y a 12 semaines', status: 'a-relancer', phone: '+33 6 90 12 34 56', days: 84, suggested: 'Dernière relance : invitation à redécouvrir le salon' },
];

export const DEMO_REVIEWS = [
  { author: 'Élodie P.', rating: 5, date: 'Il y a 2 jours', text: 'Coupe impeccable, accueil chaleureux. La réservation par le programme de fidélité est très pratique.', reply: 'Merci Élodie pour ce retour ! Au plaisir de vous retrouver très bientôt au salon.', status: 'publiée' },
  { author: 'Hugo T.', rating: 5, date: 'Il y a 4 jours', text: 'Le meilleur dégradé du quartier, sans hésiter. Ambiance soignée et rendez-vous respecté.', reply: 'Merci Hugo, un vrai plaisir de vous recevoir. À très bientôt !', status: 'publiée' },
  { author: 'Inès B.', rating: 4, date: 'Il y a 1 semaine', text: 'Très satisfait de ma coupe, j’aurais juste aimé un peu plus de conseils sur l’entretien.', reply: '', status: 'réponse à valider' },
  { author: 'Pierre L.', rating: 5, date: 'Il y a 2 semaines', text: 'Barbier d’exception, précis et de bon conseil. La carte de fidélité est un vrai plus.', reply: 'Merci Pierre pour votre confiance !', status: 'publiée' },
] as const;

export const DEMO_HISTORY = [
  { date: 'Aujourd’hui, 10:24', icon: 'qr', text: 'Visite validée — Camille Moreau (+1 tampon)', plan: 'Essential' },
  { date: 'Aujourd’hui, 09:12', icon: 'star', text: 'Nouvel avis Google 5 étoiles — réponse IA proposée', plan: 'Premium IA' },
  { date: 'Hier, 18:40', icon: 'mail', text: 'Relance automatique envoyée à 3 clients inactifs', plan: 'Premium IA' },
  { date: 'Hier, 15:05', icon: 'qr', text: 'Nouveau client inscrit par QR code — Thomas Girard', plan: 'Essential' },
  { date: 'Lun., 11:30', icon: 'users', text: 'Parrainage accepté — Léa Fontaine a invité un proche', plan: 'Premium IA' },
  { date: 'Lun., 08:15', icon: 'card', text: 'Facture d’abonnement disponible — Premium IA, 99 € HT', plan: 'Facturation' },
] as const;

export const DEMO_TEAM = [
  { name: 'Amine Zerah', initials: 'AZ', role: 'Propriétaire', access: 'Administrateur' },
  { name: 'Chloé Vasseur', initials: 'CV', role: 'Coiffeuse senior', access: 'Validation des visites' },
  { name: 'Yanis Kader', initials: 'YK', role: 'Barbier', access: 'Validation des visites' },
] as const;

export const DEMO_REPORT = {
  period: 'Démonstration — 90 derniers jours',
  rows: [
    { label: 'Clients fidélisés', value: 148, detail: 'Clients inscrits au programme par QR code' },
    { label: 'Clients revenus après une relance', value: 37, detail: 'Sur 54 clients inactifs relancés' },
    { label: 'Visites enregistrées', value: 612, detail: 'Visites validées dans l’espace commerçant' },
    { label: 'Nouveaux avis Google', value: 46, detail: 'Avis collectés via les demandes ReClient AI' },
    { label: 'Chiffre d’affaires enregistré', value: 9180, detail: 'Visites valorisées à un panier moyen fictif de 15 €', euro: true },
    { label: 'Coût de l’abonnement', value: 297, detail: 'Premium IA — 3 mois à 99 € HT', euro: true },
  ],
};
