import { LegalPage } from '@/components/legal-page';

export default function CgvPage() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      intro="Les présentes conditions s’appliquent aux abonnements ReClient AI. Les trois offres sont affichées hors taxes, TVA en sus, avec des clients illimités."
      notice="Modèle indicatif : le dossier légal de l’éditeur est en attente. Aucun paiement réel n’est activé et aucun abonnement ne peut être souscrit en ligne à ce stade."
      sections={[
        {
          heading: 'Offres et prix',
          paragraphs: [
            'Essential : 49 € HT par mois. Business : 89 € HT par mois. Premium IA : 99 € HT par mois. Les clients sont illimités dans les trois offres.',
            'Les volumes d’envois et d’appels IA affichés sont indicatifs et non contractualisés : 0 SMS/mois en Essential, jusqu’à 50 SMS/mois en Business et 200 SMS/mois avec 100 réponses IA/mois en Premium IA (recharge supplémentaire : 100 SMS pour 7 €). Le site vitrine de l’offre Premium IA est réalisé par notre équipe. Le tarif définitif et la TVA applicable doivent être confirmés avant toute facturation.',
          ],
        },
        {
          heading: 'Démonstration et accès commercial',
          bullets: [
            'La démonstration est fictive et locale : aucun SMS, paiement, avis Google ni point réel n’est produit.',
            'Aucune carte bancaire n’est demandée au démarrage et aucune souscription payante n’est simulée.',
            'L’accès commercial reste en attente de validation juridique.',
          ],
        },
        {
          heading: 'Souscription',
          paragraphs: [
            'Aucun abonnement ne peut être souscrit en ligne dans cette version. Lorsque le service sera ouvert, la souscription passera par une session Stripe Checkout sécurisée, en mode test dans un premier temps, avec un webhook vérifié par signature comme seule preuve d’activation.',
            'Les informations de paiement sont traitées par Stripe et ne transitent pas par les serveurs de ReClient AI.',
          ],
        },
        {
          heading: 'Facturation et résiliation',
          paragraphs: [
            'Les prix sont hors taxes, TVA en sus. Les factures seront émises par l’éditeur une fois l’identité légale complétée et le dossier légal validé.',
            'La résiliation s’effectuera depuis le portail Stripe lorsque le compte y sera associé. Elle prendra effet à la fin de la période payée en cours.',
          ],
        },
        {
          heading: 'Remboursement',
          paragraphs: [
            'Toute demande de remboursement sera traitée manuellement selon la réglementation applicable et les conditions du prestataire de paiement. Aucun remboursement automatique n’est prétendu par la plateforme.',
          ],
        },
        {
          heading: 'Réclamation',
          paragraphs: [
            'Pour toute réclamation, utilisez le formulaire de la page Aide et support. Une réponse manuelle sera apportée dans les délais annoncés par l’éditeur une fois ceux-ci définis.',
          ],
        },
        {
          heading: 'Responsabilité',
          paragraphs: [
            'ReClient AI fournit un outil d’aide à la fidélisation. Les résultats obtenus dépendent des données importées, du consentement des contacts et des actions de l’utilisateur. Les estimations affichées ne constituent pas des garanties de revenu.',
          ],
        },
      ]}
    />
  );
}
