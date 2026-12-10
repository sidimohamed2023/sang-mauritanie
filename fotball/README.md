# Play Football ⚽

Petit jeu de foot en React : un match 1 contre 1 face à l'ordinateur, 90 secondes, 3 niveaux de difficulté. Jouable au clavier et sur téléphone (joystick + bouton TIR).

## Commandes

| Action | Clavier | Téléphone |
| --- | --- | --- |
| Se déplacer | Flèches ou ZQSD / WASD | Joystick à gauche |
| Tirer | Espace | Bouton TIR |
| Sprinter | Maj | — |
| Pause | P ou Échap | Bouton ❚❚ |

## Lancer en local

```bash
npm install
npm run dev
```

## Mise en ligne sur Vercel

Importer le dépôt sur Vercel : le framework **Vite** est détecté tout seul (build `npm run build`, dossier `dist`).

## Structure

- `src/App.jsx` : menu, choix du niveau, écran de fin
- `src/Game.jsx` : terrain (canvas), physique du ballon, IA, contrôles
- `src/styles.css` : styles
