# Sang Mauritanie

Application web mobile qui met en relation des familles cherchant du sang et des volontaires donneurs en Mauritanie.

- **Chercher** (`/`) : choisir le groupe sanguin du malade et la ville, puis appeler ou écrire sur WhatsApp aux donneurs compatibles.
- **Urgences** (`/urgences`) : demandes publiées par les familles et les hôpitaux (visibles 48 h).
- **Donner** (`/inscription`) : s'inscrire comme donneur en une minute (connexion demandée).
- **Connexion** (`/connexion`) : par email, avec un lien magique, sans mot de passe.
- **Profil** (`/profil`) : le donneur se met « disponible » ou « indisponible ».

La recherche reste publique. Devenir donneur et publier une urgence demandent d'être connecté.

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
3. `supabase/auth.sql` : colonnes `user_id` et nouvelles règles RLS (seule une personne connectée peut ajouter, et chacun ne modifie que sa propre fiche).

## Connexion par email (réglages Supabase)

1. **Authentication → Providers → Email** : activé.
2. **Authentication → URL Configuration** :
   - Site URL : `https://<votre-app>.vercel.app`
   - Redirect URLs : `http://localhost:3000/auth/callback` et `https://<votre-app>.vercel.app/auth/callback`
3. **Authentication → Email Templates → Magic Link** : objet « Votre lien de connexion à Sang Mauritanie », et contenu de `supabase/email-lien-magique.html`.

Le service d'email intégré à Supabase n'envoie que quelques emails par heure : suffisant pour une démonstration. Avant un vrai lancement, brancher un service d'envoi (Resend, Brevo…) dans Project Settings → Authentication → SMTP.

La sécurité repose sur la RLS : l'application peut lire et ajouter, mais jamais modifier ni supprimer. Seule la clé publique « anon » est utilisée ; la clé `service_role` ne doit jamais apparaître dans le code.

## Déploiement (Vercel)

1. Importer le dépôt GitHub dans Vercel.
2. Ajouter `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` et `NEXT_PUBLIC_SITE_URL` (l'adresse Vercel du site) dans Settings → Environment Variables.
3. Déployer.

## Confidentialité

Les numéros des donneurs sont publics dans ce MVP. C'est pourquoi la case de consentement est obligatoire et que la base refuse toute inscription sans elle (`check (consentement = true)`).

Sang Mauritanie n'est pas un service médical : toute transfusion doit se faire dans un établissement de santé agréé.
