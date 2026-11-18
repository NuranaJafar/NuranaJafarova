-- Run in Supabase SQL Editor. Public visitor reviews, immediately visible.
-- Spam mitigation must also be configured at the edge (Cloudflare Turnstile / rate limits).
create table if not exists public.portfolio_reviews (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(btrim(name)) between 2 and 48),
 message text not null check (char_length(btrim(message)) between 5 and 400),
 rating integer not null check (rating between 1 and 5),
 created_at timestamptz not null default now()
);
alter table public.portfolio_reviews enable row level security;
revoke all on public.portfolio_reviews from anon, authenticated;
grant select, insert on public.portfolio_reviews to anon, authenticated;
drop policy if exists "Anyone can read public reviews" on public.portfolio_reviews;
create policy "Anyone can read public reviews" on public.portfolio_reviews for select to anon, authenticated using (true);
drop policy if exists "Anyone can submit reviews" on public.portfolio_reviews;
create policy "Anyone can submit reviews" on public.portfolio_reviews for insert to anon, authenticated with check (char_length(btrim(name)) between 2 and 48 and char_length(btrim(message)) between 5 and 400 and rating between 1 and 5);
-- No public update/delete policy.
