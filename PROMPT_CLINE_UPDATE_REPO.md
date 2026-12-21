# Prompt Cline — Commit & Push Progress NOWPAPS ke GitHub

Copy prompt di bawah ini ke Cline:

---

Kamu bekerja di repo `~/Documents/palace-web` (remote: `https://github.com/whoskale12/Nowpaps.git`, branch `main`). Semua perubahan migrasi Next.js terakhir masih uncommitted. Tugasmu: review, commit, dan push dengan rapi.

## Konteks perubahan yang harus masuk commit

1. **Halaman `/advice`** (`next-app/src/app/advice/`, `next-app/data/advice.json`, `next-app/src/app/pages.css`):
   - Grid diganti jadi CSS Masonry Tailwind (`columns-1 sm:columns-2 lg:columns-3 gap-2.5`, `break-inside-avoid`, `pt-24 px-2.5`).
   - `advice.json` berisi 7 item asli dari Instagram `@nowpaps.studios` (termasuk 2 kolaborasi) dengan `igUrl` ke postingan aslinya.
   - Foto baru di `next-app/public/images/advice/ig/ig-post-01..07.jpg` — wajib di-commit (jangan sampai kena .gitignore).
   - Font judul & card title samakan dengan `palaceskateboards.com/advice`: "Neue Helvetica W01" lokal dari `public/fonts/`, 45px/24px bold uppercase, warna `#c4c4c4` / `#ffffff`.
   - Komponen baru: `AdviceLightbox.tsx` (modal fullsize).

2. **Homepage hero** (`next-app/src/components/HeroCarousel.tsx`, `next-app/src/app/hero.css`):
   - Slides sekarang dinamis dari `advice.json` (6 item pertama), bukan placeholder statis.
   - Ticker kiri jadi button interaktif (klik/hover ganti slide), arrow keys & autoplay 6s tetap jalan.
   - `hero.css`: tambah `.hero__img` dan `.ticker__button`.

3. **Favicon** (`next-app/src/app/`):
   - `favicon.ico` dihapus, diganti `src/app/icon.gif` (animated). Pastikan deletion ter-commit.

4. **Catatan progress**:
   - File baru `PROGRESS.md` di root repo — catatan status migrasi (fase selesai, yang belum, perintah verifikasi). Commit juga, dan update bagian "Terakhir diupdate" kalau perlu.

5. **Perubahan lain yang sudah ada sebelumnya** (`git status` akan menunjukkan): `src/app/product/[slug]/ProductDetail.tsx`, `src/app/product/[slug]/page.tsx`, `src/app/layout.tsx` — ikutkan dalam commit terpisah atau satu commit, terserah, tapi jangan tertinggal.

## Langkah yang harus dilakukan

1. `cd ~/Documents/palace-web && git status` dan `git diff --stat` — inventarisasi semua perubahan. Baca `PROGRESS.md` untuk konteks.
2. Hapus file placeholder `next-app/public/images/advice/post-01..12.jpg` dari commit jika tidak direferensikan kode manapun (cek dulu dengan grep `post-0` di `src/` dan `data/`). Kalau masih dipakai, biarkan.
3. JANGAN commit: `.env*`, `node_modules`, `.next`, `reference/`, `_ig_dump/`.
4. Stage semua perubahan relevan (termasuk file baru `PROGRESS.md`, `AdviceLightbox.tsx`, `icon.gif`, dan folder `public/images/advice/ig/`).
5. Commit dengan pesan konvensional, contoh:

   ```
   feat: dynamic advice grid & hero from IG posts, Palace-style masonry

   - /advice: CSS masonry (1/2/3 kolom), 7 foto asli @nowpaps.studios lokal
   - advice.json: title/date/caption/igUrl per postingan IG
   - Neue Helvetica W01 untuk judul & card title (match Palace)
   - HeroCarousel: slides dinamis dari advice.json, ticker interaktif
   - favicon: ganti ke animated icon.gif
   - PROGRESS.md: catatan status migrasi
   ```

6. `npm run build && npm run lint` di `next-app/` — harus 0 error 0 warning SEBELUM push. Kalau gagal, perbaiki dulu, jangan push hasil yang merah.
7. `git push origin main`.
8. Laporkan hasil: commit hash, file yang masuk, dan link verifikasi bahwa push sukses (`git log origin/main -1`).

## Aturan penting

- Jangan mengubah logika kode kecuali build/lint gagal.
- Jangan pakai `git push --force`.
- Kalau ada conflict dengan remote, stop dan tanya saya.
