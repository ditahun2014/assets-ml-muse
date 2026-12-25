// Pemindaian bersama folder pack asset asli (dipakai importer,
// prepare-pages-assets, dan make-packs).
//
// Struktur sumber:
//   assets-src/<kategori>/<file>.png            file asli
//   assets-src/<kategori>/thumbs/<file>.webp    thumbnail opsional (nama dasar sama)
//
// Struktur tujuan di proyek Pages file:
//   files/<kategori>/<file>.png
//   thumbs/<kategori>/<file>.webp
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

export const CATEGORY_NAMES = {
  "battle-emote": "Battle Emote",
  "avatar-border": "Avatar Border",
  "hero-portrait": "Hero Portrait",
  "splash-art": "Splash Art",
  "skill-icon": "Skill Icon",
  "rank-icon": "Rank Icon",
};
export const EXTS = new Set([".png", ".webp", ".jpg", ".jpeg", ".svg"]);

// Batas Cloudflare Pages paket gratis (per proyek).
export const PAGES_MAX_FILES = 20_000;
export const PAGES_MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MiB

export function argVal(args, flag, fallback) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace(".", ",")} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2).replace(".", ",")} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2).replace(".", ",")} GB`;
}

/**
 * Pindai assets-src. Mengembalikan { items, warnings } dengan item:
 * { category, fileName, fullPath, sizeBytes, relFile, thumbName, thumbPath,
 *   thumbSizeBytes, relThumb }
 * relFile/relThumb adalah path relatif katalog (files/... dan thumbs/...).
 * thumb* null bila tidak ada thumbnail terpisah.
 */
export async function scanAssetsSrc(inputDir) {
  const warnings = [];
  const items = [];
  let categoryDirs;
  try {
    categoryDirs = (await readdir(inputDir, { withFileTypes: true }))
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();
  } catch {
    throw new Error(`Folder input tidak ditemukan: ${inputDir}`);
  }

  for (const cat of categoryDirs) {
    if (!CATEGORY_NAMES[cat]) {
      warnings.push(
        `Folder "${cat}" bukan kategori dikenal, dilewati. Kategori valid: ${Object.keys(CATEGORY_NAMES).join(", ")}`
      );
      continue;
    }
    const dir = path.join(inputDir, cat);

    // Thumbnail opsional di <kategori>/thumbs/, dicocokkan per nama dasar.
    const thumbsByBase = new Map();
    try {
      for (const t of (await readdir(path.join(dir, "thumbs"))).sort()) {
        if (EXTS.has(path.extname(t).toLowerCase())) {
          thumbsByBase.set(path.basename(t, path.extname(t)), t);
        }
      }
    } catch {
      // tidak ada folder thumbs, tidak apa-apa
    }

    const files = (await readdir(dir))
      .filter((f) => EXTS.has(path.extname(f).toLowerCase()))
      .sort();
    const usedThumbs = new Set();
    for (const fileName of files) {
      const fullPath = path.join(dir, fileName);
      const { size } = await stat(fullPath);
      const base = path.basename(fileName, path.extname(fileName));
      const thumbName = thumbsByBase.get(base) ?? null;
      let thumbPath = null;
      let thumbSizeBytes = null;
      if (thumbName) {
        usedThumbs.add(thumbName);
        thumbPath = path.join(dir, "thumbs", thumbName);
        thumbSizeBytes = (await stat(thumbPath)).size;
      }
      items.push({
        category: cat,
        fileName,
        fullPath,
        sizeBytes: size,
        relFile: `files/${cat}/${fileName}`,
        thumbName,
        thumbPath,
        thumbSizeBytes,
        relThumb: thumbName ? `thumbs/${cat}/${thumbName}` : null,
      });
    }
    for (const t of thumbsByBase.values()) {
      if (!usedThumbs.has(t)) {
        warnings.push(`${cat}/thumbs/${t}: thumbnail tanpa file asli yang cocok, dilewati.`);
      }
    }
  }
  return { items, warnings };
}

/** Ringkasan jumlah file (asli + thumbnail) dan total ukuran. */
export function summarize(items) {
  const fileCount = items.length + items.filter((i) => i.thumbPath).length;
  const totalBytes = items.reduce((n, i) => n + i.sizeBytes + (i.thumbSizeBytes ?? 0), 0);
  return { fileCount, totalBytes };
}

/**
 * Validasi batas Pages gratis. extraFiles = file tambahan di output
 * (index.html, _headers). Mengembalikan daftar pelanggaran (string).
 */
export function pagesLimitViolations(items, { extraFiles = 0, maxFiles = PAGES_MAX_FILES, maxFileBytes = PAGES_MAX_FILE_BYTES } = {}) {
  const violations = [];
  const { fileCount } = summarize(items);
  const total = fileCount + extraFiles;
  if (total > maxFiles) {
    violations.push(
      `Total file ${total.toLocaleString("id-ID")} melebihi batas Pages gratis ${maxFiles.toLocaleString("id-ID")} file per proyek.`
    );
  }
  for (const i of items) {
    if (i.sizeBytes > maxFileBytes) {
      violations.push(`${i.relFile}: ${formatBytes(i.sizeBytes)} melebihi batas ${formatBytes(maxFileBytes)} per file.`);
    }
    if (i.thumbSizeBytes != null && i.thumbSizeBytes > maxFileBytes) {
      violations.push(`${i.relThumb}: ${formatBytes(i.thumbSizeBytes)} melebihi batas ${formatBytes(maxFileBytes)} per file.`);
    }
  }
  return violations;
}
