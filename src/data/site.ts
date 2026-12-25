// Placeholder terpusat di sini:
// - domain: sudah domain publik asli (canonical, sitemap, robots mengikuti ini)
// - takedownEmail: masih placeholder, ganti dengan email yang benar-benar dipantau
export const site = {
  name: "DawnVault",
  tagline: "Arsip asset MLBB fan-made",
  description:
    "DawnVault adalah arsip fan-made untuk mencari dan mengunduh asset Mobile Legends: battle emote, avatar border, hero portrait, splash art, skill icon, dan rank icon. Prototipe ini berisi asset contoh orisinal.",
  domain: "https://assets-ml-muse.pages.dev",
  takedownEmail: "takedown@example.com",
  isPrototype: true,
};

// ---------------------------------------------------------------------------
// Penyimpanan file asset: struktur TANPA kartu kredit
//   file satuan + thumbnail -> proyek Cloudflare Pages terpisah (Direct Upload)
//   ZIP pack per kategori   -> GitHub Releases repo ini
//   mirror ZIP (opsional)   -> MediaFire / Google Drive, diisi manual di packs.ts
// Cloudflare R2 sengaja TIDAK dipakai: aktivasinya mewajibkan verifikasi
// metode pembayaran, dan pemilik tidak mau mencampur kartu/akun lain ke
// proyek asset fan-made yang berisiko takedown.
//
// Katalog (assets.ts) hanya menyimpan PATH RELATIF, mis.
//   file:  "files/battle-emote/emote-foo.png"
//   thumb: "thumbs/battle-emote/emote-foo.webp"  (opsional; kosong = pakai file)
// Pindah host cukup ganti konfigurasi di bawah, katalog tidak disentuh.
export type StorageMode = "local" | "pages";

export const storage = {
  // "local": file disajikan dari situs ini sendiri (public/), mode prototipe
  //          dengan 24 asset contoh. Ini default agar contoh tetap jalan.
  // "pages": file disajikan dari proyek Pages terpisah di assetBaseUrl.
  //          Ganti ke "pages" HANYA setelah proyek file itu benar-benar
  //          dibuat dan diisi (lihat README, bagian penyimpanan tanpa kartu).
  mode: "local" as StorageMode,

  // PLACEHOLDER: proyek Pages file ini BELUM dibuat. Nama saran saat membuat
  // proyek Direct Upload terpisah: assets-ml-files. Sesuaikan bila nama
  // proyek/domainnya berbeda.
  assetBaseUrl: "https://assets-ml-files.pages.dev",

  // ZIP pack di GitHub Releases repo situs ini. URL final pack:
  //   {releasesBaseUrl}/{releaseTag}/{namaFileZip}
  releasesBaseUrl:
    "https://github.com/ditahun2014/assets-ml-muse/releases/download",
  // PLACEHOLDER: tag release pack, sesuaikan dengan release yang dibuat.
  releaseTag: "packs-v1",
};

const isAbsoluteUrl = (p: string) => /^(https?:)?\/\//i.test(p) || /^(data|blob):/i.test(p);

/**
 * Ubah path relatif katalog menjadi URL siap pakai sesuai mode penyimpanan.
 * URL absolut yang sudah tertulis di data selalu dihormati apa adanya.
 * Parameter mode/baseUrl bisa diisi untuk pengujian tanpa mengubah default.
 */
export function resolveAssetUrl(
  path: string,
  mode: StorageMode = storage.mode,
  baseUrl: string = storage.assetBaseUrl
): string {
  if (!path) return path;
  if (isAbsoluteUrl(path)) return path;
  const rel = path.replace(/^\/+/, "");
  if (mode === "pages") return `${baseUrl.replace(/\/+$/, "")}/${rel}`;
  return `/${rel}`;
}

/** Thumbnail opsional: bila kosong, file asli dipakai sebagai pratinjau. */
export function resolveThumbUrl(
  thumb: string | null | undefined,
  file?: string,
  mode: StorageMode = storage.mode,
  baseUrl: string = storage.assetBaseUrl
): string {
  return resolveAssetUrl(thumb || file || "", mode, baseUrl);
}

/** URL ZIP pack di GitHub Releases dari tag + nama file. */
export function resolvePackUrl(fileName: string, releaseTag: string = storage.releaseTag): string {
  return `${storage.releasesBaseUrl.replace(/\/+$/, "")}/${releaseTag}/${fileName}`;
}
