// Buat ZIP pack per kategori dari assets-src untuk diupload manual sebagai
// asset GitHub Release (mirror MediaFire/Drive opsional). Script ini hanya
// membuat file lokal di packs/ — tidak mengupload apa pun.
//
// ZIP ditulis sendiri (store method + CRC32, sama seperti ZIP di browser):
// PNG/WebP sudah terkompresi, jadi store tidak membuang banyak ruang dan
// tidak butuh library tambahan. Isi ZIP: file asli kategori itu saja
// (thumbnail tidak ikut).
//
// Output: packs/dawnvault-<kategori>.zip + packs/manifest.json berisi
// nama file, ukuran, sha256, template URL Release, dan slot mirror kosong.
//
// Pakai: npm run make-packs [-- --input folder --out folder --tag packs-v1]
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { argVal, CATEGORY_NAMES, formatBytes, scanAssetsSrc } from "./lib/assets-src.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const inputDir = path.resolve(root, argVal(args, "--input", "assets-src"));
const outDir = path.resolve(root, argVal(args, "--out", "packs"));
const releaseTag = argVal(args, "--tag", "packs-v1");
const RELEASES_BASE =
  "https://github.com/ditahun2014/assets-ml-muse/releases/download";
const RELEASE_MAX_BYTES = 2 * 1024 * 1024 * 1024; // batas asset Release < 2 GiB

/* ---------- ZIP store method (tanpa library) ---------- */
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();
function crc32(buf) {
  let crc = -1;
  for (let i = 0; i < buf.length; i++) crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ buf[i]) & 0xff];
  return (crc ^ -1) >>> 0;
}
function buildZip(entries) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBytes = Buffer.from(name, "utf8");
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); // versi
    local.writeUInt16LE(0x0800, 6); // flag UTF-8
    local.writeUInt16LE(0, 8); // metode store
    local.writeUInt16LE(0, 10); // jam
    local.writeUInt16LE(0x21, 12); // tanggal 1980-01-01
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBytes.length, 26);
    chunks.push(local, nameBytes, data);

    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(0, 10);
    cen.writeUInt16LE(0, 12);
    cen.writeUInt16LE(0x21, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBytes.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const centralBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, centralBuf, end]);
}

/* ---------- Buat pack per kategori ---------- */
let scan;
try {
  scan = await scanAssetsSrc(inputDir);
} catch (err) {
  console.error(err.message);
  console.error("Buat folder assets-src/<kategori>/ lalu isi file asset-nya.");
  process.exit(1);
}
for (const w of scan.warnings) console.log(`Peringatan: ${w}`);
if (!scan.items.length) {
  console.error("Tidak ada file asset ditemukan, tidak ada pack dibuat.");
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
const manifest = { generatedAt: new Date().toISOString(), releaseTag, packs: [] };

for (const cat of Object.keys(CATEGORY_NAMES)) {
  const items = scan.items.filter((i) => i.category === cat);
  if (!items.length) {
    console.log(`- ${CATEGORY_NAMES[cat]}: kosong, dilewati.`);
    continue;
  }
  const entries = [];
  for (const item of items) {
    entries.push({ name: item.fileName, data: await readFile(item.fullPath) });
  }
  const zip = buildZip(entries);
  const fileName = `dawnvault-${cat}.zip`;
  await writeFile(path.join(outDir, fileName), zip);
  const sha256 = createHash("sha256").update(zip).digest("hex");
  manifest.packs.push({
    category: cat,
    fileName,
    fileCount: items.length,
    sizeBytes: zip.length,
    sha256,
    releaseTag,
    releaseUrl: `${RELEASES_BASE}/${releaseTag}/${fileName}`,
    mirrors: [], // isi manual setelah upload mirror, mis. {label:"MediaFire",url:"..."}
  });
  console.log(
    `- ${CATEGORY_NAMES[cat]}: ${fileName} (${items.length} file, ${formatBytes(zip.length)}, sha256 ${sha256.slice(0, 12)}…)`
  );
  if (zip.length >= RELEASE_MAX_BYTES) {
    console.log(
      `  Peringatan: pack ini >= 2 GiB, melebihi batas satu asset GitHub Release. Pecah per sub-kategori/hero.`
    );
  }
}

await writeFile(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`Manifest: ${path.relative(root, path.join(outDir, "manifest.json"))}`);
console.log("Langkah berikutnya (manual, lihat README): buat GitHub Release dengan");
console.log(`tag "${releaseTag}", upload ZIP di ${path.relative(root, outDir)}/ sebagai asset,`);
console.log("lalu aktifkan pack di src/data/packs.ts (available + sizeBytes dari manifest).");
