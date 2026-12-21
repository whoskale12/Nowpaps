# PROGRESS — NOWPAPS Next.js Migration

Terakhir diupdate: 21 Des 2026
Project: `~/Documents/palace-web` (legacy static) → `~/Documents/palace-web/next-app` (Next.js 16, App Router, TypeScript, Tailwind v4)
Remote: `https://github.com/whoskale12/Nowpaps.git` (branch `main`)
Sumber referensi: `palaceskateboards.com` (layout, grid, font)

---

## Selesai

### Fase 1–5 (per `MIGRATION_NEXTJS_PLAN.md`)
- [x] Setup project Next.js, tokens, layout global (Header pill, MenuOverlay, Footer)
- [x] CartContext + localStorage (`nowpaps-cart`), halaman `/cart`
- [x] Homepage hero carousel, `/shop`, `/product/[slug]`, `/shops`, `/advice`
- [x] Supabase (products, orders, order_items, RPC checkout), `/admin`, `/admin/orders`
- [x] Checkout transaksional → WhatsApp

### `/advice` (halaman advice)
- `data/advice.json` — 7 item asli dari Instagram `@nowpaps.studios` (5 milik akun + 2 kolaborasi `@romanticizingmysilentdemise`, `@melynws_`), disertai `igUrl` ke postingan aslinya.
- Foto tersimpan lokal di `public/images/advice/ig/ig-post-01..07.jpg` (14K–72K). Tidak ada CDN `cdninstagram.com` eksternal di HTML.
- `AdviceGrid.tsx` — **CSS Masonry** Tailwind: `columns-1 sm:columns-2 lg:columns-3 gap-2.5`, `break-inside-avoid`, `pt-24 px-2.5`, `mb-2.5`. Kartu: `w-full h-auto block` (proporsi asli, tidak ada ruang kosong).
- `pages.css` — `.advice-title` & `.advice-card__name` pakai font lokal **"Neue Helvetica W01"** (`public/fonts/`), 45px / 24px bold, uppercase, `#c4c4c4` / `#ffffff`. Card title: `padding: var(--space-5)`, `margin: 0`.
- Grid responsive: 1 kolom mobile, 2 kolom (≥768px, max 945px), 3 kolom (≥1440px, full-width).
- `AdviceLightbox.tsx` — modal fullsize + caption + link IG (berfungsi).

### Homepage (`HeroCarousel.tsx`)
- Slides **dinamis** dari `advice.json` (6 item pertama), bukan placeholder statis `[NOWPAPS — BAPE]`.
- Foto: `img` lokal dari field `image` di JSON (`hero__img` → `w-full h-full object-cover`).
- Judul `h1` dan tombol `VIEW` mengikuti slide aktif; `href` = `igUrl` (fallback `/advice`).
- Ticker di sisi kiri kini **button interaktif** (`ticker__button`): hover/klik → ganti slide otomatis, arrow keys tetap jalan, autoplay 6s (disediakan `prefers-reduced-motion`).
- `hero.css` — tambahan `.hero__img` (kompatibel dengan `<img>` biasa) & `.ticker__button` (reset border/background, font inherit).

### Favicon
- `favicon.ico` dihapus, diganti `src/app/icon.gif` (animated GIF 3dnp-icon). Metadata icons dirapikan di `layout.tsx`.

### Verifikasi
- `npm run build` ✓
- `npm run lint` ✓ (0 error, 0 warning)
- 7 gambar IG HTTP 200 di `/images/advice/ig/*`
- `/advice` render 7 cards, grid 3 kolom di desktop, masonry tanpa celah

---

## Catatan & Belum Selesai

- **Fase 6** (MIGRATION_NEXTJS_PLAN.md) masih `[ ]`: responsive testing (390/768/1440), a11y audit WCAG AA, production build final, deploy Vercel + domain + env vars.
- **File placeholder lama:** `public/images/advice/post-01..12.jpg` masih ada (dari percobaan awal). Periksa apakah masih direferensikan; jika tidak, sebaiknya dihapus biar repo bersih.
- **Git:** semua perubahan terakhir masih **uncommitted** (lihat `git status`). Belum di-push ke `origin/main`.
- `.env.local` / `.env*` tidak di-commit (by design) — jangan lupa saat deploy.

## Perintah verifikasi cepat
```bash
cd ~/Documents/palace-web/next-app
npm run build && npm run lint
```
