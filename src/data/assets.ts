// Katalog asset DawnVault. File ini dihasilkan scripts/generate-samples.mjs
// untuk 24 asset CONTOH orisinal. Untuk pack asli: jalankan importer
// (npm run import-assets) lalu ganti isi array "assets" dengan hasil review-nya.
//
// "file" dan "thumb" adalah PATH RELATIF, bukan URL final:
//   file:  "files/<kategori>/<nama>.png"   (contoh lokal: "assets/sample/...svg")
//   thumb: "thumbs/<kategori>/<nama>.webp" (opsional; kosong = pakai file)
// URL final dirakit resolveAssetUrl/resolveThumbUrl di src/data/site.ts
// sesuai mode penyimpanan (local | pages), jadi pindah host = ganti config.
export interface AssetItem {
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  hero: string;
  event: string;
  year: number;
  format: string;
  width: number;
  height: number;
  sizeBytes: number;
  addedAt: string;
  tags: string[];
  thumb: string;
  file: string;
  isSample: boolean;
}

export const categories = [
  { slug: "battle-emote", name: "Battle Emote", ratio: "1 / 1", blurb: "Emote buat dipakai di stiker, thumbnail, dan profil." },
  { slug: "avatar-border", name: "Avatar Border", ratio: "1 / 1", blurb: "Frame transparan buat foto profil dan DP squad." },
  { slug: "hero-portrait", name: "Hero Portrait", ratio: "3 / 4", blurb: "Portrait tegak buat poster dan kartu hero." },
  { slug: "splash-art", name: "Splash Art", ratio: "16 / 9", blurb: "Artwork lanskap buat wallpaper dan banner." },
  { slug: "skill-icon", name: "Skill Icon", ratio: "1 / 1", blurb: "Ikon skill buat panduan dan thumbnail video." },
  { slug: "rank-icon", name: "Rank Icon", ratio: "1 / 1", blurb: "Emblem rank buat profil dan overlay stream." },
] as const;

