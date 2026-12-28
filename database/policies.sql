-- Starter policies for authenticated staff.
-- These policies are intentionally conservative. Extend them with tested
-- geographic scoping and server-side authorization before real deployment.

create or replace function public.current_staff_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where id = auth.uid() and is_active = true
  limit 1;
$$;

create or replace function public.is_active_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active = true
  );
$$;

-- A staff member may read their own profile.
drop policy if exists "staff read own profile" on public.profiles;
create policy "staff read own profile"
on public.profiles for select
to authenticated
using (id = auth.uid());

-- Only active staff can read reports in this starter.
-- Geographic row restrictions must be added before using real multi-unit data.
drop policy if exists "active staff read reports" on public.reports;
create policy "active staff read reports"
on public.reports for select
to authenticated
using (public.is_active_staff());

-- Only ministry inspectors and system administrators can read all inspection rows.
drop policy if exists "authorized staff read inspections" on public.inspections;
create policy "authorized staff read inspections"
on public.inspections for select
to authenticated
using (
  public.current_staff_role() in ('ministry_inspector','system_admin')
  or inspector_id = auth.uid()
);

-- Staff can read status history for reports they are allowed to see.
drop policy if exists "active staff read report history" on public.report_status_history;
create policy "active staff read report history"
on public.report_status_history for select
to authenticated
using (public.is_active_staff());

-- No browser-side insert/update/delete policies are granted here.
-- Add carefully designed RPC/server-side workflows after role and scope rules
-- are finalized. Do not solve authorization by trusting hidden UI controls.
