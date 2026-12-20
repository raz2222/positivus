-- PROPOSED, NOT APPLIED. Written 2026-12-20 by the ship-safe audit, in a
-- session with no database access. Read it, run it in the Supabase SQL editor
-- for project felofczxiuouojpzcytq, then run the checks at the bottom: a
-- migration that did nothing still reports success.
--
-- Why: `anon` may INSERT into `leads` and `newsletter_subscribers`, and the
-- publishable key that grants it ships in the browser bundle. The honeypot and
-- the maxLength on the inputs stop a careless bot, not a script posting
-- straight to /rest/v1/leads. Today nothing limits how many rows that script
-- can write, or how large each one is. The limit has to live here.
--
-- A refused insert raises; the site already sends the visitor to /thank-you
-- whatever the insert returns (src/lib/leads.ts), so a refusal still looks
-- like success. An error is a hint, a success is not.
--
-- Column names are taken from src/lib/leads.ts and src/lib/admin.ts. If the
-- live tables differ, adjust before running.

begin;

-- 1. Size limits. NOT VALID: existing rows are left alone, new rows are checked.
alter table public.leads
  add constraint leads_name_len      check (char_length(name)      <= 120)  not valid,
  add constraint leads_email_len     check (char_length(email)     <= 254)  not valid,
  add constraint leads_phone_len     check (char_length(phone)     <= 40)   not valid,
  add constraint leads_message_len   check (char_length(message)   <= 4000) not valid,
  add constraint leads_intent_len    check (char_length(intent)    <= 40)   not valid,
  add constraint leads_best_time_len check (char_length(best_time) <= 120)  not valid,
  add constraint leads_page_path_len check (char_length(page_path) <= 500)  not valid,
  add constraint leads_referrer_len  check (char_length(referrer)  <= 1000) not valid,
  add constraint leads_ua_len        check (char_length(user_agent) <= 500) not valid,
  add constraint leads_estimate_input_size
    check (estimate_input is null or pg_column_size(estimate_input) <= 4000) not valid;

alter table public.newsletter_subscribers
  add constraint newsletter_email_len  check (char_length(email)  <= 254) not valid,
  add constraint newsletter_locale_len check (char_length(locale) <= 10)  not valid;

-- 2. Rate limits, for the anonymous role only. The service key and the
--    dashboard pass untouched.
--    leads: 3 a day per email, 3 a day per phone (a real person sends twice,
--    not four times), 30 an hour in total (a demo has no real queue to lose).
--    newsletter: 20 an hour in total (a repeat address is already refused by
--    its unique index).
create or replace function public.throttle_lead_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.role() is distinct from 'anon' then
    return new;
  end if;

  if new.email is not null and (
    select count(*) from public.leads
    where lower(email) = lower(new.email) and created_at > now() - interval '1 day'
  ) >= 3 then
    raise exception 'lead_rate_limited' using errcode = 'P0001';
  end if;

  if new.phone is not null and (
    select count(*) from public.leads
    where phone = new.phone and created_at > now() - interval '1 day'
  ) >= 3 then
    raise exception 'lead_rate_limited' using errcode = 'P0001';
  end if;

  if (select count(*) from public.leads where created_at > now() - interval '1 hour') >= 30 then
    raise exception 'lead_rate_limited' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists throttle_lead_insert on public.leads;
create trigger throttle_lead_insert
  before insert on public.leads
  for each row execute function public.throttle_lead_insert();

create or replace function public.throttle_newsletter_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.role() is distinct from 'anon' then
    return new;
  end if;

  if (select count(*) from public.newsletter_subscribers
      where created_at > now() - interval '1 hour') >= 20 then
    raise exception 'subscribe_rate_limited' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists throttle_newsletter_insert on public.newsletter_subscribers;
create trigger throttle_newsletter_insert
  before insert on public.newsletter_subscribers
  for each row execute function public.throttle_newsletter_insert();

-- Indexes so the counts stay cheap.
create index if not exists leads_email_created_idx on public.leads (lower(email), created_at);
create index if not exists leads_phone_created_idx on public.leads (phone, created_at);
create index if not exists leads_created_idx on public.leads (created_at);
create index if not exists newsletter_created_idx on public.newsletter_subscribers (created_at);

-- 3. Trigger functions must not answer at /rest/v1/rpc/<name>. Revoke from
--    PUBLIC as well: Postgres grants EXECUTE to PUBLIC on every new function
--    and anon inherits it, so revoking from anon alone changes nothing.
--    Firing a trigger does not consult EXECUTE.
revoke all on function public.throttle_lead_insert()       from public, anon, authenticated;
revoke all on function public.throttle_newsletter_insert() from public, anon, authenticated;

-- 4. Admin password guessing. The admin_* functions are anon-executable by
--    design and bcrypt is the only brake: about ten guesses a second. Against
--    the four-digit password the README says it shipped with, that is minutes.
--    Against a long random passphrase it is never. So the fix is the password,
--    not a lockout: a counter written inside the same function would be rolled
--    back by the RAISE that rejects the guess, so it would count nothing.
--    Run this once, by hand, with your own values (not in this file):
--      select public.admin_change_password('<current>', '<20+ random characters>');

commit;

-- Checks. Each should return the value in the comment.
-- select has_function_privilege('anon', 'public.throttle_lead_insert()', 'execute');        -- false
-- select has_function_privilege('anon', 'public.throttle_newsletter_insert()', 'execute');  -- false
-- select tgname from pg_trigger where tgrelid in ('public.leads'::regclass, 'public.newsletter_subscribers'::regclass) and not tgisinternal;
--   -- throttle_lead_insert, throttle_newsletter_insert
-- Then, as anon (in a transaction you roll back): a fourth insert from one
-- email within a day must fail with lead_rate_limited.
