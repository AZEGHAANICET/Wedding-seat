# Wedding Seat Manager

Application Next.js + TypeScript + Tailwind CSS pour rechercher les invités, retrouver leur groupe et enregistrer leur arrivée.

## Prérequis

- Node.js 20.9 ou supérieur
- npm

## Installation

```bash
npm install
npm run dev
```

Ouvre http://localhost:3000.

## Déploiement Vercel

1. Dépose le projet dans un dépôt GitHub.
2. Dans Vercel, importe ce dépôt.
3. Garde les paramètres Next.js par défaut.
4. Clique sur Deploy.

Aucune variable d'environnement ni base de données n'est nécessaire.

## Données et sauvegardes

- La liste initiale est dans `data/guests.ts`.
- Les arrivées sont stockées dans le `localStorage` du navigateur.
- Utilise **Exporter** régulièrement pour télécharger un fichier JSON.
- Utilise **Importer** pour restaurer une sauvegarde.
- **Réinitialiser les arrivées** remet tous les invités en attente sans effacer la liste.

## Couples / foyers

Les actions « Pointer le couple » sont disponibles uniquement pour les paires explicitement identifiées comme couples dans les données. Pour ajouter une paire, attribue le même `householdId` aux deux personnes dans `data/guests.ts`.

Ne crée pas un même `householdId` pour deux invités qui ne sont pas un couple / foyer confirmé.

## Important : utilisation multi-appareils

`localStorage` est local au navigateur et à l'appareil. Deux téléphones ou deux ordinateurs n'auront pas un état partagé. Pour une équipe d'accueil qui utilise plusieurs appareils simultanément, ajoute une base de données partagée (par exemple Supabase) et des mises à jour atomiques.
