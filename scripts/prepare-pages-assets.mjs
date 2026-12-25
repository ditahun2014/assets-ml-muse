// Siapkan folder siap upload ke proyek Cloudflare Pages khusus file asset
// (Direct Upload, tanpa kartu kredit). Script ini HANYA menyiapkan folder
// lokal — tidak membuat proyek, tidak mengupload apa pun.
//
//   assets-src/<kategori>/*.png          -> dist-assets/files/<kategori>/*.png
//   assets-src/<kategori>/thumbs/*.webp  -> dist-assets/thumbs/<kategori>/*.webp
//   + dist-assets/index.html  (halaman penanda, proyek tidak kosong)
//   + dist-assets/_headers    (CORS + cache + disposition)
//
// Validasi batas Pages gratis: total file <= 20.000, tiap file <= 25 MiB.
// Bila melanggar: daftar pelanggaran dicetak dan exit non-zero, output
// tidak ditulis.
//
// Pakai: npm run prepare-pages-assets [-- --input folder --out folder]
// Upload manual sesudahnya (lihat README):
//   npx wrangler pages deploy dist-assets --project-name assets-ml-files
import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  argVal,
  formatBytes,
  pagesLimitViolations,
  scanAssetsSrc,
  summarize,
} from "./lib/assets-src.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const inputDir = path.resolve(root, argVal(args, "--input", "assets-src"));
const outDir = path.resolve(root, argVal(args, "--out", "dist-assets"));

let scan;
try {
  scan = await scanAssetsSrc(inputDir);
} catch (err) {
  console.error(err.message);
  console.error("Buat folder assets-src/<kategori>/ lalu isi file asset-nya.");
  process.exit(1);
}
const { items, warnings } = scan;
for (const w of warnings) console.log(`Peringatan: ${w}`);

if (!items.length) {
  console.error("Tidak ada file asset ditemukan, tidak ada yang disiapkan.");
  process.exit(1);
}

// +2 file tambahan di output: index.html dan _headers.
const violations = pagesLimitViolations(items, { extraFiles: 2 });
if (violations.length) {
  console.error("Batas Cloudflare Pages gratis terlampaui, output TIDAK ditulis:");
  for (const v of violations) console.error(`- ${v}`);
  console.error(
    "Kurangi jumlah/ukuran file (file besar tetap bisa masuk ZIP pack GitHub " +
      "Releases), atau pecah katalog ke lebih dari satu proyek file."
  );
  process.exit(1);
}

// Output dibangun ulang dari nol agar tidak ada file basi tertinggal.
await rm(outDir, { recursive: true, force: true });
for (const item of items) {
  const destFile = path.join(outDir, item.relFile);
  await mkdir(path.dirname(destFile), { recursive: true });
  await copyFile(item.fullPath, destFile);
  if (item.thumbPath) {
    const destThumb = path.join(outDir, item.relThumb);
    await mkdir(path.dirname(destThumb), { recursive: true });
    await copyFile(item.thumbPath, destThumb);
  }
}

await writeFile(
  path.join(outDir, "index.html"),
  `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>DawnVault — penyimpanan file</title>
<style>body{background:#000;color:#ededed;font-family:ui-monospace,monospace;padding:48px 24px;line-height:1.6}a{color:#5b9cf0}</style>
</head>
<body>
<p>Ini proyek penyimpanan file asset DawnVault. Katalognya ada di
<a href="https://assets-ml-muse.pages.dev/">assets-ml-muse.pages.dev</a>.</p>
</body>
</html>
`
);

// /files/*  : unduhan langsung (attachment) + CORS agar fitur ZIP hasil
//             filter di situs utama bisa fetch lintas origin. Header
//             attachment diabaikan browser saat file dipakai sebagai
//             <img> pratinjau, jadi modal/detail tetap tampil.
// /thumbs/* : pratinjau galeri, tanpa attachment.
// Cache immutable: nama file dianggap tidak pernah berubah isinya; bila
// asset diganti, beri nama file baru agar pengunjung tidak dapat versi lama.
await writeFile(
  path.join(outDir, "_headers"),
  `/files/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=31536000, immutable
  Content-Disposition: attachment

/thumbs/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=31536000, immutable

/*
  X-Content-Type-Options: nosniff
`
);

const { fileCount, totalBytes } = summarize(items);
console.log(
  `OK: ${items.length} asset (${fileCount} file termasuk thumbnail, total ${formatBytes(totalBytes)}) ` +
    `disiapkan di ${path.relative(root, outDir)}/ (+ index.html, _headers).`
);
console.log("Batas Pages gratis terpenuhi: <= 20.000 file, tiap file <= 25 MiB.");
console.log("Langkah berikutnya (manual, lihat README): buat proyek Pages Direct Upload");
console.log("terpisah lalu upload folder ini, mis.:");
console.log(`  npx wrangler pages deploy ${path.relative(root, outDir)} --project-name assets-ml-files`);
