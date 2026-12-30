-- RYZOR STORE — Supabase PostgreSQL Schema
-- Jalankan file ini di Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'admin' check (role in ('superadmin', 'admin', 'staff')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null default 'Game',
  description text,
  accent text default '#8c5cf6',
  art text,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.product_items (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  label text not null,
  cost_price integer not null default 0 check (cost_price >= 0),
  price integer not null check (price >= 0),
  sort_order integer not null default 0
);

create table if not exists public.orders (
  id text primary key,
  user_id text not null,
  zone_id text,
  nickname text,
  product_name text not null,
  nominal text not null,
  cost_price integer not null default 0,
  price integer not null check (price >= 0),
  promo_code text,
  discount_amount integer not null default 0,
  payment_method text not null,
  whatsapp text not null,
  status text not null default 'Menunggu konfirmasi',
  created_at timestamptz not null default now()
);

create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  title text not null,
  discount text not null,
  starts_at date,
  ends_at date,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.store_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
