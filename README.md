# DawnVault — Arsip Asset MLBB Fan-Made (Prototipe)

Website statis untuk mencari dan mengunduh asset Mobile Legends: battle emote,
avatar border, hero portrait, splash art, skill icon, dan rank icon.

**Status: prototipe.** Katalog saat ini berisi **24 asset contoh orisinal**
(gambar SVG abstrak/ikonik buatan sendiri, bukan asset resmi Moonton), masing-masing
diberi badge **“Contoh”** dan benar-benar bisa diunduh untuk mengetes alur situs.
Repo: <https://github.com/ditahun2014/assets-ml-muse> · Live:
<https://assets-ml-muse.pages.dev/>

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
    site.ts        <- placeholder + config penyimpanan (mode local/pages, resolver URL)
    assets.ts      <- katalog asset (path relatif, bukan URL final)
    packs.ts       <- data ZIP pack per kategori (Release + mirror)
  layouts/         <- Layout.astro (header, footer, modal, toast)
  components/      <- AssetCard, Gallery, Icon (SVG)
  pages/           <- beranda, kategori/[slug], asset/[slug], favorit, tentang, 404
  scripts/app.js   <- semua interaksi (vanilla JS)
  styles/global.css
public/
  assets/sample/   <- 24 file SVG contoh orisinal yang bisa diunduh
  favicon.svg
scripts/
  generate-samples.mjs     <- membuat ulang asset contoh + katalog
  import-assets.mjs        <- memindai pack asli menjadi katalog JSON untuk direview
  prepare-pages-assets.mjs <- menyiapkan dist-assets/ siap upload Direct Upload
  make-packs.mjs           <- membuat ZIP pack per kategori + manifest di packs/
  lib/assets-src.mjs       <- pemindaian bersama + batas Pages gratis
assets-src/        <- tempat menaruh pack asset asli (per folder kategori,
                      thumbnail opsional di <kategori>/thumbs/)
INSPECTION.md      <- catatan inspeksi acuan visual + deviasi
```

## Mengganti asset contoh dengan pack asli

1. Taruh file pack ke folder per kategori (PNG/WebP/JPG/SVG). Thumbnail
   terpisah (mis. WebP kecil untuk splash/portrait besar) opsional di subfolder
   `thumbs/` dengan nama dasar yang sama; kategori kecil seperti emote/border/
   ikon cukup satu file untuk pratinjau sekaligus unduhan:

   ```
   assets-src/
     battle-emote/
       emote-foo.png
       thumbs/emote-foo.webp   (opsional)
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
   SVG dari viewBox). `file`/`thumb` berupa path relatif
   `files/<kategori>/...` dan `thumbs/<kategori>/...`. **Importer tidak menimpa
   katalog utama** — review dulu, lengkapi `hero`, `event`, `year`, dan `tags`
   yang masih kosong, lalu salin isinya ke array `assets` di
   `src/data/assets.ts` dan set `isSample: false`. Badge “Contoh” otomatis
   hilang untuk asset non-contoh.

3. Siapkan file untuk diupload dan buat ZIP pack (lihat bagian penyimpanan
   di bawah), lalu `npm run build` dan cek hasilnya sebelum deploy.

## Penyimpanan file asli tanpa kartu: Pages + GitHub Releases + mirror

Struktur yang dipakai, semuanya gratis dan **tanpa verifikasi kartu kredit**:

| Isi | Tempat | Alasan |
|---|---|---|
| Website + katalog | Repo ini + Cloudflare Pages (sudah live) | Repo ringan, katalog cuma path relatif |
| File satuan + thumbnail | Proyek Cloudflare Pages **terpisah** khusus file (Direct Upload) | Tampil langsung di galeri, unduh satu klik, bandwidth statis tidak dibatasi; batas gratis 20.000 file & 25 MiB per file |
| ZIP pack per kategori | GitHub Releases repo ini | Di bawah 2 GiB per file, sampai 1.000 file per release, tanpa batas total/bandwidth |
| Mirror ZIP (opsional) | MediaFire / Google Drive | Tombol cadangan bila link utama bermasalah |

Cloudflare **R2 sengaja tidak dipakai**: aktivasinya mewajibkan verifikasi
metode pembayaran walau hanya memakai free tier, dan pemilik tidak mau
mencampur kartu/akun Cloudflare lain ke proyek asset fan-made yang berisiko
takedown. File host bayar-per-download (Safefileku, Sfile, sejenisnya) juga
tidak dipakai: menguangkan unduhan asset fan-made memperberat risiko takedown,
dan file di sana kedaluwarsa bila jarang diunduh. Google Drive/MediaFire hanya
sebagai mirror ZIP, bukan penyimpanan utama (link-nya halaman download
beriklan, bukan direct link; Drive juga mengunci file yang ramai diunduh).

Katalog hanya menyimpan path relatif (`files/...`, `thumbs/...`); URL final
dirakit `resolveAssetUrl`/`resolveThumbUrl` di `src/data/site.ts` sesuai
`storage.mode`. Pindah host = ganti config, katalog tidak disentuh. Mode
default `local` (file dari `public/`, untuk 24 asset contoh) sampai proyek
file benar-benar dibuat.

### Alur mengaktifkan penyimpanan asli

