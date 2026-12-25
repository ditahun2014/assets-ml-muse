# Catatan Inspeksi Acuan — DawnVault

Acuan visual yang diminta pemilik: <https://prankchatml-blog.pages.dev/>
("design nya pake swiss style background hitam, pokoknya mirip ama" situs itu).

## Metode dan batas kejujuran

- Inspeksi dilakukan lewat browser live pada viewport desktop 1905×959 CSS px.
- **Warna dan geometri** di bawah adalah pengukuran piksel ter-render (persis).
- **Ukuran font, weight, tracking, dan radius** adalah estimasi dari glyph/pitch
  ter-render, bukan nilai computed-style yang terbaca langsung.
- Nama font, `theme-color`, host CSS/JS eksternal, dan favicon acuan
  **tidak terverifikasi**.
- **Viewport mobile acuan tidak bisa diukur** (terkunci di desktop saat
  inspeksi). Semua perilaku mobile DawnVault adalah adaptasi sendiri mengikuti
  bahasa visual yang sama, bukan pengukuran acuan.
- Kode, teks, logo, dan aset acuan tidak disalin; yang diikuti hanya bahasa
  visualnya (warna, tipografi, rule, ritme layout), ditulis ulang dari nol.

## Struktur acuan

Header sticky (logo kiri: tag mono biru + wordmark sans bold; nav kanan mono +
tombol putih) → hero H1 raksasa 2 baris uppercase, intro mono, tombol solid
putih + ghost → panel `#111` → label section uppercase mono + rule full-width →
daftar baris dipisah rule 1px (tanpa thumbnail, tanpa grid kartu, tanpa
sidebar) → tag pills → panel CTA `#111` → footer rule + teks mono kecil +
deretan link. Kolom tunggal terpusat, nol gambar di homepage.

Ciri Swiss yang benar-benar ada di acuan: rule 1px di bawah label section dan
antarbaris, label mono uppercase tracked, grid kolom tunggal rata kiri, meta
mono, palet hitam-putih-abu + satu aksen biru, tag pill border 1px, pasangan
tombol solid/ghost. Yang tidak ada: penomoran section, sidebar, tabel, badge,
thumbnail, grid multikolom.

## Tabel nilai acuan vs DawnVault

| Aspek | Acuan (terukur/estimasi) | DawnVault | Catatan |
|---|---|---|---|
| Background body/header | `#000000` (persis) | `#000000` | Sama persis |
| Panel | `#111111` (persis) | `#111111` | Sama persis |
| Teks utama/heading | `#ededed` (persis) | `#ededed` | Sama persis |
| Teks body | `#d6d6d6` (persis) | `#d6d6d6` | Sama persis |
| Teks sekunder | `#9a9a9a` (persis) | `#9a9a9a` | Sama persis |
| Meta | `#8a8a8a` (persis) | `#8a8a8a` | Sama persis |
| Border/rule | `#2a2a2a` 1px (persis) | `#2a2a2a` 1px | Sama persis |
| Aksen | biru `#5b9cf0` (persis) | `#5b9cf0` | Tag `[Vault]`, link, state aktif, badge Contoh |
| Merah | `#ff5a5f`, sangat terbatas | Tidak dipakai | Badge Contoh memakai biru agar tidak ramai |
| Tombol solid | bg `#ededed`, teks hitam, hover `#ffffff` | Sama | |
| Tombol ghost | transparan, teks `#ededed`, border `#2a2a2a`, hover border `#9a9a9a` | Sama | |
| Font heading/logo | sans grotesque bold ±700–800, tracking ±−0.02em (estimasi) | Sans sistem, 700–800, −0.02em | Nama font acuan tidak terverifikasi; font sistem demi kecepatan |
| Font teks lain | monospace (body, nav, tombol, meta, label, tag) | Mono sistem (`ui-monospace` stack) | Tanpa webfont |
| H1 home | ±72px/1.0 uppercase (estimasi) | 72px desktop (`clamp` turun di mobile), uppercase, lh 1.0 | Teks DawnVault lebih panjang jadi 3 baris |
| H1 artikel/detail | ±54–56px/1.0 (estimasi) | 56px desktop detail asset | |
| Judul baris daftar | ±28–30px bold sans (estimasi) | 26px judul baris kategori; 28px H2/modal | Judul kartu galeri lebih kecil (grid) |
| H2 | ±28px (estimasi) | 28px | |
| Body | mono 16px, pitch 24px hero / 27–28px artikel, `#d6d6d6` | mono 16px, lh 1.5–1.7 | |
| Intro | 16px `#9a9a9a` | 16px `#9a9a9a` | |
| Excerpt | ±15px/22–23px `#9a9a9a` (estimasi) | 15px `#9a9a9a` | Deskripsi kategori/section |
| Meta | ±12–13px mono `#8a8a8a` (estimasi) | 12.5px mono `#8a8a8a` | |
| Label section | ±12px mono uppercase, ls ±+0.07em, `#9a9a9a` | 12px, +0.07em, `#9a9a9a` + rule 1px di bawahnya | |
| Tombol | ±13–14px mono uppercase, ls ±+0.08em | 13px, +0.08em | |
| Nav | ±14px mono | 14px mono | |
| Kolom konten | 672px terpusat (konsisten max-width 720px + padding 24px, inferensi) | Prose 672px; hero/page-head 760px; container galeri 1120px | Deviasi galeri, lihat bawah |
| Header | 70px termasuk rule bawah 1px full-bleed | 70px total (69px + rule 1px) | Terverifikasi render |
| Hero padding atas | ±64–76px (estimasi) | 72px | |
| Tombol hero | tinggi 44px, radius ±6px, gap 12px | 44px, radius 6px, gap 12px | |
| Tombol header | ±94×33px, radius ±6px | tinggi 33px, radius 6px ("Cari") | Lebar mengikuti teks |
| Panel | radius ±10–12px, padding ±24px, border 1px `#2a2a2a`, bg `#111` | radius 12px, padding 24px, border 1px, bg `#111` | Vault, toolbar, kartu, modal |
| Baris daftar | ±225px dipisah rule 1px | Baris kategori dipisah rule 1px (lebih ringkas, ±118px) | Ada thumbnail kecil 76px, lihat deviasi |
| Tag pill | tinggi ±28px, radius pill penuh, border 1px | Chip filter min-height 32px, radius pill, border 1px | Sedikit lebih tinggi untuk target sentuh |
| Gambar homepage | Nol gambar | Panel vault berisi 6 pratinjau contoh + thumbnail galeri | Deviasi, lihat bawah |

