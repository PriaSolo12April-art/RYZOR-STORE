# RYZOR STORE

Website top up game & layanan digital dengan struktur modular, panel admin terpisah, dan dukungan integrasi Supabase.

## Struktur Folder
- `index.html` — Halaman utama storefront RYZOR STORE
- `admin/` — Panel admin (`index.html`, `dashboard.html`, `products.html`, `orders.html`, `transactions.html`, `promotions.html`, `reports.html`)
- `assets/` — Logo (`logo-ryzor.webp`), favicon (`favicon.png`), banner (`banners/`), dan kartu game (`game-cards/`)
- `css/` — Stylesheet storefront (`style.css`) dan panel admin (`admin.css`)
- `js/` — Modul JavaScript (`supabase.js`, `auth.js`, `products.js`, `orders.js`, `notifications.js`, `reports.js`)
- `supabase/` — Skema database (`schema.sql`) dan RLS policies (`policies.sql`)

## Cara Menjalankan
1. Jalankan server lokal di folder `RYZOR-STORE`:
   ```bash
   python -m http.server 8001 -d RYZOR-STORE
   ```
2. Buka `http://localhost:8001` untuk storefront, atau `http://localhost:8001/admin/index.html` untuk panel admin.

## Menghubungkan ke Supabase
1. Jalankan `supabase/schema.sql` lalu `supabase/policies.sql` di **Supabase SQL Editor**.
2. Isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di `js/supabase.js`.
3. Sebelum kredensial diisi, aplikasi otomatis berjalan menggunakan `localStorage` browser sebagai mode lokal/demo.
