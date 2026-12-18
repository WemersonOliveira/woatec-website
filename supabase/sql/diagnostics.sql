begin;
create table public.woatec_diagnostics (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null check (length(trim(name)) between 2 and 120),
  company text not null check (length(trim(company)) between 1 and 160),
  email text not null check (length(email)<=254 and position('@' in email)>1),
  whatsapp text not null check (whatsapp ~ '^[0-9]{10,15}$'),
  channels text not null check (length(trim(channels)) between 1 and 1200),
  segment text not null, operation text not null,
  resources text[] not null check (cardinality(resources) between 1 and 11),
  priorities text[] not null check (cardinality(priorities) between 1 and 7),
  timeline text not null, meeting text not null, plan text,
  privacy_acknowledged boolean not null check (privacy_acknowledged),
  privacy_notice_version date not null
);
alter table public.woatec_diagnostics enable row level security;
revoke all on public.woatec_diagnostics from public, anon, authenticated;
grant insert, select on public.woatec_diagnostics to service_role;
create index woatec_diagnostics_created on public.woatec_diagnostics(created_at desc);
commit;
