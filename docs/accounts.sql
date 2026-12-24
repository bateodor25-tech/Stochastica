-- Stochastica: one row of progress per reader. Run once in the Supabase SQL editor.
-- (The limit for one reader was 200 KB until 24 December 2026, migration progress_up_to_1_mb.)
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 1000000),
  updated_at timestamptz not null default now()
);

-- Each reader can see and change only their own row. Without these lines anyone could read everything.
alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;

drop policy if exists "read own progress"   on public.progress;
drop policy if exists "create own progress" on public.progress;
drop policy if exists "change own progress" on public.progress;
create policy "read own progress"   on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "create own progress" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "change own progress" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- "Delete my account": removes the caller and, through the reference above, their progress.
create or replace function public.delete_me() returns void
language sql security definer set search_path = '' as
$$ delete from auth.users where id = auth.uid(); $$;
revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;
