-- Sang Mauritanie : schéma de la base (à exécuter dans l'éditeur SQL de Supabase)

create extension if not exists "pgcrypto";

create table public.donneurs (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(nom) between 2 and 80),
  telephone text not null unique check (telephone ~ '^[234][0-9]{7}$'),
  groupe_sanguin text not null check (groupe_sanguin in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  ville text not null,
  disponible boolean not null default true,
  consentement boolean not null default false check (consentement = true),
  created_at timestamptz not null default now()
);

create table public.demandes (
  id uuid primary key default gen_random_uuid(),
  hopital text not null,
  ville text not null,
  groupe_sanguin text not null check (groupe_sanguin in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  nombre_poches int not null default 1 check (nombre_poches between 1 and 20),
  telephone_contact text not null check (telephone_contact ~ '^[234][0-9]{7}$'),
  created_at timestamptz not null default now()
);

create index on public.donneurs (groupe_sanguin, ville) where disponible;
create index on public.demandes (created_at desc);

-- Sécurité : lecture et ajout publics, aucune modification ni suppression depuis l'appli
alter table public.donneurs enable row level security;
alter table public.demandes enable row level security;

create policy "lecture publique donneurs" on public.donneurs for select using (true);
create policy "ajout public donneurs" on public.donneurs for insert with check (consentement = true);

create policy "lecture publique demandes" on public.demandes for select using (true);
create policy "ajout public demandes" on public.demandes for insert with check (true);
