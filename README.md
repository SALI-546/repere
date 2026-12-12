# Repéré Foot

Prototype de démonstration de **Repéré Foot**, « le passeport du joueur local béninois », préparé pour le dossier NEXT IMPACT (Sèmè City).

Les quatre joueurs avec photo sont réels (Jonas Tossou, Ronald Ramsès Adjatan Koin, Sorbour Tottin, Tedi Atchou) : nom, poste, club, numéro et âge viennent d'eux. Les matchs, les autres joueurs et une partie des statistiques sont fictifs. Tout se modifie dans `src/data/demo.ts`.

## Lancer le projet

Node 22.22 ou plus récent.

```bash
npm install
npm run dev
```

`npm run build` vérifie les types puis produit le site dans `dist/`.

## Écrans

| Adresse | Écran |
| --- | --- |
| `/` | Accueil, recherche, joueurs à suivre, derniers matchs |
| `/joueurs` | Liste des joueurs avec recherche et filtre par ligne |
| `/joueur/:id` | Fiche joueur : stats, vidéos, parcours, partage WhatsApp |
| `/matchs` et `/match/:id` | Feuilles de match numériques |
| `/correspondant` | Démonstration de saisie en direct |
| `/pro` | Offres pour académies et organisateurs |
| `/a-propos` | Mission et équipe |

## Organisation

- `src/data/demo.ts` : joueurs, équipes et matchs.
- `src/components/` : mise en page et composants communs.
- `src/pages/` : un fichier par écran.
- `public/img/` : logos et photos des joueurs.

Stack : Vite, React, TypeScript, Tailwind CSS v4, React Router, icônes Lucide. `vercel.json` renvoie toutes les adresses vers `index.html`.

Crédits photo : joueur 1, Luxury Image. Joueur 3, DM Vision.
