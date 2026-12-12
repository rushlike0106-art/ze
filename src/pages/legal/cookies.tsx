import { LegalPage } from '@/components/legal-page';

export default function CookiesPage() {
  return (
    <LegalPage
      title="Politique de cookies"
      intro="ReClient AI utilise uniquement les éléments de stockage nécessaires à son fonctionnement dans sa configuration par défaut."
      sections={[
        {
          heading: 'Cookie de session',
          paragraphs: ['Le cookie rc_session conserve une session signée après connexion. Il est protégé contre la lecture par les scripts du navigateur et limité à sept jours. Il est strictement nécessaire à l’accès à l’espace professionnel.'],
        },
        {
          heading: 'Stockage local du thème',
          paragraphs: ['La préférence clair ou sombre est conservée dans le stockage local du navigateur sous la clé rc-theme. Aucune donnée personnelle n’y est stockée.'],
        },
        {
          heading: 'Mesure d’audience',
          paragraphs: ['Aucun outil d’analyse, pixel publicitaire ou traceur tiers n’est intégré par défaut. Si un outil est ajouté ultérieurement, la présente politique et le consentement requis devront être mis à jour avant son activation.'],
        },
        {
          heading: 'Gestion par l’utilisateur',
          paragraphs: ['Le cookie de session est supprimé lors de la déconnexion ou à son expiration. Le thème peut être modifié à tout moment depuis l’interface. Le blocage du cookie de session empêche l’accès aux pages protégées.'],
        },
      ]}
    />
  );
}
