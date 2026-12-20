-- PAK AWAN DRY CLEANS: initial manager dashboard schema
-- Run this script in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  total_amount numeric(12,2) not null default 0 check (total_amount >= 0),
  status text not null default 'received'
    check (status in ('received','processing','ready','delivered','cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null unique,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.customers enable row level security;

-- Authenticated manager accounts can access dashboard data.
create policy "Managers can read orders"
  on public.orders for select to authenticated using (true);
create policy "Managers can insert orders"
  on public.orders for insert to authenticated with check (true);
create policy "Managers can update orders"
  on public.orders for update to authenticated using (true) with check (true);
create policy "Managers can read customers"
  on public.customers for select to authenticated using (true);
create policy "Managers can manage customers"
  on public.customers for all to authenticated using (true) with check (true);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);
