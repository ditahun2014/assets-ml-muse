# DawnVault — Arsip Asset MLBB Fan-Made (Prototipe)

Website statis untuk mencari dan mengunduh asset Mobile Legends: battle emote,
avatar border, hero portrait, splash art, skill icon, dan rank icon.

**Status: prototipe.** Katalog saat ini berisi **24 asset contoh orisinal**
(gambar SVG abstrak/ikonik buatan sendiri, bukan asset resmi Moonton), masing-masing
diberi badge **“Contoh”** dan benar-benar bisa diunduh untuk mengetes alur situs.
Belum ada repo GitHub dan belum di-deploy.

## Menjalankan

```bash
npm install
npm run dev      # pengembangan lokal
npm run build    # build statis ke dist/
npm run preview  # pratinjau hasil build
```

Desain: Swiss style background hitam mengikuti bahasa visual
<https://prankchatml-blog.pages.dev/> — hitam pekat `#000`, panel `#111`, rule
1px `#2a2a2a`, heading sans bold uppercase tracking rapat, semua teks lain
monospace, satu aksen biru `#5b9cf0`, label section mono uppercase + rule,
tombol solid `#ededed`/ghost, chip pill. Nilai acuan terukur, estimasi, dan
deviasi yang disengaja (grid galeri + thumbnail, mobile adaptasi) dicatat di
`INSPECTION.md`. Token visual terpusat di `:root` pada `src/styles/global.css`.

Teknologi: Astro statis, CSS efisien yang di-inline saat build, JavaScript vanilla
kecil untuk interaksi, tanpa library eksternal, tanpa webfont, tanpa gambar eksternal.
Font memakai font sistem demi kecepatan.

## Fitur yang sudah jalan

- Beranda: hero H1 uppercase + pencarian, statistik katalog, panel vault, kategori sebagai baris rule-separated, asset terbaru, galeri utama.
- Galeri: live search berperingkat (nama diawali kata kunci paling atas, lalu kata yang
  diawali kata kunci, lalu yang sekadar mengandung, terakhir yang cocok lewat hero/tag),
  filter kategori, filter hero, urutan terbaru/nama A–Z, toggle hanya favorit,
  hitungan hasil, dan empty state dengan tombol reset.
- Kartu asset: thumbnail rasio terkunci per kategori (emote/border/skill/rank 1:1,
  portrait 3:4, splash 16:9; di grid campuran area pratinjau seragam dengan
  `object-fit: contain` di atas checkerboard transparansi), badge Contoh, judul
  ellipsis, tombol favorit, unduh cepat, dan tautan detail.
- Modal pratinjau: gambar besar, toggle latar transparan/gelap/terang, metadata
  lengkap, unduh file, salin tautan detail, favorit; tutup via tombol, Esc, atau klik latar.
- Halaman detail statis `/asset/[slug]/` dengan pratinjau, toggle latar, metadata,
  unduh, salin tautan, favorit, dan asset terkait sekategori.
- Halaman kategori `/kategori/[slug]/`, halaman `/favorit/` (localStorage),
  halaman `/tentang/` (fan-made, takedown), 404, `sitemap.xml`, dan `robots.txt`.
- Tombol **“Unduh hasil filter (.zip)”**: membuat ZIP (store method + CRC32, tanpa
  library) berisi file asset yang sedang terfilter, terkelompok per folder kategori.
- Script importer katalog (lihat di bawah).

## Struktur folder

```
src/
  data/
    site.ts        <- placeholder terpusat: nama, domain, email takedown
    assets.ts      <- katalog asset (metadata terpusat)
  layouts/         <- Layout.astro (header, footer, modal, toast)
  components/      <- AssetCard, Gallery, Icon (SVG)
  pages/           <- beranda, kategori/[slug], asset/[slug], favorit, tentang, 404
  scripts/app.js   <- semua interaksi (vanilla JS)
  styles/global.css
public/
  assets/sample/   <- 24 file SVG contoh orisinal yang bisa diunduh
  favicon.svg
scripts/
  generate-samples.mjs  <- membuat ulang asset contoh + katalog
  import-assets.mjs     <- memindai pack asli menjadi katalog JSON untuk direview
assets-src/        <- tempat menaruh pack asset asli (per folder kategori)
INSPECTION.md      <- catatan inspeksi acuan visual + deviasi
```

