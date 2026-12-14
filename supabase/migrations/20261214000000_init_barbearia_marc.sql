-- Barbearia Marc - Supabase Schema & RLS Policies
-- Strictly adheres to Supabase security best practices:
-- 1. RLS enabled on every table in public schema
-- 2. Explicit GRANTs for anon/authenticated
-- 3. Uses `TO authenticated` / `TO anon` (never deprecated auth.role())
-- 4. Ownership enforced via `(select auth.uid()) = user_id`
-- 5. UPDATE policies enforce both USING and WITH CHECK

create extension if not exists "pgcrypto";

-- 1. Barbers catalog (publicly readable)
create table if not exists public.barbers (
  id text primary key,
  name text not null,
  role text not null,
  bio text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.barbers enable row level security;
grant select on public.barbers to anon, authenticated;

create policy "Barbers are publicly readable"
  on public.barbers for select
  to anon, authenticated
  using (active = true);

-- 2. Services catalog (publicly readable)
create table if not exists public.services (
  id text primary key,
  name text not null,
  category text not null,
  duration_minutes integer not null check (duration_minutes > 0),
  price_cents integer not null check (price_cents >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.services enable row level security;
grant select on public.services to anon, authenticated;

create policy "Services are publicly readable"
  on public.services for select
  to anon, authenticated
  using (active = true);

-- 3. Appointments (clientes autenticados gerenciam os seus; agendamento rápido autenticado ou anônimo controlado)
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  client_name text not null check (char_length(trim(client_name)) >= 2 and char_length(client_name) <= 120),
  client_phone text not null check (char_length(trim(client_phone)) >= 8 and char_length(client_phone) <= 30),
  service_id text not null references public.services(id) on delete restrict,
  barber_id text references public.barbers(id) on delete set null,
  appointment_date date not null,
  appointment_time text not null check (appointment_time ~ '^\d{2}:\d{2}$'),
  notes text check (notes is null or char_length(notes) <= 500),
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled', 'completed')),
  created_at timestamptz not null default now()
);

create index if not exists appointments_user_id_idx on public.appointments(user_id);
create index if not exists appointments_date_idx on public.appointments(appointment_date, appointment_time);

alter table public.appointments enable row level security;
grant select, insert, update on public.appointments to authenticated;
grant insert on public.appointments to anon;

-- Authenticated users can view only their own appointments
create policy "Users can view their own appointments"
  on public.appointments for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Authenticated users can create appointments tied to their own auth.uid()
create policy "Authenticated users can create own appointments"
  on public.appointments for insert
  to authenticated
  with check ((select auth.uid()) = user_id and status = 'confirmed');

-- Anonymous quick-booking insert (cannot set user_id or non-confirmed status)
create policy "Guests can request an appointment"
  on public.appointments for insert
  to anon
  with check (user_id is null and status = 'confirmed');

-- Authenticated users can only cancel their own appointments
create policy "Users can update their own appointments"
  on public.appointments for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id and status in ('confirmed', 'cancelled'));

-- 4. Contact / Feedback messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null check (char_length(trim(name)) >= 2 and char_length(name) <= 120),
  phone text not null check (char_length(trim(phone)) >= 8 and char_length(phone) <= 30),
  message text not null check (char_length(trim(message)) >= 5 and char_length(message) <= 1000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
grant insert on public.contact_messages to anon, authenticated;

create policy "Guests can submit contact messages"
  on public.contact_messages for insert
  to anon
  with check (user_id is null);

create policy "Authenticated users can submit contact messages"
  on public.contact_messages for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- Seed initial barbers
insert into public.barbers (id, name, role, bio)
values
  ('joao-paulo', 'João Paulo Caetano', 'Barbeiro Sênior & Visagismo', 'Especialista em cortes na tesoura, degradês limpos e alinhamento de barba com toalha quente.'),
  ('pedro', 'Pedro', 'Barbeiro & Especialista em Estilo Urbano', 'Referência em transições suaves, acabamentos na navalha e tratamentos capilares.')
on conflict (id) do nothing;

-- Seed core services
insert into public.services (id, name, category, duration_minutes, price_cents)
values
  ('cabelo', 'Cabelo', 'Cortes & Acabamento', 50, 5000),
  ('corte-1-pente', 'Corte (1 pente ou raspado)', 'Cortes & Acabamento', 30, 3500),
  ('pezinho', 'Pezinho', 'Cortes & Acabamento', 15, 2000),
  ('sobrancelha', 'Sobrancelha', 'Cortes & Acabamento', 15, 1500),
  ('barba-zerada', 'Barba zerada (simples)', 'Barba', 30, 3500),
  ('barba-toalha-quente', 'Barba com toalha quente', 'Barba', 50, 4500),
  ('barba-pezinho', 'Barba e pezinho', 'Barba', 40, 5500),
  ('barba-pigmentacao', 'Barba + pigmentação', 'Barba', 45, 6000),
  ('cabelo-raspado-barba', 'Cabelo raspado + Barba', 'Combos', 60, 6000),
  ('cabelo-sobrancelha', 'Cabelo + sobrancelha', 'Combos', 50, 6000),
  ('cabelo-barba', 'Cabelo + Barba', 'Combos', 50, 7000),
  ('cabelo-barba-sobrancelha', 'Cabelo + Barba + Sobrancelha', 'Combos', 50, 8000),
  ('cabelo-barba-pigmentacao', 'Cabelo + Barba + Pigmentação', 'Combos', 50, 8000),
  ('cabelo-barba-botox', 'Cabelo + Barba + Botox', 'Combos', 60, 14500),
  ('cabelo-barba-progressiva', 'Cabelo + Barba + Progressiva', 'Combos', 60, 17500),
  ('relaxamento-capilar', 'Relaxamento capilar', 'Tratamentos & Química', 30, 2500),
  ('pigmentacao', 'Pigmentação', 'Tratamentos & Química', 30, 3000),
  ('corte-pigmentacao', 'Corte + pigmentação', 'Tratamentos & Química', 50, 6000),
  ('corte-relaxamento', 'Corte + Relaxamento', 'Tratamentos & Química', 60, 6500),
  ('botox-capilar', 'Botox capilar', 'Tratamentos & Química', 40, 8000),
  ('botox-corte', 'Botox + corte', 'Tratamentos & Química', 60, 12000),
  ('progressiva', 'Progressiva', 'Tratamentos & Química', 45, 11000),
  ('progressiva-corte', 'Progressiva + corte', 'Tratamentos & Química', 60, 15000),
  ('luzes', 'Luzes (a partir)', 'Tratamentos & Química', 120, 10000),
  ('luzes-corte', 'Luzes + corte', 'Tratamentos & Química', 150, 15000),
  ('platinado', 'Platinado (a partir)', 'Tratamentos & Química', 120, 18000),
  ('platinado-corte', 'Platinado + corte', 'Tratamentos & Química', 150, 23000),
  ('depilacao-nariz', 'Depilação de nariz (cera)', 'Depilação (Cera)', 30, 1500),
  ('depilacao-orelha', 'Depilação de orelha (cera)', 'Depilação (Cera)', 30, 1500),
  ('depilacao-facial', 'Depilação facial completa (cera)', 'Depilação (Cera)', 30, 3000)
on conflict (id) do nothing;
