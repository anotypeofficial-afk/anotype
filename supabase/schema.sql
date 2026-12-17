-- ANOTYPE Supabase Schema (Run in Supabase Dashboard -> SQL Editor -> New Query)
-- 1. Invitations / Templates Table
create table if not exists public.invitations (
  id text primary key,
  name text not null,
  tagline text not null default '',
  description text not null default '',
  price integer not null default 799,
  price_display text not null default '₹799',
  extra_version_price integer not null default 299,
  cover_image text not null default '/assets/images/misc/landscape.jpg',
  iframe_url text,
  tags jsonb not null default '[]'::jsonb,
  status text not null default 'live' check (status in ('live', 'coming-soon')),
  featured_rank integer not null default 1,
  created_at timestamptz not null default now()
);

-- 2. WhatsApp Order / Inquiry Click Counter Table
create table if not exists public.whatsapp_leads (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'website',
  theme_id text,
  theme_name text,
  plan_tier text,
  price integer,
  second_copy boolean not null default false,
  couple_names text,
  message text,
  created_at timestamptz not null default now()
);

-- 3. Enable RLS with public read/insert for storefront + admin management
alter table public.invitations enable row level security;
alter table public.whatsapp_leads enable row level security;

create policy "Public read invitations"
  on public.invitations for select using (true);

create policy "Admin write invitations"
  on public.invitations for all using (true) with check (true);

create policy "Public insert leads"
  on public.whatsapp_leads for insert with check (true);

create policy "Admin read leads"
  on public.whatsapp_leads for select using (true);

-- 4. Public Storage Bucket for Invitation Website Cover Images
insert into storage.buckets (id, name, public)
values ('template-images', 'template-images', true)
on conflict (id) do nothing;

create policy "Public view template images"
  on storage.objects for select
  using (bucket_id = 'template-images');

create policy "Upload template images"
  on storage.objects for insert
  with check (bucket_id = 'template-images');

create policy "Update or delete template images"
  on storage.objects for delete
  using (bucket_id = 'template-images');
