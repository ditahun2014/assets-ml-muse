// Importer katalog asset DawnVault.
//
// Memindai folder per kategori:
//   assets-src/battle-emote/*.png
//   assets-src/avatar-border/*.png
//   assets-src/hero-portrait/*.png
//   assets-src/splash-art/*.png
//   assets-src/skill-icon/*.png
//   assets-src/rank-icon/*.png
// (ekstensi yang diterima: png, webp, jpg, jpeg, svg)
//
// Hasilnya ditulis ke catalog.generated.json untuk DIREVIEW dulu — script ini
// tidak pernah menimpa src/data/assets.ts secara diam-diam. Setelah hasilnya
// dicek (nama, hero, event dilengkapi manual), salin isinya ke katalog utama
// dan pindahkan file-nya ke public/assets/ atau unggah ke Cloudflare R2.
//
// Pakai: npm run import-assets [-- --input folder --out file.json]
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const argVal = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const inputDir = path.resolve(root, argVal("--input", "assets-src"));
const outFile = path.resolve(root, argVal("--out", "catalog.generated.json"));

const CATEGORY_NAMES = {
  "battle-emote": "Battle Emote",
  "avatar-border": "Avatar Border",
  "hero-portrait": "Hero Portrait",
  "splash-art": "Splash Art",
  "skill-icon": "Skill Icon",
  "rank-icon": "Rank Icon",
};
const EXTS = new Set([".png", ".webp", ".jpg", ".jpeg", ".svg"]);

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

const today = new Date().toISOString().slice(0, 10);
const catalog = [];
const warnings = [];

let categoryDirs = [];
try {
  categoryDirs = (await readdir(inputDir, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
} catch {
  console.error(`Folder input tidak ditemukan: ${inputDir}`);
  console.error("Buat folder assets-src/<kategori>/ lalu isi file asset-nya.");
  process.exit(1);
}

for (const cat of categoryDirs) {
  if (!CATEGORY_NAMES[cat]) {
    warnings.push(`Folder "${cat}" bukan kategori dikenal, dilewati. Kategori valid: ${Object.keys(CATEGORY_NAMES).join(", ")}`);
    continue;
  }
  const dir = path.join(inputDir, cat);
  const files = (await readdir(dir)).filter((f) => EXTS.has(path.extname(f).toLowerCase())).sort();
  for (const file of files) {
    const full = path.join(dir, file);
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, ext);
    const { size } = await stat(full);
    const dims = ext === ".png" ? await pngSize(full) : ext === ".svg" ? await svgSize(full) : { width: null, height: null };
    if (dims.width == null) warnings.push(`${cat}/${file}: dimensi tidak terbaca otomatis, isi manual.`);
    catalog.push({
      slug: slugify(`${cat}-${base}`),
      name: titleize(base),
      category: cat,
      categoryName: CATEGORY_NAMES[cat],
      hero: "",
      event: "",
      year: new Date().getFullYear(),
      format: ext.slice(1).toUpperCase().replace("JPEG", "JPG"),
      width: dims.width,
      height: dims.height,
      sizeBytes: size,
      addedAt: today,
      tags: [],
      thumb: `/assets/${cat}/${file}`,
      file: `/assets/${cat}/${file}`,
      isSample: false,
      sourcePath: path.relative(root, full),
    });
  }
}

await writeFile(outFile, JSON.stringify(catalog, null, 2) + "\n");
console.log(`OK: ${catalog.length} asset dipindai dari ${path.relative(root, inputDir)}/`);
for (const cat of Object.keys(CATEGORY_NAMES)) {
  const n = catalog.filter((a) => a.category === cat).length;
  if (n) console.log(`- ${CATEGORY_NAMES[cat]}: ${n}`);
}
console.log(`Hasil review: ${path.relative(root, outFile)} (katalog utama TIDAK diubah)`);
for (const w of warnings) console.log(`Peringatan: ${w}`);
