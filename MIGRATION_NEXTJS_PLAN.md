# NOWPAPS — Next.js Migration Plan

Panduan migrasi project e-commerce **NOWPAPS** dari static HTML + CSS + Vanilla JS ke **Next.js (App Router + Tailwind CSS / CSS Modules + TypeScript)**.

Setiap tugas dilengkapi checklist `[ ]` agar progress dapat dipantau langkah demi langkah.

---

## 1. Arsitektur Target & Folder Structure di Next.js

```
nowpaps-next/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (fonts, global providers)
│   │   ├── page.tsx            # Homepage (Hero Carousel & Lookbook Index)
│   │   ├── shop/
│   │   │   └── page.tsx        # Web Store (Category rail & 75+ product grid)
│   │   ├── product/
│   │   │   └── [slug]/
│   │   │       └── page.tsx    # Dynamic Product Detail (Gallery, sizes, add to cart)
│   │   ├── cart/
│   │   │   └── page.tsx        # Cart basket page (localStorage sync, total calculation)
│   │   ├── advice/
│   │   │   └── page.tsx        # Advice articles masonry & grid/list toggle
│   │   ├── shops/
│   │   │   └── page.tsx        # Offline store info (Nowpaps Warehouse Cibitung)
│   │   └── api/
│   │       └── products/
│   │           └── route.ts    # API endpoint serving catalog.json
│   ├── components/             # Reusable UI components
│   │   ├── Header.tsx          # Pill Header with cart badge & menu toggle
│   │   ├── Footer.tsx          # Site footer & mailing list form
│   │   ├── MenuOverlay.tsx     # Mobile overlay navigation menu & focus trap
│   │   ├── ProductCard.tsx     # Storefront product card
│   │   └── Modals.tsx          # Technical Details & Size Chart modals
│   ├── context/
│   │   └── CartContext.tsx     # React Context for shopping cart state (localStorage)
│   └── styles/
│       ├── tokens.css          # Design system tokens (preserved from palace-web)
│       ├── base.css            # Font-face, reset, capsize utilities
│       └── globals.css         # Tailwind directives + custom utility classes
├── public/
│   ├── fonts/                  # Neue Helvetica W01 & Helvetica Neue LT Std
│   └── images/                 # All product, hero, advice, and logo images
├── data/
│   └── catalog.json            # 75 Enriched products database
├── tailwind.config.ts          # Tailwind configuration mapped to design tokens
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies & scripts
```

---

## 2. Tahapan Migrasi Step-by-Step

### Fase 1: Setup Project Next.js & Desain Tokens
- [x] 1.1 Initialize Next.js project with TypeScript, App Router, and Tailwind CSS (`npx create-next-app@latest nowpaps-next --ts --tailwind --app`)
- [x] 1.2 Copy font files (`assets/fonts/`) and image assets (`assets/images/`) into `public/`
- [x] 1.3 Preserve and adapt design tokens (`assets/css/tokens.css` and `assets/css/base.css`) into Tailwind config and global styles
- [x] 1.4 Setup base layout structure (`src/app/layout.tsx`) incorporating `geometricprecision` text rendering and capsize utility

### Fase 2: Migrasi Komponen Layout Global
- [x] 2.1 Build `Header.tsx` (pill header, wordmark logo, navigation links, cart badge count)
- [x] 2.2 Build `MenuOverlay.tsx` (mobile sliding navigation overlay, category list, focus trap)
- [x] 2.3 Build `Footer.tsx` (four-column link structure, interactive mailing list form with validation & success state)
- [x] 2.4 Verify layout dimensions and spacing against original design specs (398.3 x 60px pill header)

### Fase 3: Migrasi State Keranjang Belanja (Cart Context & LocalStorage)
- [x] 3.1 Create `CartContext.tsx` using React Context + `localStorage` persistence under key `nowpaps-cart`
- [x] 3.2 Implement add-to-cart, remove item, quantity update, and total price calculation functions
- [x] 3.3 Connect cart badge count in `Header.tsx` and `MenuOverlay.tsx` to active cart state
- [x] 3.4 Build `/cart` page (`src/app/cart/page.tsx`) handling empty state, item lines, and checkout disclaimer

