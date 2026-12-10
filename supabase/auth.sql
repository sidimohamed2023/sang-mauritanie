-- Sang Mauritanie : comptes par lien magique (à exécuter APRÈS schema.sql, dans l'éditeur SQL de Supabase)

-- 1. Lien entre les fiches et les comptes Supabase (auth.users)
alter table public.donneurs
  add column if not exists user_id uuid unique references auth.users (id) on delete cascade;

alter table public.demandes
  add column if not exists user_id uuid references auth.users (id) on delete set null;

-- 2. Les anciennes règles « ajout public » ne sont plus valables
drop policy if exists "ajout public donneurs" on public.donneurs;
drop policy if exists "ajout public demandes" on public.demandes;

-- 3. Nouvelles règles : lecture publique inchangée, écriture réservée aux personnes connectées
create policy "ajout donneur connecté" on public.donneurs
  for insert to authenticated
  with check (user_id = (select auth.uid()) and consentement = true);

create policy "modification de sa propre fiche" on public.donneurs
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "ajout demande connecté" on public.demandes
  for insert to authenticated
  with check (user_id = (select auth.uid()));

-- L'email n'est jamais copié dans public.donneurs : il reste dans auth.users, géré par Supabase.
