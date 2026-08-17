-- BGC Flea — schema, RLS policies, and storage bucket.
-- Paste this whole file into the Supabase SQL editor and run it once.

create extension if not exists pgcrypto;

-- ─────────────────────────────────────────────────────────────────────────
-- Tables
-- ─────────────────────────────────────────────────────────────────────────

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null,
  condition text,
  price integer,
  is_free boolean not null default false,
  neighbourhood text not null,
  images text[] not null default '{}',
  seller_name text not null,
  seller_email text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.interests (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  buyer_email text not null,
  message text,
  created_at timestamptz not null default now()
);

create index if not exists listings_created_at_idx on public.listings (created_at desc);
create index if not exists interests_listing_id_idx on public.interests (listing_id);

-- ─────────────────────────────────────────────────────────────────────────
-- Row Level Security
-- ─────────────────────────────────────────────────────────────────────────

alter table public.listings enable row level security;
alter table public.interests enable row level security;

-- listings: anyone can read, anyone can post a new listing. No update/delete.
create policy "listings are publicly readable"
  on public.listings for select
  to anon, authenticated
  using (true);

create policy "anyone can create a listing"
  on public.listings for insert
  to anon, authenticated
  with check (true);

-- interests: write-only. Nobody can read them back through the API —
-- the seller only ever finds out via the email that the server action sends.
create policy "anyone can express interest"
  on public.interests for insert
  to anon, authenticated
  with check (true);

-- ─────────────────────────────────────────────────────────────────────────
-- Storage — public "listing-images" bucket
-- ─────────────────────────────────────────────────────────────────────────

insert into storage.buckets (id, name, public)
values ('listing-images', 'listing-images', true)
on conflict (id) do nothing;

create policy "listing images are publicly readable"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'listing-images');

create policy "anyone can upload listing images"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'listing-images');
