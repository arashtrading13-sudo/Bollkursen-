-- Bockar per konto. Kör en gång i Supabase (SQL Editor).
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  done jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

create policy "egen rad: läsa"   on public.progress for select using (auth.uid() = user_id);
create policy "egen rad: skapa"  on public.progress for insert with check (auth.uid() = user_id);
create policy "egen rad: ändra"  on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
