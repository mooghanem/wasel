-- WASEL prototype schema.
-- Use synthetic records only. Do not add real national ID numbers.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in (
    'unit_supervisor',
    'governorate_supervisor',
    'ministry_inspector',
    'system_admin'
  )),
  governorate text,
  local_unit text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  category text not null,
  description text not null,
  governorate text,
  local_unit text,
  latitude double precision,
  longitude double precision,
  status text not null default 'submitted' check (status in (
    'submitted',
    'under_review',
    'inspection_assigned',
    'in_progress',
    'resolved',
    'rejected'
  )),
  priority text not null default 'normal' check (priority in ('normal','urgent')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inspections (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  inspector_id uuid not null references public.profiles(id),
  findings text not null,
  outcome text not null check (outcome in ('verified','not_verified','more_information_needed')),
  inspected_at timestamptz not null default now()
);

create table if not exists public.report_status_history (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  changed_by uuid references public.profiles(id),
  old_status text,
  new_status text not null,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists reports_created_at_idx on public.reports(created_at desc);
create index if not exists reports_status_idx on public.reports(status);
create index if not exists reports_governorate_idx on public.reports(governorate);
create index if not exists inspections_report_id_idx on public.inspections(report_id);

alter table public.profiles enable row level security;
alter table public.reports enable row level security;
alter table public.inspections enable row level security;
alter table public.report_status_history enable row level security;
