import { LegalPage } from '@/components/legal-page';

export default function SousTraitancePage() {
  return (
    <LegalPage
      title="Accord de sous-traitance"
      intro="Ce document liste les catégories de services externes que ReClient AI peut utiliser lorsqu’ils sont explicitement configurés. Aucun service externe n’est actif dans la configuration par défaut."
      notice="Avant production, remplacez les catégories par la liste nominative des sous-traitants, leurs coordonnées, leurs lieux de traitement et les garanties contractuelles."
      sections={[
        {
          heading: 'Principes applicables',
          bullets: [
            'Le sous-traitant agit uniquement sur les données nécessaires à la finalité déclarée.',
            'Un contrat écrit doit préciser l’objet, la durée, la nature, la finalité, le lieu de traitement et les mesures de sécurité.',
            'Les données ne sont pas utilisées à des fins propres non autorisées.',
            'Toute sous-traitance ultérieure doit être signalée et autorisée.',
          ],
        },
        {
          heading: 'Catégories de prestataires',
          bullets: [
            'Hébergement de l’application et stockage des données : [À COMPLÉTER].',
            'Base de données managée Supabase : uniquement si DATA_BACKEND=supabase et clés renseignées.',
            'Fournisseur d’e-mail Resend ou serveur SMTP : uniquement si EMAIL_PROVIDER est configuré.',
            'Prestataire de paiement Stripe : uniquement en mode test avec des clés dédiées.',
            'Fournisseur de modèle génératif ou Ollama local : uniquement si AI_PROVIDER est configuré.',
            'Support et messagerie interne : [À COMPLÉTER].',
          ],
        },
        {
          heading: 'Mesures exigées',
          bullets: [
            'Chiffrement en transit et au repos.',
            'Contrôle d’accès et journalisation des accès administrateurs.',
            'Notification des violations de données dans les délais légaux.',
            'Aide à la réponse aux demandes d’exercice de droits.',
            'Restitution ou suppression des données à la fin du contrat.',
          ],
        },
        {
          heading: 'Transferts hors Union européenne',
          paragraphs: ['Tout transfert de données personnelles hors Union européenne doit être encadré par un mécanisme juridique valide et documenté. La configuration par défaut n’effectue aucun transfert externe.'],
        },
      ]}
    />
  );
}
