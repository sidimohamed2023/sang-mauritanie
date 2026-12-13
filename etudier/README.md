# Étudier — NoSQL

Application React (Vite) pour réviser NoSQL / MongoDB.

- **Sujets corrigés** : E-Commerce, COVID-19, BDTransport, Pharmacie, avec la correction de chaque question (code, explication, résultat).
- **Quiz** : 12 questions QCM, avec le score à la fin.
- **Aide-mémoire** : `$match`, `$group`, `$unwind`, `$lookup`, `$project`, `$sort`, `$cond`, pourcentages…

Les questions déjà révisées sont gardées dans le navigateur.

## Lancer en local

```bash
cd etudier
npm install
npm run dev
```

## Déploiement sur Vercel

Créer un projet Vercel avec **Root Directory = `etudier`**. Vercel détecte Vite
automatiquement (build : `npm run build`, sortie : `dist`).

Pour ajouter un sujet ou une question : modifier `src/data/sujets.js` ou `src/data/quiz.js`.
