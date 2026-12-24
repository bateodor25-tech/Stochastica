-- The contact form. Run once (done on 23 December 2026 as the migration contact_messages). Read the messages in the dashboard: Table Editor, messages.
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  topic text not null check (char_length(topic) <= 40),
  name text not null default '' check (char_length(name) <= 80),
  email text not null default '' check (char_length(email) <= 200),
  body text not null check (char_length(body) between 5 and 4000),
  page text not null default '' check (char_length(page) <= 200)
);
-- nobody can read or write the table from the site; the only door is the function below
alter table public.messages enable row level security;
revoke all on public.messages from anon, authenticated;

-- At most five messages an hour from one sender and 300 from everybody together; the same text twice in a day is kept once.
-- (Changed on 24 December 2026, migration contact_limit_per_sender.) The network address is not stored, only a scrambled mark of it, made with a
-- secret that changes every day. Marks older than an hour go when the next message arrives. Without an address only the limit for everybody counts.
create table if not exists public.message_marks (at timestamptz not null default now(), mark text not null);
alter table public.message_marks enable row level security;
revoke all on public.message_marks from anon, authenticated;
create table if not exists public.message_salt (day date primary key, salt text not null);
alter table public.message_salt enable row level security;
revoke all on public.message_salt from anon, authenticated;

create or replace function public.send_message(p_topic text, p_name text, p_email text, p_body text, p_page text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare h jsonb := nullif(current_setting('request.headers', true), '')::jsonb; ip text; m text; s text;
begin
  if char_length(trim(coalesce(p_body,''))) < 5 then raise exception 'too short' using errcode = '22023'; end if;
  if exists (select 1 from public.messages where at > now() - interval '1 day' and body = left(trim(p_body), 4000)) then return true; end if;
  delete from public.message_marks where at < now() - interval '1 hour';
  delete from public.message_salt where day < current_date;
  if (select count(*) from public.messages where at > now() - interval '1 hour') >= 300 then raise exception 'too many' using errcode = '54000'; end if;
  ip := coalesce(nullif(h->>'cf-connecting-ip', ''), nullif(trim(split_part(coalesce(h->>'x-forwarded-for', ''), ',', 1)), ''));
  if ip is not null then
    insert into public.message_salt values (current_date, gen_random_uuid()::text) on conflict (day) do nothing;
    select salt into s from public.message_salt where day = current_date;
    m := encode(sha256(convert_to(s || ip, 'UTF8')), 'hex');
    if (select count(*) from public.message_marks where mark = m) >= 5 then raise exception 'too many' using errcode = '54000'; end if;
    insert into public.message_marks (mark) values (m);
  end if;
  insert into public.messages (topic, name, email, body, page)
  values (left(trim(coalesce(p_topic,'')), 40), left(trim(coalesce(p_name,'')), 80), left(trim(coalesce(p_email,'')), 200), left(trim(p_body), 4000), left(trim(coalesce(p_page,'')), 200));
  return true;
end $$;
revoke all on function public.send_message(text,text,text,text,text) from public;
grant execute on function public.send_message(text,text,text,text,text) to anon, authenticated;