## Deviasi yang disengaja dan alasannya

1. **Grid kartu + thumbnail di galeri.** Acuan adalah blog kolom tunggal tanpa
   gambar; situs download asset tidak bisa bekerja tanpa pratinjau visual.
   Container galeri karena itu lebih lebar (1120px) dan kartu asset berupa
   panel `#111` border 1px radius 12px dengan preview checkerboard
   transparansi. Hero, teks, detail, dan halaman Tentang tetap menjaga rasa
   kolom sempit acuan (672–760px).
2. **Kategori sebagai baris rule-separated.** Mengikuti pola daftar acuan,
   tetapi ditambah thumbnail 76px dan jumlah asset berwarna biru, karena
   kategori asset perlu dikenali secara visual. Tinggi baris lebih ringkas
   dari ±225px acuan agar enam kategori tidak memenuhi layar.
3. **Badge "Contoh".** Acuan tidak punya badge; DawnVault wajib menandai asset
   contoh orisinal agar tidak dikira asset resmi. Badge dibuat pill outline
   biru kecil, bukan blok warna ramai.
4. **Mobile adalah adaptasi.** Mobile acuan tidak terukur. DawnVault merancang
   sendiri: H1 `clamp`, grid galeri 2 kolom di 390px, nav header menyembunyikan
   Kategori & Tentang di ≤560px (tetap ada di footer) agar tidak overflow,
   tombol hero bertumpuk penuh. Terverifikasi overflow 0 di 360/390/443px.
5. **Font sistem.** Nama font acuan tidak terverifikasi dan webfont akan
   memperlambat situs; dipakai stack sans/mono sistem dengan weight dan
   tracking yang sama.
6. **Checkerboard transparansi** (#0d0d0d/#1a1a1a) tidak ada di acuan, tetapi
   diperlukan untuk menunjukkan transparansi emote/border. Toggle latar
   gelap memakai `#000` dan terang `#ededed` sesuai palet acuan.

## Kontras

Semua pasangan teks di atas hitam/panel lolos WCAG AA untuk teks kecil
(≥4.5:1), jadi tidak ada penyesuaian warna yang diperlukan:

| Teks | Di atas `#000` | Di atas `#111` |
|---|---|---|
| `#ededed` | 17.94:1 | 16.13:1 |
| `#d6d6d6` | 14.45:1 | 12.99:1 |
| `#9a9a9a` | 7.46:1 | 6.71:1 |
| `#8a8a8a` | 6.08:1 | 5.47:1 |
| `#5b9cf0` | 7.46:1 | 6.71:1 |
| Hitam di tombol `#ededed` | 17.94:1 | — |
