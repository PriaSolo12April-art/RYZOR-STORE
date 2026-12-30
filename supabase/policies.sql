-- RYZOR STORE — Supabase Row Level Security (RLS) Policies
-- Jalankan setelah schema.sql di Supabase SQL Editor.

alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.product_items enable row level security;
alter table public.orders enable row level security;
alter table public.promotions enable row level security;
alter table public.store_settings enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- Katalog produk & promo aktif dapat dibaca publik
create policy "Public can read active products"
  on public.products for select
  using (is_active = true);

create policy "Public can read product items"
  on public.product_items for select
  using (true);

create policy "Public can read active promotions"
  on public.promotions for select
  using (is_active = true);

-- Pelanggan dapat membuat pesanan baru
create policy "Anyone can create orders"
  on public.orders for insert
  with check (true);

-- Hanya admin terdaftar di admin_users yang dapat mengelola penuh
create policy "Admin manages admin_users"
  on public.admin_users for all
  using (public.is_admin());

create policy "Admin manages products"
  on public.products for all
  using (public.is_admin());

create policy "Admin manages product items"
  on public.product_items for all
  using (public.is_admin());

create policy "Admin manages orders"
  on public.orders for all
  using (public.is_admin());

create policy "Admin manages promotions"
  on public.promotions for all
  using (public.is_admin());

create policy "Admin manages settings"
  on public.store_settings for all
  using (public.is_admin());
