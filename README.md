# Sang Mauritanie

Application web mobile qui met en relation des familles cherchant du sang et des volontaires donneurs en Mauritanie.

- **Chercher** (`/`) : choisir le groupe sanguin du malade et la ville, puis appeler ou écrire sur WhatsApp aux donneurs compatibles.
- **Urgences** (`/urgences`) : demandes publiées par les familles et les hôpitaux (visibles 48 h).
- **Donner** (`/inscription`) : s'inscrire comme donneur en une minute.

Stack : Next.js (App Router) + TypeScript + Tailwind CSS, Supabase (PostgreSQL + API), déploiement Vercel.

## Installation locale

```bash
npm install
cp .env.example .env.local   # puis remplir l'URL et la clé « anon » du projet Supabase
npm run dev                  # http://localhost:3000
```

## Base de données

Dans Supabase → SQL Editor, exécuter dans l'ordre :

1. `supabase/schema.sql` : tables `donneurs` et `demandes`, index et règles de sécurité (RLS).
2. `supabase/seed.sql` : 20 donneurs fictifs pour la démonstration. **À supprimer avant une vraie mise en production.**

La sécurité repose sur la RLS : l'application peut lire et ajouter, mais jamais modifier ni supprimer. Seule la clé publique « anon » est utilisée ; la clé `service_role` ne doit jamais apparaître dans le code.

## Déploiement (Vercel)

1. Importer le dépôt GitHub dans Vercel.
2. Ajouter `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` dans Settings → Environment Variables.
3. Déployer.

## Confidentialité

Les numéros des donneurs sont publics dans ce MVP. C'est pourquoi la case de consentement est obligatoire et que la base refuse toute inscription sans elle (`check (consentement = true)`).

Sang Mauritanie n'est pas un service médical : toute transfusion doit se faire dans un établissement de santé agréé.
