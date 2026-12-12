import { LegalPage } from '@/components/legal-page';

export default function CguPage() {
  return (
    <LegalPage
      title="Conditions générales d’utilisation"
      intro="Ces conditions décrivent l’accès à ReClient AI. Elles sont fournies à titre indicatif et doivent être adaptées à votre structure juridique."
      notice="Aucun compte administrateur n’est créé par défaut. Aucun paiement réel n’est effectué tant que Stripe n’est pas configuré expressément en mode test."
      sections={[
        { heading: 'Objet', paragraphs: ['ReClient AI permet d’importer une base clients, d’identifier des clients inactifs selon des règles déterministes, de préparer des messages, de suivre des retours et de consulter des statistiques. Le service est fourni en l’état.'] },
        { heading: 'Compte et accès', bullets: ['Le compte est personnel et ne peut être partagé sans autorisation.', 'Le mot de passe est haché côté serveur ; l’utilisateur doit le conserver confidentiel.', 'Les sessions sont signées et protégées par un cookie sécurisé.', 'L’accès peut être suspendu en cas d’usage frauduleux ou contraire à la loi.'] },
        { heading: 'Obligations de l’utilisateur', bullets: ['Importez uniquement des données que vous êtes en droit de traiter.', 'N’utilisez pas le service pour envoyer des messages non sollicités ou trompeurs.', 'Vérifiez les destinataires exclus avant chaque envoi.', 'N’essayez pas d’accéder aux données d’une autre organisation.'] },
        { heading: 'Consentement et prospection', paragraphs: ['Le service n’envoie aucun message si aucune autorisation explicite n’est enregistrée pour le canal concerné. L’utilisateur reste responsable de la qualité, de la véracité et de la base légale des autorisations qu’il importe ou déclare.'] },
        { heading: 'Disponibilité et responsabilité', paragraphs: ['Les fonctionnalités dépendant de services externes sont désactivées ou signalées tant qu’elles ne sont pas configurées. ReClient AI ne garantit pas la livraison des messages : un statut « accepté » n’est pas une preuve de réception. Les estimations affichées ne constituent pas des revenus encaissés.'] },
        { heading: 'Modification des conditions', paragraphs: ['Les présentes conditions peuvent être mises à jour. La version applicable est celle accessible à la date d’utilisation du service.'] },
      ]}
    />
  );
}