## Mengganti asset contoh dengan pack asli

1. Taruh file pack ke folder per kategori (PNG/WebP/JPG/SVG):

   ```
   assets-src/
     battle-emote/
     avatar-border/
     hero-portrait/
     splash-art/
     skill-icon/
     rank-icon/
   ```

   Nama file yang rapi membantu, mis. `emote-senyum-bintang.png` menjadi
   nama katalog “Emote Senyum Bintang”.

2. Jalankan importer:

   ```bash
   npm run import-assets
   ```

   Hasilnya `catalog.generated.json` berisi slug, nama dari nama file, kategori
   dari folder, format, ukuran file, dan dimensi (PNG dibaca dari header IHDR,
   SVG dari viewBox). **Importer tidak menimpa katalog utama** — review dulu,
   lengkapi `hero`, `event`, `year`, dan `tags` yang masih kosong.

3. Pindahkan file ke `public/assets/<kategori>/` (atau unggah ke R2, lihat bawah),
   lalu salin isi JSON hasil review ke array `assets` di `src/data/assets.ts`
   dan set `isSample: false`. Badge “Contoh” otomatis hilang untuk asset non-contoh.
4. `npm run build` dan cek hasilnya sebelum deploy.

## Rencana penyimpanan file asli (Cloudflare R2)

Untuk katalog kecil (ratusan file), file di `public/assets/` ikut ter-deploy ke
Cloudflare Pages dan itu cukup. Kalau sudah ribuan PNG HD, repo dan Pages akan
berat, jadi rencananya:

- **Website** tetap statis di Cloudflare Pages.
- **File asli** (PNG resolusi penuh) disimpan di **Cloudflare R2** (gratis 10 GB,
  tanpa biaya egress), diakses lewat domain publik R2 atau custom domain.
- **Thumbnail** dibuat versi WebP kecil (mis. lebar 400px) untuk galeri, supaya
  halaman tetap ringan; file asli hanya diunduh saat tombol Unduh ditekan.
- Di metadata, `thumb` menunjuk thumbnail WebP dan `file` menunjuk file asli di R2.
  Tidak ada perubahan kode lain yang dibutuhkan.

## Deploy ke Cloudflare Pages (nanti, setelah repo dibuat)

1. Buat repo GitHub kosong, lalu push source proyek ini (tanpa `node_modules/`,
   `dist/`, dan `screenshots/` — sudah diatur `.gitignore`).
2. Di Cloudflare Pages: **Create project → Connect to Git**, pilih repo tersebut.
3. Setting build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Production branch: `main`
4. Setelah deploy pertama, catat domain `*.pages.dev` aslinya, lalu ganti
   placeholder domain (lihat bawah) dan deploy ulang agar canonical, sitemap,
   dan robots menunjuk domain yang benar.

## Placeholder yang wajib diganti

Semua terpusat di `src/data/site.ts` (dan `site` di `astro.config.mjs`):

| Placeholder | Nilai sekarang | Ganti dengan |
|---|---|---|
| Nama situs | `DawnVault` | Nama final pilihan pemilik |
| Domain | `https://example.com` | Domain publik asli setelah deploy |
| Email takedown | `takedown@example.com` | Email yang benar-benar dipantau |
| Asset katalog | 24 contoh orisinal | Pack asset asli lewat importer |
| Nama hero/event | Contoh pengisian metadata | Data katalog asli |

## Catatan fan-made & takedown

DawnVault adalah proyek penggemar: tidak berafiliasi, tidak didukung, dan tidak
disponsori oleh Moonton. Mobile Legends: Bang Bang beserta nama hero dan artwork
resminya adalah milik pemilik haknya. Asset di arsip ini tidak untuk dijual.
Permintaan takedown diarahkan ke email di halaman Tentang; materi yang dilaporkan
ditinjau dan diturunkan bila terbukti melanggar.
