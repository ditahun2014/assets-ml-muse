// Data ZIP pack per kategori.
//
// Pack TIDAK disimpan di Cloudflare Pages (batas 25 MiB per file) melainkan
// sebagai asset GitHub Release di repo situs ini, dengan mirror opsional
// (MediaFire / Google Drive) yang diisi manual. File host bayar-per-download
// (Safefileku, Sfile, sejenisnya) sengaja tidak dipakai: menguangkan unduhan
// asset fan-made memperberat risiko takedown.
//
// Cara mengaktifkan pack setelah ZIP-nya benar-benar terupload ke Release:
//   1. npm run make-packs  -> packs/*.zip + packs/manifest.json
//   2. Buat release di GitHub dengan tag = storage.releaseTag (site.ts),
//      upload ZIP dari folder packs/ sebagai asset release.
//   3. Di bawah: set available: true dan sizeBytes sesuai manifest.
//   4. Bila ZIP juga diupload ke MediaFire/Drive, tambahkan entri mirrors.
// Selama available masih false, UI menampilkan status "Pack belum tersedia"
// tanpa tautan yang bisa diklik — tidak ada link mati/placeholder.
import { resolvePackUrl, storage } from "./site";

export interface PackMirror {
  label: string; // mis. "MediaFire" atau "Google Drive"
  url: string;
}

export interface AssetPack {
  category: string; // slug kategori, sama dengan categories di assets.ts
  fileName: string; // nama file ZIP di Release, mis. "dawnvault-battle-emote.zip"
  sizeBytes: number | null; // null = pack belum dibuat/diupload
  releaseTag: string;
  mirrors: PackMirror[]; // kosong secara default
  available: boolean; // true hanya bila ZIP sudah terupload ke Release
}

const pack = (category: string): AssetPack => ({
  category,
  fileName: `dawnvault-${category}.zip`,
  sizeBytes: null,
  releaseTag: storage.releaseTag,
  mirrors: [],
  available: false,
});

export const packs: AssetPack[] = [
  pack("battle-emote"),
  pack("avatar-border"),
  pack("hero-portrait"),
  pack("splash-art"),
  pack("skill-icon"),
  pack("rank-icon"),
];

export function packForCategory(category: string): AssetPack | undefined {
  return packs.find((p) => p.category === category);
}

/** URL unduhan utama pack (GitHub Releases). Hanya dipakai bila available. */
export function packDownloadUrl(p: AssetPack): string {
  return resolvePackUrl(p.fileName, p.releaseTag);
}
