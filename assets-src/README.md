# assets-src

Taruh pack asset asli di sini, satu folder per kategori:

```
assets-src/
  battle-emote/
  avatar-border/
  hero-portrait/
  splash-art/
  skill-icon/
  rank-icon/
```

Format yang diterima importer: PNG, WebP, JPG, SVG.
Lalu jalankan `npm run import-assets` dan review `catalog.generated.json`
sebelum memindahkannya ke katalog utama. Lihat README.md proyek untuk
alur lengkapnya, termasuk rencana penyimpanan Cloudflare R2.
