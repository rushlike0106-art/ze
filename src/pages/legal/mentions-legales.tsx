import { LegalPage } from '@/components/legal-page';

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      title="Mentions légales"
      intro="Les informations ci-dessous sont des modèles indicatifs. Elles doivent être complétées avec les données réelles de l’éditeur avant toute mise en production."
      notice="Champs à compléter obligatoirement : identité de l’éditeur, adresse, immatriculation, hébergeur et coordonnées du responsable de publication."
      sections={[
        {
          heading: 'Éditeur de la plateforme',
          paragraphs: ['La plateforme ReClient AI est éditée par [RAISON SOCIALE À COMPLÉTER], [FORME JURIDIQUE À COMPLÉTER], immatriculée sous le numéro [NUMÉRO RCS À COMPLÉTER], dont le siège social est situé [ADRESSE À COMPLÉTER].'],
          bullets: ['Représentant légal : [NOM À COMPLÉTER].', 'Téléphone : [NUMÉRO À COMPLÉTER].', 'E-mail de contact : [ADRESSE À COMPLÉTER].', 'Numéro de TVA intracommunautaire : [NUMÉRO À COMPLÉTER, LE CAS ÉCHÉANT].'],
        },
        {
          heading: 'Responsable de la publication',
          paragraphs: ['Le responsable de la publication est [NOM ET FONCTION À COMPLÉTER]. Les contenus de la plateforme sont publiés sous sa responsabilité.'],
        },
        {
          heading: 'Hébergement',
          paragraphs: ['La plateforme est hébergée par [HÉBERGEUR À COMPLÉTER], [ADRESSE À COMPLÉTER]. Les caractéristiques techniques et la localisation des données doivent être précisées dans le contrat d’hébergement.'],
        },
        {
          heading: 'Propriété intellectuelle',
          paragraphs: ['Le code, le design, le logo, les textes et les éléments graphiques de ReClient AI sont protégés. Toute reproduction ou utilisation non autorisée est interdite. Les données importées par les utilisateurs restent leur propriété.'],
        },
        {
          heading: 'Données personnelles',
          paragraphs: ['Le traitement des données personnelles est décrit dans la politique de confidentialité. L’utilisateur dispose d’un droit d’accès, de rectification, d’effacement, de limitation, de portabilité et d’opposition, exerçable à l’adresse de contact indiquée ci-dessus.'],
        },
      ]}
    />
  );
}
