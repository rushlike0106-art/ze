# ReClient AI — Site commercial (export de prévisualisation)

Version autonome du **site public commercial** ReClient AI (accueil, produit, tarifs, aide, pages légales, démonstration locale), extraite de l’application réelle au 11 décembre 2026 — corrections du 11/12 incluses (bouton de recharge SMS visible côté espace commerçant, statistiques refondues côté commerçant, graphique par jour de semaine en Europe/Paris).

Aucune clé API, aucun secret, aucun fichier `.env`, aucune donnée personnelle, aucun `node_modules` dans cette archive.

## Démarrage (Lovable ou local)

```bash
npm install
npm run dev
```

Puis ouvrir l’URL affichée (par défaut http://127.0.0.1:5173). Routage en `#/...` (HashRouter) : l’aperçu fonctionne sans configuration serveur.

## Pages

| Route | Contenu |
|---|---|
| `#/` | Accueil commercial (hero, fonctionnalités, fonctionnement, tarifs, contact) |
| `#/produit` | Présentation du produit |
| `#/tarifs` | Redirige vers la section tarifs de l’accueil |
| `#/demo` | Démonstration interactive locale (données fictives signalées dans l’interface) |
| `#/demo/rapport` | Rapport de performance de la démo (données fictives signalées) |
| `#/aide` | Aide et formulaire de contact |
| `#/mentions-legales`, `#/cgu`, `#/cgv`, `#/confidentialite`, `#/cookies`, `#/sous-traitance` | Pages légales |
| `#/connexion`, `#/inscription` | Page d’orientation vers l’archive « Espace commerçant » (les parcours authentifiés vivent dans cette archive) |

## Mode aperçu (sans backend)

- Les formulaires publics (contact, support, inscription de la démo) sont interceptés par `src/mock/preview-api.ts` et répondent avec succès **sans aucun envoi réel**.
- La démonstration `#/demo` utilise ses données fictives d’origine (`src/bolt/lib/data.ts`), signalées « Données fictives » dans l’interface — c’est le comportement réel du site public.
- Les imports `next/link`, `next/navigation`, `next/image` des composants repris tels quels sont redirigés vers de petits shims (`src/shims/`) via `vite.config.ts`.

## Réintégration au backend existant

Dans le projet réel, ce site est la partie publique de l’application Next.js (Scripts `src/bolt/**`, `src/components/marketing/**`, `src/components/marketing-v54/**`, pages `src/app/**`). Pour reconnecter :

1. Supprimer l’import de `src/mock/preview-api.ts` dans `src/main.tsx` et brancher les formulaires sur les endpoints réels : contact/support (`/api/support` utilisé par la section tarifs/contact), inscription (`/api/auth/register` via la page Bolt Signup).
2. `src/lib/config.ts` est un stub d’aperçu : dans le projet réel, la configuration vient des variables d’environnement serveur (noms uniquement, aucune valeur à réécrire ici) : `NEXT_PUBLIC_APP_URL`, `EMAIL_PROVIDER`, `RESEND_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_*`, `STRIPE_PRICE_SMS_TOPUP`, `SMS_TOPUP_SMS_COUNT`, `SMS_TOPUP_PRICE_CENTS`, base de données Supabase (`NEXT_PUBLIC_SUPABASE_URL`, clés serveur côté backend uniquement).
3. Les shims `src/shims/*` deviennent inutiles si les composants sont réutilisés dans Next.js (restaurer les imports `next/*` d’origine) ; ils sont inoffensifs en Vite.
4. Assets : `public/images/**`, `public/branding/**`, icônes et police Inter (`public/fonts/`) sont repris du projet réel.

## Structure

- `src/bolt/` — landing, sections, composants graphiques (courbes, histogrammes, gauge), pages de démonstration
- `src/components/marketing*`, `src/components/landing/` — navigation, plans tarifaires, formulaire de contact
- `src/styles/` — styles globaux repris tels quels (`globals.css`, `signature.css`, `carbon.css`, `marketing-5.4.css`)
- `src/shims/` — adaptateurs d’aperçu uniquement
