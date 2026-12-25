# assets-src

Taruh pack asset asli di sini, satu folder per kategori:

```
assets-src/
  battle-emote/
    emote-foo.png
    thumbs/emote-foo.webp   <- thumbnail opsional, nama dasar sama
  avatar-border/
  hero-portrait/
  splash-art/
  skill-icon/
  rank-icon/
```

Format yang diterima importer: PNG, WebP, JPG, SVG.
Lalu jalankan, berurutan:

```bash
npm run import-assets          # katalog JSON untuk direview
npm run prepare-pages-assets   # dist-assets/ siap upload Direct Upload
npm run make-packs             # ZIP pack per kategori di packs/
```

Lihat README.md proyek, bagian "Penyimpanan file asli tanpa kartu:
Pages + GitHub Releases + mirror", untuk alur lengkapnya.
