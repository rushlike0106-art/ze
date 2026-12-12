import { LegalPage } from '@/components/legal-page';

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      intro="Cette politique décrit les traitements réellement mis en place par ReClient AI. Les services non configurés ne collectent aucune donnée via l’application."
      notice="Le texte doit être complété avec l’identité du responsable de traitement et la liste définitive des sous-traitants avant la mise en production."
      sections={[
        {
          heading: 'Responsable de traitement',
          paragraphs: ['Le responsable de traitement est [RAISON SOCIALE À COMPLÉTER], dont les coordonnées figurent dans les mentions légales. Pour toute question relative à vos données, utilisez le formulaire de la page Aide et support.'],
        },
        {
          heading: 'Données traitées',
          bullets: [
            'Compte utilisateur : nom, adresse e-mail, mot de passe haché, rôle et préférences.',
            'Organisation : nom, secteur, paramètres de segmentation, seuils et informations de contact professionnel.',
            'Clients importés : identité, coordonnées professionnelles ou personnelles fournies, historique de visites, montants, services préférés, notes et tags.',
            'Autorisations : valeur du consentement par canal, source et date d’enregistrement.',
            'Campagnes et messages : contenu généré, statut d’envoi, identifiant fournisseur et événements de livraison reçus.',
            'Facturation : statut d’abonnement et identifiants Stripe lorsque le service est configuré.',
            'Journaux d’activité : action, date, auteur et description non sensible.',
          ],
        },
        {
          heading: 'Finalités et bases légales',
          bullets: [
            'Fourniture du service et gestion des comptes : exécution du contrat.',
            'Segmentation et préparation de relances : intérêt légitime de l’utilisateur dans le cadre de sa relation client.',
            'Envoi de messages commerciaux : consentement explicite de la personne concernée.',
            'Mesure des retours et statistiques : intérêt légitime, avec distinction entre données confirmées et estimations.',
            'Facturation et conformité comptable : obligation légale lorsque le paiement est activé.',
          ],
        },
        {
          heading: 'Consentement et désinscription',
          paragraphs: ['Aucune autorisation n’est déduite d’une absence d’information. Un consentement inconnu ou refusé exclut le client des campagnes automatiques concernées. Chaque message peut contenir un lien de désinscription signé ; l’opposition est enregistrée immédiatement et bloque les envois ultérieurs.'],
        },
        {
          heading: 'Durées de conservation',
          paragraphs: ['La durée de conservation par défaut des données clients est de 730 jours et peut être modifiée dans les paramètres de l’organisation. Les journaux d’activité et les événements de facturation sont conservés selon les obligations légales applicables. La suppression d’un compte propriétaire entraîne la suppression des données de l’organisation.'],
        },
        {
          heading: 'Destinataires et sous-traitants',
          paragraphs: ['Les données ne sont transmises à un service externe que si celui-ci est configuré explicitement. Les catégories concernées sont décrites dans la page Accord de sous-traitance. Par défaut, aucune donnée n’est envoyée à un fournisseur d’e-mail, de paiement ou d’IA.'],
        },
        {
          heading: 'Sécurité',
          bullets: [
            'Isolation des données par organisation à chaque accès côté serveur.',
            'Validation serveur des entrées et échappement des formules CSV.',
            'Mots de passe hachés avec scrypt et sel aléatoire.',
            'Sessions signées dans un cookie de session protégé, inaccessible aux scripts du navigateur.',
            'Vérification des notifications de paiement et absence de double traitement.',
            'Aucun secret n’est exposé au navigateur.',
          ],
        },
        {
          heading: 'Vos droits',
          paragraphs: ['Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité de vos données ou vous opposer à un traitement. L’export des données personnelles est disponible depuis Paramètres. Une réclamation peut être adressée à l’autorité de contrôle compétente.'],
        },
        {
          heading: 'Cookies et traceurs',
          paragraphs: ['La plateforme utilise un cookie de session strictement nécessaire et un stockage local pour le thème. Aucun cookie publicitaire ni traceur analytique n’est déposé par défaut. Voir la politique de cookies pour le détail.'],
        },
      ]}
    />
  );
}