export const assets: AssetItem[] = [
  {
    "slug": "emote-contoh-01-senyum-bintang",
    "name": "Emote Contoh 01 — Senyum Bintang",
    "category": "battle-emote",
    "categoryName": "Battle Emote",
    "hero": "Layla",
    "event": "Contoh Event Musiman",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 944,
    "addedAt": "2026-12-20",
    "tags": [
      "senyum",
      "bintang",
      "lucu"
    ],
    "thumb": "assets/sample/emote-contoh-01-senyum-bintang.svg",
    "file": "assets/sample/emote-contoh-01-senyum-bintang.svg",
    "isSample": true
  },
  {
    "slug": "emote-contoh-02-kedip-daun",
    "name": "Emote Contoh 02 — Kedip Daun",
    "category": "battle-emote",
    "categoryName": "Battle Emote",
    "hero": "Nana",
    "event": "Contoh Event Musiman",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 889,
    "addedAt": "2026-12-18",
    "tags": [
      "kedip",
      "daun",
      "lucu"
    ],
    "thumb": "assets/sample/emote-contoh-02-kedip-daun.svg",
    "file": "assets/sample/emote-contoh-02-kedip-daun.svg",
    "isSample": true
  },
  {
    "slug": "emote-contoh-03-ngantuk-bulan",
    "name": "Emote Contoh 03 — Ngantuk Bulan",
    "category": "battle-emote",
    "categoryName": "Battle Emote",
    "hero": "Kagura",
    "event": "Contoh Starlight",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 933,
    "addedAt": "2026-12-15",
    "tags": [
      "ngantuk",
      "bulan",
      "malam"
    ],
    "thumb": "assets/sample/emote-contoh-03-ngantuk-bulan.svg",
    "file": "assets/sample/emote-contoh-03-ngantuk-bulan.svg",
    "isSample": true
  },
  {
    "slug": "emote-contoh-04-kacamata-keren",
    "name": "Emote Contoh 04 — Kacamata Keren",
    "category": "battle-emote",
    "categoryName": "Battle Emote",
    "hero": "Saber",
    "event": "Koleksi Dasar Contoh",
    "year": 2025,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 864,
    "addedAt": "2026-12-10",
    "tags": [
      "kacamata",
      "keren"
    ],
    "thumb": "assets/sample/emote-contoh-04-kacamata-keren.svg",
    "file": "assets/sample/emote-contoh-04-kacamata-keren.svg",
    "isSample": true
  },
  {
    "slug": "emote-contoh-05-tanduk-kecil",
    "name": "Emote Contoh 05 — Tanduk Kecil",
    "category": "battle-emote",
    "categoryName": "Battle Emote",
    "hero": "Alucard",
    "event": "Contoh Event Kolaborasi",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 860,
    "addedAt": "2026-12-08",
    "tags": [
      "tanduk",
      "jahil"
    ],
    "thumb": "assets/sample/emote-contoh-05-tanduk-kecil.svg",
    "file": "assets/sample/emote-contoh-05-tanduk-kecil.svg",
    "isSample": true
  },
  {
    "slug": "emote-contoh-06-tertawa-lebar",
    "name": "Emote Contoh 06 — Tertawa Lebar",
    "category": "battle-emote",
    "categoryName": "Battle Emote",
    "hero": "Franco",
    "event": "Koleksi Dasar Contoh",
    "year": 2025,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 1093,
    "addedAt": "2026-12-02",
    "tags": [
      "tertawa",
      "lucu"
    ],
    "thumb": "assets/sample/emote-contoh-06-tertawa-lebar.svg",
    "file": "assets/sample/emote-contoh-06-tertawa-lebar.svg",
    "isSample": true
  },
  {
    "slug": "border-contoh-01-mahkota-emas",
    "name": "Border Contoh 01 — Mahkota Emas",
    "category": "avatar-border",
    "categoryName": "Avatar Border",
    "hero": "Tigreal",
    "event": "Contoh Starlight",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 627,
    "addedAt": "2026-12-21",
    "tags": [
      "mahkota",
      "emas",
      "frame"
    ],
    "thumb": "assets/sample/border-contoh-01-mahkota-emas.svg",
    "file": "assets/sample/border-contoh-01-mahkota-emas.svg",
    "isSample": true
  },
  {
    "slug": "border-contoh-02-sayap-langit",
    "name": "Border Contoh 02 — Sayap Langit",
    "category": "avatar-border",
    "categoryName": "Avatar Border",
    "hero": "Miya",
    "event": "Contoh Event Musiman",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 661,
    "addedAt": "2026-12-17",
    "tags": [
      "sayap",
      "langit",
      "frame"
    ],
    "thumb": "assets/sample/border-contoh-02-sayap-langit.svg",
    "file": "assets/sample/border-contoh-02-sayap-langit.svg",
    "isSample": true
  },
  {
    "slug": "border-contoh-03-kristal-ungu",
    "name": "Border Contoh 03 — Kristal Ungu",
    "category": "avatar-border",
    "categoryName": "Avatar Border",
    "hero": "Karina",
    "event": "Contoh Event Kolaborasi",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 710,
    "addedAt": "2026-12-12",
    "tags": [
      "kristal",
      "ungu",
      "frame"
    ],
    "thumb": "assets/sample/border-contoh-03-kristal-ungu.svg",
    "file": "assets/sample/border-contoh-03-kristal-ungu.svg",
    "isSample": true
  },
  {
    "slug": "border-contoh-04-daun-laurel",
    "name": "Border Contoh 04 — Daun Laurel",
    "category": "avatar-border",
    "categoryName": "Avatar Border",
    "hero": "Eudora",
    "event": "Koleksi Dasar Contoh",
    "year": 2025,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 1773,
    "addedAt": "2026-12-05",
    "tags": [
      "daun",
      "laurel",
      "frame"
    ],
    "thumb": "assets/sample/border-contoh-04-daun-laurel.svg",
    "file": "assets/sample/border-contoh-04-daun-laurel.svg",
    "isSample": true
  },
  {
    "slug": "border-contoh-05-bintang-fajar",
    "name": "Border Contoh 05 — Bintang Fajar",
    "category": "avatar-border",
    "categoryName": "Avatar Border",
    "hero": "Zilong",
    "event": "Contoh Event Musiman",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 1185,
    "addedAt": "2026-11-28",
    "tags": [
      "bintang",
      "fajar",
      "frame"
    ],
    "thumb": "assets/sample/border-contoh-05-bintang-fajar.svg",
    "file": "assets/sample/border-contoh-05-bintang-fajar.svg",
    "isSample": true
  },
  {
    "slug": "portrait-contoh-01-penjaga-fajar",
    "name": "Portrait Contoh 01 — Penjaga Fajar",
    "category": "hero-portrait",
    "categoryName": "Hero Portrait",
    "hero": "Layla",
    "event": "Koleksi Dasar Contoh",
    "year": 2026,
    "format": "SVG",
    "width": 600,
    "height": 800,
    "sizeBytes": 1428,
    "addedAt": "2026-12-22",
    "tags": [
      "portrait",
      "fajar",
      "siluet"
    ],
    "thumb": "assets/sample/portrait-contoh-01-penjaga-fajar.svg",
    "file": "assets/sample/portrait-contoh-01-penjaga-fajar.svg",
    "isSample": true
  },
  {
    "slug": "portrait-contoh-02-rambut-ungu",
    "name": "Portrait Contoh 02 — Rambut Ungu",
    "category": "hero-portrait",
    "categoryName": "Hero Portrait",
    "hero": "Karina",
    "event": "Contoh Starlight",
    "year": 2026,
    "format": "SVG",
    "width": 600,
    "height": 800,
    "sizeBytes": 1521,
    "addedAt": "2026-12-14",
    "tags": [
      "portrait",
      "ungu",
      "siluet"
    ],
    "thumb": "assets/sample/portrait-contoh-02-rambut-ungu.svg",
    "file": "assets/sample/portrait-contoh-02-rambut-ungu.svg",
    "isSample": true
  },
  {
    "slug": "portrait-contoh-03-permata-hijau",
    "name": "Portrait Contoh 03 — Permata Hijau",
    "category": "hero-portrait",
    "categoryName": "Hero Portrait",
    "hero": "Nana",
    "event": "Koleksi Dasar Contoh",
    "year": 2025,
    "format": "SVG",
    "width": 600,
    "height": 800,
    "sizeBytes": 1494,
    "addedAt": "2026-12-06",
    "tags": [
      "portrait",
      "permata",
      "siluet"
    ],
    "thumb": "assets/sample/portrait-contoh-03-permata-hijau.svg",
    "file": "assets/sample/portrait-contoh-03-permata-hijau.svg",
    "isSample": true
  },
  {
    "slug": "portrait-contoh-04-tanduk-senja",
    "name": "Portrait Contoh 04 — Tanduk Senja",
    "category": "hero-portrait",
    "categoryName": "Hero Portrait",
    "hero": "Alucard",
    "event": "Contoh Event Kolaborasi",
    "year": 2026,
    "format": "SVG",
    "width": 600,
    "height": 800,
    "sizeBytes": 1509,
    "addedAt": "2026-11-30",
    "tags": [
      "portrait",
      "senja",
      "siluet"
    ],
    "thumb": "assets/sample/portrait-contoh-04-tanduk-senja.svg",
    "file": "assets/sample/portrait-contoh-04-tanduk-senja.svg",
    "isSample": true
  },
  {
    "slug": "portrait-contoh-05-sanggul-emas",
    "name": "Portrait Contoh 05 — Sanggul Emas",
    "category": "hero-portrait",
    "categoryName": "Hero Portrait",
    "hero": "Kagura",
    "event": "Contoh Starlight",
    "year": 2026,
    "format": "SVG",
    "width": 600,
    "height": 800,
    "sizeBytes": 1476,
    "addedAt": "2026-11-25",
    "tags": [
      "portrait",
      "emas",
      "siluet"
    ],
    "thumb": "assets/sample/portrait-contoh-05-sanggul-emas.svg",
    "file": "assets/sample/portrait-contoh-05-sanggul-emas.svg",
    "isSample": true
  },
  {
    "slug": "splash-contoh-01-lembah-senja",
    "name": "Splash Contoh 01 — Lembah Senja",
    "category": "splash-art",
    "categoryName": "Splash Art",
    "hero": "Miya",
    "event": "Contoh Starlight",
    "year": 2026,
    "format": "SVG",
    "width": 1280,
    "height": 720,
    "sizeBytes": 1573,
    "addedAt": "2026-12-19",
    "tags": [
      "splash",
      "senja",
      "lanskap"
    ],
    "thumb": "assets/sample/splash-contoh-01-lembah-senja.svg",
    "file": "assets/sample/splash-contoh-01-lembah-senja.svg",
    "isSample": true
  },
  {
    "slug": "splash-contoh-02-puncak-badai",
    "name": "Splash Contoh 02 — Puncak Badai",
    "category": "splash-art",
    "categoryName": "Splash Art",
    "hero": "Zilong",
    "event": "Contoh Event Musiman",
    "year": 2026,
    "format": "SVG",
    "width": 1280,
    "height": 720,
    "sizeBytes": 1573,
    "addedAt": "2026-12-11",
    "tags": [
      "splash",
      "badai",
      "lanskap"
    ],
    "thumb": "assets/sample/splash-contoh-02-puncak-badai.svg",
    "file": "assets/sample/splash-contoh-02-puncak-badai.svg",
    "isSample": true
  },
  {
    "slug": "splash-contoh-03-danau-bulan",
    "name": "Splash Contoh 03 — Danau Bulan",
    "category": "splash-art",
    "categoryName": "Splash Art",
    "hero": "Kagura",
    "event": "Contoh Event Kolaborasi",
    "year": 2026,
    "format": "SVG",
    "width": 1280,
    "height": 720,
    "sizeBytes": 1535,
    "addedAt": "2026-12-03",
    "tags": [
      "splash",
      "bulan",
      "lanskap"
    ],
    "thumb": "assets/sample/splash-contoh-03-danau-bulan.svg",
    "file": "assets/sample/splash-contoh-03-danau-bulan.svg",
    "isSample": true
  },
  {
    "slug": "skill-contoh-01-api-berputar",
    "name": "Skill Contoh 01 — Api Berputar",
    "category": "skill-icon",
    "categoryName": "Skill Icon",
    "hero": "Eudora",
    "event": "Koleksi Dasar Contoh",
    "year": 2026,
    "format": "SVG",
    "width": 256,
    "height": 256,
    "sizeBytes": 554,
    "addedAt": "2026-12-16",
    "tags": [
      "skill",
      "api"
    ],
    "thumb": "assets/sample/skill-contoh-01-api-berputar.svg",
    "file": "assets/sample/skill-contoh-01-api-berputar.svg",
    "isSample": true
  },
  {
    "slug": "skill-contoh-02-petir-cepat",
    "name": "Skill Contoh 02 — Petir Cepat",
    "category": "skill-icon",
    "categoryName": "Skill Icon",
    "hero": "Saber",
    "event": "Koleksi Dasar Contoh",
    "year": 2026,
    "format": "SVG",
    "width": 256,
    "height": 256,
    "sizeBytes": 440,
    "addedAt": "2026-12-09",
    "tags": [
      "skill",
      "petir"
    ],
    "thumb": "assets/sample/skill-contoh-02-petir-cepat.svg",
    "file": "assets/sample/skill-contoh-02-petir-cepat.svg",
    "isSample": true
  },
  {
    "slug": "skill-contoh-03-perisai-rank",
    "name": "Skill Contoh 03 — Perisai Rank",
    "category": "skill-icon",
    "categoryName": "Skill Icon",
    "hero": "Tigreal",
    "event": "Koleksi Dasar Contoh",
    "year": 2025,
    "format": "SVG",
    "width": 256,
    "height": 256,
    "sizeBytes": 653,
    "addedAt": "2026-11-27",
    "tags": [
      "skill",
      "perisai",
      "rank"
    ],
    "thumb": "assets/sample/skill-contoh-03-perisai-rank.svg",
    "file": "assets/sample/skill-contoh-03-perisai-rank.svg",
    "isSample": true
  },
  {
    "slug": "rank-contoh-01-emblem-perak",
    "name": "Rank Contoh 01 — Emblem Perak",
    "category": "rank-icon",
    "categoryName": "Rank Icon",
    "hero": "Semua hero",
    "event": "Koleksi Dasar Contoh",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 1317,
    "addedAt": "2026-12-13",
    "tags": [
      "rank",
      "emblem",
      "perak"
    ],
    "thumb": "assets/sample/rank-contoh-01-emblem-perak.svg",
    "file": "assets/sample/rank-contoh-01-emblem-perak.svg",
    "isSample": true
  },
  {
    "slug": "rank-contoh-02-emblem-emas",
    "name": "Rank Contoh 02 — Emblem Emas",
    "category": "rank-icon",
    "categoryName": "Rank Icon",
    "hero": "Semua hero",
    "event": "Koleksi Dasar Contoh",
    "year": 2026,
    "format": "SVG",
    "width": 512,
    "height": 512,
    "sizeBytes": 1316,
    "addedAt": "2026-12-23",
    "tags": [
      "rank",
      "emblem",
      "emas"
    ],
    "thumb": "assets/sample/rank-contoh-02-emblem-emas.svg",
    "file": "assets/sample/rank-contoh-02-emblem-emas.svg",
    "isSample": true
  }
];

export const heroes: string[] = [...new Set(assets.map((a) => a.hero))].sort((a, b) => a.localeCompare(b));

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1).replace(".", ",") + " KB";
  return (bytes / (1024 * 1024)).toFixed(2).replace(".", ",") + " MB";
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}
