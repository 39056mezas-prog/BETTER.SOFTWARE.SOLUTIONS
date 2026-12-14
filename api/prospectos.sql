-- CRM table for leads from the website chat (Papelito). Run once in Supabase > SQL editor.
-- The site writes through /api/lead with the service key (bypasses RLS).
-- RLS is on with no public policies, so the anon/public key can't read or write it.
create extension if not exists pgcrypto;

create table if not exists public.prospectos (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 80),
  whatsapp    text check (char_length(whatsapp) <= 30),
  email       text check (char_length(email) <= 120),
  business    text check (char_length(business) <= 120),
  paper_today text check (char_length(paper_today) <= 300),
  question    text check (char_length(question) <= 1000),
  transcript  jsonb not null default '[]'::jsonb,
  status      text not null default 'Nuevo'
              check (status in ('Nuevo', 'Contactado', 'Cotizado', 'Ganado', 'Perdido')),
  notes       text,
  lang        text not null default 'es' check (lang in ('es', 'en')),
  page        text,
  constraint prospectos_contact check (whatsapp is not null or email is not null)
);

create index if not exists prospectos_created_at_idx on public.prospectos (created_at desc);
create index if not exists prospectos_status_idx on public.prospectos (status);

alter table public.prospectos enable row level security;
-- No policies on purpose. Add a policy for your sales/admin role when the CRM screen is built.
revoke all on public.prospectos from anon, authenticated;