1. **Siapkan folder upload** dari `assets-src/`:

   ```bash
   npm run prepare-pages-assets
   ```

   Menghasilkan `dist-assets/` berisi `files/<kategori>/...`,
   `thumbs/<kategori>/...`, `index.html` penanda, dan `_headers`
   (CORS `Access-Control-Allow-Origin: *` agar fitur ZIP hasil filter bisa
   fetch lintas origin, cache immutable, dan `Content-Disposition: attachment`
   khusus `/files/*` agar unduhan langsung; thumbnail tetap tampil sebagai
   pratinjau). Script memvalidasi batas Pages gratis (total ≤ 20.000 file,
   tiap file ≤ 25 MiB) dan gagal dengan daftar pelanggaran bila terlampaui.
   Karena cache-nya immutable, file yang isinya diganti harus diberi nama baru.

2. **Buat proyek Pages file terpisah** di dashboard Cloudflare (akun yang sama
   dengan situs utama, tanpa kartu): Workers & Pages → Create → Pages →
   Upload assets (Direct Upload), nama saran **`assets-ml-files`**. Upload
   `dist-assets/` dengan Wrangler:

   ```bash
   npx wrangler pages deploy dist-assets --project-name assets-ml-files
   ```

   Drag-and-drop di dashboard juga bisa, tapi dibatasi 1.000 file per upload;
   Wrangler menangani sampai 20.000 file. Proyek ini **belum dibuat** saat
   struktur ini disiapkan — `assetBaseUrl` di `src/data/site.ts` masih
   placeholder `https://assets-ml-files.pages.dev`.

3. **Aktifkan mode pages**: di `src/data/site.ts` set `storage.mode = "pages"`
   dan sesuaikan `assetBaseUrl` dengan alamat proyek file yang sebenarnya,
   lalu build + deploy ulang situs utama.

4. **Buat ZIP pack dan Release**:

   ```bash
   npm run make-packs
   ```

   Menghasilkan `packs/dawnvault-<kategori>.zip` + `packs/manifest.json`
   (ukuran, sha256, template URL Release, slot mirror kosong). Buat release
   di GitHub repo ini dengan tag sesuai `storage.releaseTag`
   (placeholder saat ini `packs-v1`), upload ZIP-nya sebagai asset release,
   lalu di `src/data/packs.ts` set pack terkait `available: true` dan
   `sizeBytes` dari manifest. Selama belum `available`, halaman kategori
   menampilkan status “Pack belum tersedia” tanpa tautan mati.

5. **Mirror opsional**: upload ZIP yang sama ke MediaFire/Google Drive, lalu
   tambahkan `{ label: "MediaFire", url: "..." }` ke `mirrors` pack terkait
   di `src/data/packs.ts`. Tombol mirror muncul otomatis di halaman kategori.

### Catatan takedown untuk struktur ini

- Arsip master data game tetap **pribadi** (HP/Drive pribadi), tidak pernah
  ikut terpublikasi; yang publik hanya asset 2D hasil kurasi.
- Kode website + katalog terpisah dari file asset: bila proyek file kena
  takedown, situs dan datanya tetap utuh, cukup arahkan `assetBaseUrl` ke
  tempat baru.
- Mirror bukan alat mengakali takedown: bila ada laporan resmi, **semua**
  link dicabut, termasuk mirror dan Release.
- Email takedown harus yang benar-benar dipantau (lihat placeholder), dan
  laporan ditanggapi cepat — itu yang paling melindungi akun.

## Deploy ke Cloudflare Pages

Sudah ter-deploy dari repo di atas ke <https://assets-ml-muse.pages.dev/>.
Setting build yang dipakai:

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

Push berikutnya ke `main` akan ter-deploy ulang otomatis. Canonical, sitemap,
dan robots sudah menunjuk domain live tersebut.

## Placeholder yang wajib diganti

Semua terpusat di `src/data/site.ts` (dan `site` di `astro.config.mjs`):

| Placeholder | Nilai sekarang | Ganti dengan |
|---|---|---|
| Nama situs | `DawnVault` | Nama final pilihan pemilik |
| Domain | `https://assets-ml-muse.pages.dev` | Sudah domain publik asli; ganti bila pindah domain |
| Email takedown | `takedown@example.com` | Email yang benar-benar dipantau |
| Asset katalog | 24 contoh orisinal | Pack asset asli lewat importer |
| Mode penyimpanan | `storage.mode = "local"` | `"pages"` setelah proyek file dibuat |
| Alamat proyek file | `https://assets-ml-files.pages.dev` (proyek belum dibuat) | Alamat proyek Direct Upload sebenarnya |
| Tag release pack | `packs-v1` | Tag release GitHub yang dibuat |
| Nama hero/event | Contoh pengisian metadata | Data katalog asli |

## Catatan fan-made & takedown

DawnVault adalah proyek penggemar: tidak berafiliasi, tidak didukung, dan tidak
disponsori oleh Moonton. Mobile Legends: Bang Bang beserta nama hero dan artwork
resminya adalah milik pemilik haknya. Asset di arsip ini tidak untuk dijual.
Permintaan takedown diarahkan ke email di halaman Tentang; materi yang dilaporkan
ditinjau dan diturunkan bila terbukti melanggar.
