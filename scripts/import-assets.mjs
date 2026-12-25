// Importer katalog asset DawnVault.
//
// Memindai folder per kategori:
//   assets-src/battle-emote/*.png            file asli
//   assets-src/battle-emote/thumbs/*.webp    thumbnail opsional (nama dasar sama)
//   ... avatar-border, hero-portrait, splash-art, skill-icon, rank-icon
// (ekstensi yang diterima: png, webp, jpg, jpeg, svg)
//
// Katalog hasil memakai PATH RELATIF sesuai struktur proyek Pages file:
//   file:  "files/<kategori>/<nama>.png"
//   thumb: "thumbs/<kategori>/<nama>.webp"  (tanpa thumbnail: sama dengan file)
// URL final dirakit resolveAssetUrl di src/data/site.ts, jadi katalog tidak
// perlu diubah saat pindah host.
//
// Hasilnya ditulis ke catalog.generated.json untuk DIREVIEW dulu — script ini
// tidak pernah menimpa src/data/assets.ts secara diam-diam. Setelah hasilnya
// dicek (nama, hero, event dilengkapi manual), salin isinya ke katalog utama,
// lalu siapkan upload file dengan npm run prepare-pages-assets dan ZIP pack
// dengan npm run make-packs (lihat README, penyimpanan tanpa kartu).
//
// Pakai: npm run import-assets [-- --input folder --out file.json]
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  argVal,
  CATEGORY_NAMES,
  formatBytes,
  pagesLimitViolations,
  scanAssetsSrc,
  summarize,
} from "./lib/assets-src.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const inputDir = path.resolve(root, argVal(args, "--input", "assets-src"));
const outFile = path.resolve(root, argVal(args, "--out", "catalog.generated.json"));

const slugify = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const titleize = (s) =>
  s.replace(/[-_]+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());

async function pngSize(file) {
  const buf = await readFile(file);
  // PNG: 8 byte signature, lalu chunk IHDR (width di offset 16, height 20).
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  return { width: null, height: null };
}

async function svgSize(file) {
  const text = await readFile(file, "utf8");
  const vb = text.match(/viewBox\s*=\s*"([\d.\s-]+)"/);
  if (vb) {
    const parts = vb[1].trim().split(/\s+/).map(Number);
    if (parts.length === 4) return { width: parts[2], height: parts[3] };
  }
  const w = text.match(/\bwidth\s*=\s*"([\d.]+)/);
  const h = text.match(/\bheight\s*=\s*"([\d.]+)/);
  return { width: w ? Number(w[1]) : null, height: h ? Number(h[1]) : null };
}

let scan;
try {
  scan = await scanAssetsSrc(inputDir);
} catch (err) {
  console.error(err.message);
  console.error("Buat folder assets-src/<kategori>/ lalu isi file asset-nya.");
  process.exit(1);
}
const warnings = [...scan.warnings];
const today = new Date().toISOString().slice(0, 10);
const catalog = [];

for (const item of scan.items) {
  const ext = path.extname(item.fileName).toLowerCase();
  const base = path.basename(item.fileName, ext);
  const dims =
    ext === ".png" ? await pngSize(item.fullPath)
    : ext === ".svg" ? await svgSize(item.fullPath)
    : { width: null, height: null };
  if (dims.width == null) {
    warnings.push(`${item.category}/${item.fileName}: dimensi tidak terbaca otomatis, isi manual.`);
  }
  catalog.push({
    slug: slugify(`${item.category}-${base}`),
    name: titleize(base),
    category: item.category,
    categoryName: CATEGORY_NAMES[item.category],
    hero: "",
    event: "",
    year: new Date().getFullYear(),
    format: ext.slice(1).toUpperCase().replace("JPEG", "JPG"),
    width: dims.width,
    height: dims.height,
    sizeBytes: item.sizeBytes,
    addedAt: today,
    tags: [],
    thumb: item.relThumb ?? item.relFile,
    file: item.relFile,
    isSample: false,
    sourcePath: path.relative(root, item.fullPath),
  });
}

await writeFile(outFile, JSON.stringify(catalog, null, 2) + "\n");
const { fileCount, totalBytes } = summarize(scan.items);
console.log(`OK: ${catalog.length} asset dipindai dari ${path.relative(root, inputDir)}/`);
for (const cat of Object.keys(CATEGORY_NAMES)) {
  const n = catalog.filter((a) => a.category === cat).length;
  if (n) console.log(`- ${CATEGORY_NAMES[cat]}: ${n}`);
}
console.log(
  `Total ${fileCount.toLocaleString("id-ID")} file (termasuk thumbnail), ${formatBytes(totalBytes)}.`
);
console.log(`Hasil review: ${path.relative(root, outFile)} (katalog utama TIDAK diubah)`);
for (const w of warnings) console.log(`Peringatan: ${w}`);

// +2: index.html dan _headers yang ditambahkan prepare-pages-assets.
const violations = pagesLimitViolations(scan.items, { extraFiles: 2 });
for (const v of violations) console.log(`Peringatan batas Pages: ${v}`);
if (!violations.length && catalog.length) {
  console.log("Batas Pages gratis terpenuhi: <= 20.000 file, tiap file <= 25 MiB.");
}
