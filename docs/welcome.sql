-- The email that thanks a new reader. The database sends it through Resend when an account is made.
-- Needs the key of Resend in the Vault of Supabase under the name resend_key (Integrations, Vault, Add new secret). Never write the key into a file.
-- (Switched on on 24 December 2026 as the migration welcome_email. To switch it off: drop trigger welcome_reader on auth.users;)
-- Without the key, or when anything fails, no email leaves and the account is made as usual.
create extension if not exists pg_net with schema extensions;

-- only the moments, no addresses: at most 50 of these emails in 24 hours, so that the 100 a day of the free plan always leave room for new passwords
create table if not exists public.welcome_marks (at timestamptz not null default now());
alter table public.welcome_marks enable row level security;
revoke all on public.welcome_marks from anon, authenticated;

create or replace function public.welcome_reader() returns trigger
language plpgsql security definer set search_path = '' as $fn$
declare k text;
begin
  if coalesce(new.email, '') = '' then return new; end if;
  select decrypted_secret into k from vault.decrypted_secrets where name = 'resend_key';
  if coalesce(k, '') = '' then return new; end if;
  delete from public.welcome_marks where at < now() - interval '1 day';
  if (select count(*) from public.welcome_marks) >= 50 then return new; end if;
  insert into public.welcome_marks default values;
  -- the same address gets it once in 24 hours, also when the account is deleted and made again: Resend drops a repeated Idempotency-Key
  perform net.http_post(
    url := 'https://api.resend.com/emails',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || k, 'Idempotency-Key', 'welcome-' || encode(sha256(convert_to(lower(new.email), 'UTF8')), 'hex')),
    body := jsonb_build_object('from', 'Stochastica <no-reply@mail.learnstochastica.com>', 'to', jsonb_build_array(new.email), 'subject', 'Welcome to Stochastica', 'html', $html$<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="dark"></head><body style="margin:0;padding:0;background:#09090a" bgcolor="#09090a">
<div style="display:none;max-height:0;overflow:hidden">Your account is ready, and your progress is now saved.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#09090a" style="background:#09090a"><tr><td align="center" style="padding:36px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#141416" style="max-width:560px;background:#141416;border:1px solid #2a2a2d;border-radius:16px;font-family:Helvetica,Arial,sans-serif"><tr><td style="padding:34px 32px 30px">
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td><img src="https://learnstochastica.com/favicon-96.png" width="36" height="36" alt="" style="display:block;border-radius:8px"></td><td style="padding-left:12px;font-size:17px;color:#ffffff">Stochastica</td></tr></table>
<h1 style="margin:30px 0 18px;font-size:30px;line-height:1.2;font-weight:300;color:#ffffff">Thank you for joining</h1>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#d6d6d8">Your account is ready. The chapters you finish, your notes and your results are now saved, and you find them on every device where you sign in.</p><p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#d6d6d8">Stochastica is meant to be studied slowly. One chapter understood well is worth more than ten opened.</p><p style="margin:26px 0 28px"><a href="https://learnstochastica.com/level-test" style="display:inline-block;background:#ffffff;color:#09090a;text-decoration:none;font-size:16px;padding:13px 24px;border-radius:99px">Find your level</a></p>
<p style="margin:0 0 14px;font-size:15px;line-height:1.55;color:#a9a9ae"><a href="https://learnstochastica.com/concepts/sums-and-limits" style="color:#f5b83d;text-decoration:none">Start at the beginning</a><br>Chapter 1.1 needs only school algebra.</p><p style="margin:0 0 14px;font-size:15px;line-height:1.55;color:#a9a9ae"><a href="https://learnstochastica.com/paths/" style="color:#f5b83d;text-decoration:none">Choose a path</a><br>The chapters you need for a goal, in order.</p><p style="margin:0 0 14px;font-size:15px;line-height:1.55;color:#a9a9ae"><a href="https://learnstochastica.com/study" style="color:#f5b83d;text-decoration:none">Plan your week</a><br>What to do now, what to repeat, and your notes.</p><p style="margin:26px 0 0;padding-top:20px;border-top:1px solid #2a2a2d;font-size:13px;line-height:1.6;color:#9a9a9f">Found a mistake, or something you did not understand? <a href="https://learnstochastica.com/about#contact" style="color:#f5b83d;text-decoration:none">Write to us</a>. You receive this email once, because an account was opened with this address. If it was not you, write to us and we will delete the account.</p>
</td></tr></table></td></tr></table></body></html>
$html$, 'text', $text$Thank you for joining Stochastica.

Your account is ready. The chapters you finish, your notes and your results are now saved, and you find them on every device where you sign in.

Find your level: https://learnstochastica.com/level-test
Start at the beginning: https://learnstochastica.com/concepts/sums-and-limits
Choose a path: https://learnstochastica.com/paths/
Plan your week: https://learnstochastica.com/study

Found a mistake, or something you did not understand? Write to us: https://learnstochastica.com/about#contact
You receive this email once, because an account was opened with this address. If it was not you, write to us and we will delete the account.
$text$),
    timeout_milliseconds := 8000);
  return new;
exception when others then
  raise warning 'welcome email: %', sqlstate;
  return new;
end $fn$;
revoke all on function public.welcome_reader() from public, anon, authenticated;

drop trigger if exists welcome_reader on auth.users;
create trigger welcome_reader after insert on auth.users for each row execute function public.welcome_reader();
