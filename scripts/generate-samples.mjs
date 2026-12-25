// Membuat 24 asset CONTOH orisinal (SVG abstrak/ikonik buatan sendiri, bukan
// asset resmi Moonton) ke public/assets/sample/ dan katalog src/data/assets.ts.
// Jalankan ulang dengan: npm run generate-samples
import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/assets/sample");
await mkdir(outDir, { recursive: true });

const head = (w, h, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${title} — contoh orisinal DawnVault, bukan asset resmi</title>`;
const star = (cx, cy, r, fill) => {
  let pts = "";
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts += `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)} `;
  }
  return `<polygon points="${pts.trim()}" fill="${fill}"/>`;
};
const gem = (cx, cy, s, fill) =>
  `<polygon points="${cx},${cy - s} ${cx + s * 0.7},${cy} ${cx},${cy + s} ${cx - s * 0.7},${cy}" fill="${fill}"/>`;

// ---------- Battle Emote: wajah sederhana, 6 varian ----------
function emote(v, title) {
  const faces = ["#ffd94d", "#ffe08a", "#f7c873", "#ffd94d", "#ffcf5c", "#ffe08a"];
  const cheeks = ["#ff9d76", "#ffb3a0", "#ff9d76", "#ffb3a0", "#ff8f6b", "#ff9d76"];
  let eyes = "", mouth = "", acc = "";
  if (v === 0) { // senyum bintang
    eyes = `<circle cx="196" cy="238" r="17" fill="#3a2a12"/><circle cx="316" cy="238" r="17" fill="#3a2a12"/>`;
    mouth = `<path d="M206 306 Q256 356 306 306" fill="none" stroke="#3a2a12" stroke-width="15" stroke-linecap="round"/>`;
    acc = star(392, 118, 52, "#e8b84b") + star(118, 150, 30, "#4fd8e8");
  } else if (v === 1) { // kedip daun
    eyes = `<path d="M172 240 Q196 220 220 240" fill="none" stroke="#3a2a12" stroke-width="14" stroke-linecap="round"/><circle cx="316" cy="238" r="17" fill="#3a2a12"/>`;
    mouth = `<path d="M222 312 Q256 340 292 310" fill="none" stroke="#3a2a12" stroke-width="14" stroke-linecap="round"/>`;
    acc = `<path d="M256 108 C300 40 380 44 408 52 C396 124 330 158 262 132 Z" fill="#57c785"/><path d="M262 126 C310 96 356 76 400 58" fill="none" stroke="#2e7d4f" stroke-width="9" stroke-linecap="round"/>`;
  } else if (v === 2) { // ngantuk bulan
    eyes = `<path d="M172 244 Q196 258 220 244" fill="none" stroke="#3a2a12" stroke-width="13" stroke-linecap="round"/><path d="M292 244 Q316 258 340 244" fill="none" stroke="#3a2a12" stroke-width="13" stroke-linecap="round"/>`;
    mouth = `<ellipse cx="256" cy="322" rx="22" ry="28" fill="#8a4b2a"/>`;
    acc = `<path d="M404 66 A62 62 0 1 0 404 190 A48 48 0 1 1 404 66 Z" fill="#8f7ff0"/>` + star(112, 108, 26, "#4fd8e8");
  } else if (v === 3) { // kacamata
    eyes = `<circle cx="196" cy="240" r="14" fill="#26221c"/><circle cx="316" cy="240" r="14" fill="#26221c"/>`;
    mouth = `<path d="M216 318 Q262 344 304 314" fill="none" stroke="#3a2a12" stroke-width="14" stroke-linecap="round"/>`;
    acc = `<g fill="none" stroke="#26221c" stroke-width="15"><rect x="128" y="196" width="136" height="92" rx="26"/><rect x="248" y="196" width="136" height="92" rx="26"/><path d="M264 228 H248 M128 220 L92 198 M384 220 L420 198"/></g>`;
  } else if (v === 4) { // tanduk kecil
    eyes = `<path d="M172 226 L220 246 M220 226 L172 246" stroke="#3a2a12" stroke-width="13" stroke-linecap="round"/><circle cx="316" cy="238" r="17" fill="#3a2a12"/>`;
    mouth = `<path d="M214 330 Q256 300 300 330" fill="none" stroke="#3a2a12" stroke-width="14" stroke-linecap="round"/>`;
    acc = `<path d="M140 128 C118 66 140 34 176 14 C186 70 178 112 162 140 Z" fill="#b3543f"/><path d="M372 128 C394 66 372 34 336 14 C326 70 334 112 350 140 Z" fill="#b3543f"/>`;
  } else { // tertawa lebar
    eyes = `<path d="M170 248 Q196 218 222 248" fill="none" stroke="#3a2a12" stroke-width="14" stroke-linecap="round"/><path d="M290 248 Q316 218 342 248" fill="none" stroke="#3a2a12" stroke-width="14" stroke-linecap="round"/>`;
    mouth = `<path d="M186 298 Q256 398 326 298 Q256 330 186 298 Z" fill="#7a3b22"/><path d="M222 340 Q256 366 290 340 Q256 352 222 340Z" fill="#e2707a"/>`;
    acc = star(104, 132, 30, "#e8b84b") + star(410, 150, 24, "#57c785");
  }
  return `${head(512, 512, title)}<circle cx="256" cy="262" r="196" fill="${faces[v]}" stroke="#d99a2b" stroke-width="10"/><ellipse cx="152" cy="308" rx="34" ry="20" fill="${cheeks[v]}" opacity="0.75"/><ellipse cx="360" cy="308" rx="34" ry="20" fill="${cheeks[v]}" opacity="0.75"/>${eyes}${mouth}${acc}</svg>`;
}

// ---------- Avatar Border: frame ornamental, tengah transparan ----------
function border(v, title) {
  const cols = [
    ["#e8b84b", "#9a6b14", "#ffe9a8"],
    ["#4fd8e8", "#1d7f96", "#d6f7fc"],
    ["#9a7ff0", "#5b3fb8", "#e2d9ff"],
    ["#57c785", "#2e7d4f", "#d8f5e3"],
    ["#f08a4b", "#a34d16", "#ffe3cc"],
  ][v];
  let deco = "";
  if (v === 0) deco = `<path d="M196 66 L226 14 L256 58 L286 14 L316 66 L300 96 H212 Z" fill="${cols[0]}" stroke="${cols[1]}" stroke-width="7"/>${gem(256, 66, 17, "#e24d6b")}`;
  else if (v === 1) deco = `<path d="M96 210 C30 190 8 130 14 84 C58 116 92 118 118 104 C104 150 108 182 126 204 Z" fill="${cols[0]}"/><path d="M416 210 C482 190 504 130 498 84 C454 116 420 118 394 104 C408 150 404 182 386 204 Z" fill="${cols[0]}"/>`;
  else if (v === 2) deco = gem(256, 52, 42, cols[0]) + gem(64, 256, 30, cols[0]) + gem(448, 256, 30, cols[0]) + gem(256, 460, 34, cols[0]);
  else if (v === 3) {
    let leaves = "";
    for (let i = 0; i < 7; i++) {
      const a = (140 + i * 18) * Math.PI / 180, x = 256 + 218 * Math.cos(a), y = 256 + 218 * Math.sin(a);
      leaves += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="30" ry="13" fill="${cols[0]}" transform="rotate(${(140 + i * 18 + 55)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
      const a2 = (40 - i * 18) * Math.PI / 180, x2 = 256 + 218 * Math.cos(a2), y2 = 256 + 218 * Math.sin(a2);
      leaves += `<ellipse cx="${x2.toFixed(0)}" cy="${y2.toFixed(0)}" rx="30" ry="13" fill="${cols[0]}" transform="rotate(${(40 - i * 18 - 55)} ${x2.toFixed(0)} ${y2.toFixed(0)})"/>`;
    }
    deco = leaves + gem(256, 472, 26, "#e8b84b");
  } else deco = star(256, 48, 44, cols[0]) + star(70, 110, 24, cols[2]) + star(442, 110, 24, cols[2]) + star(84, 420, 20, cols[2]) + star(428, 420, 20, cols[2]);
  return `${head(512, 512, title)}<circle cx="256" cy="256" r="206" fill="none" stroke="${cols[1]}" stroke-width="34"/><circle cx="256" cy="256" r="206" fill="none" stroke="${cols[0]}" stroke-width="20"/><circle cx="256" cy="256" r="182" fill="none" stroke="${cols[2]}" stroke-width="5"/>${deco}</svg>`;
}

// ---------- Hero Portrait: siluet abstrak 3:4 ----------
function portrait(v, title) {
  const p = [
    ["#2b2766", "#4fd8e8", "#171438", "#e8b84b"],
    ["#3d2a6e", "#9a7ff0", "#1d1540", "#4fd8e8"],
    ["#173a4d", "#57c785", "#0f2431", "#ffe9a8"],
    ["#4d2436", "#f08a4b", "#2b1420", "#ffd94d"],
    ["#27356e", "#e8b84b", "#141c40", "#9a7ff0"],
  ][v];
  const hair = [
    `<path d="M300 150 C210 150 176 240 186 360 L214 360 C206 268 232 214 300 210 C368 214 394 268 386 360 L414 360 C424 240 390 150 300 150Z" fill="${p[1]}"/>`,
    `<path d="M300 138 C226 138 196 196 204 262 L238 240 C246 196 268 180 300 180 C332 180 354 196 362 240 L396 262 C404 196 374 138 300 138Z" fill="${p[1]}"/><path d="M392 200 C440 260 436 380 408 470 L372 440 C392 360 390 280 368 228Z" fill="${p[1]}"/>`,
    `<path d="M300 142 C232 142 202 200 210 268 L246 244 C254 202 274 186 300 186 C326 186 346 202 354 244 L390 268 C398 200 368 142 300 142Z" fill="${p[1]}"/>${gem(300, 168, 20, p[3])}`,
    `<path d="M300 146 C220 146 188 224 198 330 L228 322 C224 246 250 200 300 198 C350 200 376 246 372 322 L402 330 C412 224 380 146 300 146Z" fill="${p[1]}"/><path d="M206 190 L150 120 L226 140Z M394 190 L450 120 L374 140Z" fill="${p[3]}"/>`,
    `<path d="M300 140 C228 140 198 204 206 276 L240 250 C248 204 270 184 300 184 C330 184 352 204 360 250 L394 276 C402 204 372 140 300 140Z" fill="${p[1]}"/><circle cx="300" cy="128" r="30" fill="${p[1]}"/>`,
  ][v];
  return `${head(600, 800, title)}<rect width="600" height="800" fill="${p[0]}"/><path d="M90 800 V300 A210 210 0 0 1 510 300 V800 Z" fill="${p[2]}" opacity="0.65"/><circle cx="300" cy="300" r="150" fill="${p[1]}" opacity="0.22"/>${star(118, 140, 20, p[3])}${star(486, 190, 15, p[3])}<path d="M120 800 C140 620 210 540 300 540 C390 540 460 620 480 800 Z" fill="${p[2]}"/><path d="M120 800 C140 620 210 540 300 540 C390 540 460 620 480 800 L430 800 C414 668 366 596 300 596 C234 596 186 668 170 800Z" fill="${p[1]}" opacity="0.35"/><ellipse cx="300" cy="356" rx="96" ry="118" fill="#e8c39a"/>${hair}${gem(300, 640, 34, p[3])}<rect x="0" y="748" width="600" height="52" fill="#100e28"/><text x="300" y="782" text-anchor="middle" font-family="sans-serif" font-size="24" letter-spacing="6" fill="#a7a3d1">CONTOH</text></svg>`;
}

// ---------- Splash Art: komposisi lanskap abstrak 16:9 ----------
function splash(v, title) {
  const p = [
    ["#3d2a6e", "#f08a4b", "#241a4a", "#171438"],
    ["#173a4d", "#4fd8e8", "#12303f", "#0c1f2a"],
    ["#1d2a5e", "#dfe6ff", "#27356e", "#141c40"],
  ][v];
  const celestial = v === 2
    ? `<path d="M1050 90 A84 84 0 1 0 1050 258 A66 66 0 1 1 1050 90Z" fill="${p[1]}"/>`
    : `<circle cx="1010" cy="168" r="86" fill="${p[1]}"/><circle cx="1010" cy="168" r="118" fill="${p[1]}" opacity="0.25"/>`;
  return `${head(1280, 720, title)}<rect width="1280" height="720" fill="${p[0]}"/>${celestial}${star(180, 120, 18, "#ffffff")}${star(420, 80, 13, "#ffffff")}${star(760, 130, 15, "#ffffff")}<path d="M0 520 L300 300 L520 470 L760 260 L1010 480 L1280 340 V720 H0Z" fill="${p[2]}"/><path d="M0 620 L360 450 L680 600 L980 440 L1280 580 V720 H0Z" fill="${p[3]}"/><g fill="#0e0c26"><circle cx="640" cy="356" r="42"/><path d="M640 398 C586 398 556 470 548 620 L596 620 L612 500 L628 620 H700 L668 500 L684 620 H732 C724 470 694 398 640 398Z"/><path d="M700 430 L842 300 L866 326 L728 478Z"/><path d="M580 430 C500 500 470 590 476 660 L548 620 C540 540 552 480 580 430Z"/></g>${gem(640, 452, 22, p[1])}<rect x="0" y="668" width="1280" height="52" fill="#100e28" opacity="0.85"/><text x="640" y="702" text-anchor="middle" font-family="sans-serif" font-size="24" letter-spacing="6" fill="#a7a3d1">CONTOH</text></svg>`;
}

// ---------- Skill Icon ----------
function skill(v, title) {
  const p = [["#4d2436", "#f08a4b", "#ffd94d"], ["#173a4d", "#4fd8e8", "#d6f7fc"], ["#27356e", "#e8b84b", "#ffe9a8"]][v];
  const sym = [
    `<path d="M128 34 C158 84 196 104 196 156 A68 68 0 1 1 60 156 C60 118 84 100 96 70 C106 92 118 102 128 106 C120 78 120 54 128 34Z" fill="${p[1]}"/><path d="M128 108 C146 134 162 144 162 170 A34 34 0 1 1 94 170 C94 146 112 132 128 108Z" fill="${p[2]}"/>`,
    `<polygon points="146,22 66,146 118,146 102,234 196,100 140,100" fill="${p[1]}" stroke="${p[2]}" stroke-width="6" stroke-linejoin="round"/>`,
    `<path d="M128 30 L204 58 V128 C204 182 170 214 128 230 C86 214 52 182 52 128 V58Z" fill="${p[1]}"/><path d="M128 52 L182 72 V128 C182 168 158 192 128 204 C98 192 74 168 74 128 V72Z" fill="${p[0]}"/>${star(128, 128, 36, p[2])}`,
  ][v];
  return `${head(256, 256, title)}<rect x="10" y="10" width="236" height="236" rx="34" fill="${p[0]}" stroke="${p[1]}" stroke-width="8"/>${sym}</svg>`;
}

// ---------- Rank Icon: emblem ----------
function rank(v, title) {
  const p = v === 0 ? ["#c7cede", "#7d879c", "#eef2f8", "#4fd8e8"] : ["#e8b84b", "#9a6b14", "#ffe9a8", "#e24d6b"];
  let wings = "";
  for (let i = 0; i < 3; i++) {
    wings += `<path d="M150 ${196 + i * 44} C92 ${176 + i * 40} 48 ${196 + i * 34} 26 ${248 + i * 30} C78 ${252 + i * 30} 122 ${248 + i * 36} 154 ${238 + i * 42}Z" fill="${p[0]}"/>`;
    wings += `<path d="M362 ${196 + i * 44} C420 ${176 + i * 40} 464 ${196 + i * 34} 486 ${248 + i * 30} C434 ${252 + i * 30} 390 ${248 + i * 36} 358 ${238 + i * 42}Z" fill="${p[0]}"/>`;
  }
  return `${head(512, 512, title)}${wings}<path d="M256 56 L392 108 V252 C392 356 332 424 256 462 C180 424 120 356 120 252 V108Z" fill="${p[1]}"/><path d="M256 84 L364 126 V250 C364 338 316 396 256 428 C196 396 148 338 148 250 V126Z" fill="${p[0]}"/><path d="M256 112 L336 144 V250 C336 320 300 368 256 396 C212 368 176 320 176 250 V144Z" fill="#1d1a42"/>${star(256, 228, 66, p[2])}${gem(256, 330, 30, p[3])}<path d="M196 92 L226 52 L256 86 L286 52 L316 92 L302 116 H210Z" fill="${p[2]}"/></svg>`;
}

// ---------- Metadata ----------
const CATS = {
  "battle-emote": ["Battle Emote", 512, 512, emote],
  "avatar-border": ["Avatar Border", 512, 512, border],
  "hero-portrait": ["Hero Portrait", 600, 800, portrait],
  "splash-art": ["Splash Art", 1280, 720, splash],
  "skill-icon": ["Skill Icon", 256, 256, skill],
  "rank-icon": ["Rank Icon", 512, 512, rank],
};
// [kategori, nama, hero, event, tahun, tanggal, tags]
const ITEMS = [
  ["battle-emote", "Emote Contoh 01 — Senyum Bintang", "Layla", "Contoh Event Musiman", 2026, "2026-12-20", ["senyum", "bintang", "lucu"]],
  ["battle-emote", "Emote Contoh 02 — Kedip Daun", "Nana", "Contoh Event Musiman", 2026, "2026-12-18", ["kedip", "daun", "lucu"]],
  ["battle-emote", "Emote Contoh 03 — Ngantuk Bulan", "Kagura", "Contoh Starlight", 2026, "2026-12-15", ["ngantuk", "bulan", "malam"]],
  ["battle-emote", "Emote Contoh 04 — Kacamata Keren", "Saber", "Koleksi Dasar Contoh", 2025, "2026-12-10", ["kacamata", "keren"]],
  ["battle-emote", "Emote Contoh 05 — Tanduk Kecil", "Alucard", "Contoh Event Kolaborasi", 2026, "2026-12-08", ["tanduk", "jahil"]],
  ["battle-emote", "Emote Contoh 06 — Tertawa Lebar", "Franco", "Koleksi Dasar Contoh", 2025, "2026-12-02", ["tertawa", "lucu"]],
  ["avatar-border", "Border Contoh 01 — Mahkota Emas", "Tigreal", "Contoh Starlight", 2026, "2026-12-21", ["mahkota", "emas", "frame"]],
  ["avatar-border", "Border Contoh 02 — Sayap Langit", "Miya", "Contoh Event Musiman", 2026, "2026-12-17", ["sayap", "langit", "frame"]],
  ["avatar-border", "Border Contoh 03 — Kristal Ungu", "Karina", "Contoh Event Kolaborasi", 2026, "2026-12-12", ["kristal", "ungu", "frame"]],
  ["avatar-border", "Border Contoh 04 — Daun Laurel", "Eudora", "Koleksi Dasar Contoh", 2025, "2026-12-05", ["daun", "laurel", "frame"]],
  ["avatar-border", "Border Contoh 05 — Bintang Fajar", "Zilong", "Contoh Event Musiman", 2026, "2026-11-28", ["bintang", "fajar", "frame"]],
  ["hero-portrait", "Portrait Contoh 01 — Penjaga Fajar", "Layla", "Koleksi Dasar Contoh", 2026, "2026-12-22", ["portrait", "fajar", "siluet"]],
  ["hero-portrait", "Portrait Contoh 02 — Rambut Ungu", "Karina", "Contoh Starlight", 2026, "2026-12-14", ["portrait", "ungu", "siluet"]],
  ["hero-portrait", "Portrait Contoh 03 — Permata Hijau", "Nana", "Koleksi Dasar Contoh", 2025, "2026-12-06", ["portrait", "permata", "siluet"]],
  ["hero-portrait", "Portrait Contoh 04 — Tanduk Senja", "Alucard", "Contoh Event Kolaborasi", 2026, "2026-11-30", ["portrait", "senja", "siluet"]],
  ["hero-portrait", "Portrait Contoh 05 — Sanggul Emas", "Kagura", "Contoh Starlight", 2026, "2026-11-25", ["portrait", "emas", "siluet"]],
  ["splash-art", "Splash Contoh 01 — Lembah Senja", "Miya", "Contoh Starlight", 2026, "2026-12-19", ["splash", "senja", "lanskap"]],
  ["splash-art", "Splash Contoh 02 — Puncak Badai", "Zilong", "Contoh Event Musiman", 2026, "2026-12-11", ["splash", "badai", "lanskap"]],
  ["splash-art", "Splash Contoh 03 — Danau Bulan", "Kagura", "Contoh Event Kolaborasi", 2026, "2026-12-03", ["splash", "bulan", "lanskap"]],
  ["skill-icon", "Skill Contoh 01 — Api Berputar", "Eudora", "Koleksi Dasar Contoh", 2026, "2026-12-16", ["skill", "api"]],
  ["skill-icon", "Skill Contoh 02 — Petir Cepat", "Saber", "Koleksi Dasar Contoh", 2026, "2026-12-09", ["skill", "petir"]],
  ["skill-icon", "Skill Contoh 03 — Perisai Rank", "Tigreal", "Koleksi Dasar Contoh", 2025, "2026-11-27", ["skill", "perisai", "rank"]],
  ["rank-icon", "Rank Contoh 01 — Emblem Perak", "Semua hero", "Koleksi Dasar Contoh", 2026, "2026-12-13", ["rank", "emblem", "perak"]],
  ["rank-icon", "Rank Contoh 02 — Emblem Emas", "Semua hero", "Koleksi Dasar Contoh", 2026, "2026-12-23", ["rank", "emblem", "emas"]],
];

const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const counters = {};
const assets = [];
for (const [cat, name, hero, event, year, addedAt, tags] of ITEMS) {
  const idx = counters[cat] = (counters[cat] ?? 0);
  counters[cat]++;
  const [catName, w, h, draw] = CATS[cat];
  const slug = slugify(name);
  const svg = draw(idx, name);
  const file = `assets/sample/${slug}.svg`;
  await writeFile(path.join(outDir, `${slug}.svg`), svg);
  const { size } = await stat(path.join(outDir, `${slug}.svg`));
  assets.push({ slug, name, category: cat, categoryName: catName, hero, event, year, format: "SVG", width: w, height: h, sizeBytes: size, addedAt, tags, thumb: file, file, isSample: true });
}

const ts = `// Katalog asset DawnVault. File ini dihasilkan scripts/generate-samples.mjs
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

export const assets: AssetItem[] = ${JSON.stringify(assets, null, 2)};

export const heroes: string[] = [...new Set(assets.map((a) => a.hero))].sort((a, b) => a.localeCompare(b));

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1).replace(".", ",") + " KB";
  return (bytes / (1024 * 1024)).toFixed(2).replace(".", ",") + " MB";
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}
`;
await writeFile(path.join(root, "src/data/assets.ts"), ts);
console.log(`OK: ${assets.length} asset contoh ditulis ke public/assets/sample/ + src/data/assets.ts`);
for (const c of Object.keys(CATS)) console.log(`- ${CATS[c][0]}: ${counters[c]}`);