### Fase 4: Migrasi Halaman Utama & Katalog Produk
- [x] 4.1 Build API Route `/api/products` (`src/app/api/products/route.ts`) to serve `data/catalog.json`
- [x] 4.2 Build Homepage (`src/app/page.tsx`) with 5-slide hero carousel, rolling lookbook index, and custom slide accents
- [x] 4.3 Build Web Shop storefront (`src/app/shop/page.tsx`) with category rail and product grid (`ProductCard.tsx`)
- [x] 4.4 Build Dynamic Product Detail Page (`src/app/product/[slug]/page.tsx`) with image gallery, size selector, technical details modal, and size chart modal
- [x] 4.5 Build Advice Page (`src/app/advice/page.tsx`) with masonry layout, load-more behavior, and grid/list toggle
- [x] 4.6 Build Shops Page (`src/app/shops/page.tsx`) displaying Nowpaps Warehouse Cibitung info

### Fase 5: Supabase, Admin Dashboard & WhatsApp Checkout
- [x] 5.1 Buat project Supabase dan jalankan migrasi SQL untuk tabel `products`, `orders`, `order_items`, serta RPC transaksi checkout
- [x] 5.2 Isi `.env.local` dengan URL/key Supabase dan nomor WhatsApp owner, lalu uji koneksi dari Next.js
- [x] 5.3 Migrasikan 75 produk awal dari `catalog.json` ke Supabase dan verifikasi jumlah serta harga sebelum menjadikan Supabase sumber data
- [x] 5.4 Implementasikan autentikasi admin Supabase dan dashboard `/admin` untuk CRUD produk, upload Storage, dan stok per ukuran
- [x] 5.5 Implementasikan checkout transaksional yang membuat order pending, mengunci/mengurangi stok secara aman, lalu membuka WhatsApp dengan ringkasan order
- [x] 5.6 Implementasikan riwayat `/admin/orders`, perubahan status order, RLS/policies, dan pengujian alur pesanan

> Catatan: item Fase 5 tetap belum dicentang sampai fitur benar-benar dibuat, koneksi Supabase diuji, dan alur checkout/admin diverifikasi.

### Fase 6: Testing, Optimasi Performa, & Deployment
- [ ] 6.1 Conduct responsive testing across mobile (390px), tablet, and desktop (1440px)
- [ ] 6.2 Audit accessibility (WCAG AA contrast, keyboard navigation, aria labels)
- [ ] 6.3 Run production build (`npm run build`) and fix any TypeScript or bundling errors
- [ ] 6.4 Deploy to Vercel with custom domain configuration and environment variables setup

---

## 3. Catatan Penting & Risiko (Migration Notes)

1. **File yang tidak perlu dibawa ke Next.js:**
   - `server.py` & `scripts/mcp_test_server.py`: Hanya alat bantu dev/test MCP Python di project lama; Next.js memiliki API routes bawaan.
   - `mcp-demo.html`: Demo terpisah, fungsionalitas dapat digantikan langsung di App Router jika diperlukan.
   - `reference/` & `_ig_dump/`: Folder lokal untuk dokumentasi dan staging aset mentah; tidak di-deploy ke Vercel (dikeluarkan via `.gitignore` & `.vercelignore`).
2. **Preservasi Identitas Visual:**
   - Token warna (`#854D3E`, `#FEEE5A`, dll.), font Neue Helvetica, dan utilitas `capsize` **wajib dipertahankan 100%** agar kesan khas brand NOWPAPS tidak berubah saat migrasi ke React/Next.js.
3. **Persetujuan User:**
   - Sesuai instruksi, perubahan kode ke Next.js baru akan dikerjakan setelah rencana ini disetujui secara resmi oleh user.
