// Interaksi DawnVault: pencarian berperingkat, filter, favorit, modal,
// salin tautan, dan unduh ZIP hasil filter. Vanilla JS, tanpa library.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const assets = JSON.parse($("#asset-data")?.textContent || "[]");
const bySlug = new Map(assets.map((a) => [a.slug, a]));

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- Favorit (localStorage) ---------- */
const FAV_KEY = "dawnvault:favorites";
const loadFavs = () => {
  try { return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]")); }
  catch { return new Set(); }
};
let favorites = loadFavs();
function syncFavButtons() {
  $$("[data-fav]").forEach((btn) => {
    btn.setAttribute("aria-pressed", favorites.has(btn.dataset.fav) ? "true" : "false");
  });
}
function toggleFav(slug) {
  const item = bySlug.get(slug);
  if (favorites.has(slug)) {
    favorites.delete(slug);
    toast(`Dihapus dari favorit: ${item?.name ?? slug}`);
  } else {
    favorites.add(slug);
    toast(`Disimpan ke favorit: ${item?.name ?? slug}`);
  }
  try { localStorage.setItem(FAV_KEY, JSON.stringify([...favorites])); } catch {}
  syncFavButtons();
  galleries.forEach((g) => g.apply());
}

/* ---------- Galeri: cari + filter + urut ---------- */
// Peringkat pencarian: 0 nama diawali query, 1 ada kata di nama yang diawali
// query, 2 nama mengandung query, 3 cocok lewat hero/kategori/tag saja.
function rankTier(card, q) {
  const name = card.dataset.name;
  if (name.startsWith(q)) return 0;
  if (name.split(/[\s—-]+/).some((w) => w.startsWith(q))) return 1;
  if (name.includes(q)) return 2;
  return 3;
}
function matchesQuery(card, q) {
  if (!q) return true;
  const hay = card.dataset.search;
  return hay.includes(q) || q.split(/\s+/).every((t) => hay.includes(t));
}

const galleries = [];
function initGallery(root) {
  const grid = $("[data-gallery-grid]", root);
  const cards = $$("[data-card]", grid);
  const search = $("[data-gallery-search]", root);
  const heroSel = $("[data-gallery-hero]", root);
  const sortSel = $("[data-gallery-sort]", root);
  const favToggle = $("[data-gallery-fav-toggle]", root);
  const count = $("[data-gallery-count]", root);
  const empty = $("[data-gallery-empty]", root);
  const chips = $$("[data-chip-category]", root);
  const favoritesOnly = root.dataset.favoritesOnly === "true";
  let category = "";
  let favOnly = favoritesOnly;

  function apply() {
    const q = (search.value || "").trim().toLowerCase();
    const hero = heroSel.value;
    const visible = cards.filter((card) =>
      matchesQuery(card, q) &&
      (!category || card.dataset.category === category) &&
      (!hero || card.dataset.hero === hero) &&
      (!favOnly || favorites.has(card.dataset.slug))
    );
    const bySort = (a, b) =>
      sortSel.value === "nama"
        ? a.dataset.name.localeCompare(b.dataset.name)
        : b.dataset.added.localeCompare(a.dataset.added) ||
          a.dataset.name.localeCompare(b.dataset.name);
    visible.sort((a, b) => (q ? rankTier(a, q) - rankTier(b, q) : 0) || bySort(a, b));
    const visibleSet = new Set(visible);
    cards.forEach((card) => { card.hidden = !visibleSet.has(card); });
    visible.forEach((card) => grid.appendChild(card));
    root._visibleSlugs = visible.map((c) => c.dataset.slug);
    count.innerHTML = favoritesOnly
      ? `Menampilkan <b>${visible.length}</b> favorit`
      : `Menampilkan <b>${visible.length}</b> dari <b>${cards.length}</b> asset`;
    empty.hidden = visible.length > 0;
    grid.hidden = visible.length === 0;
  }

  search.addEventListener("input", apply);
  heroSel.addEventListener("change", apply);
  sortSel.addEventListener("change", apply);
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      category = chip.dataset.chipCategory;
      chips.forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
      apply();
    })
  );
  favToggle?.addEventListener("click", () => {
    favOnly = !favOnly;
    favToggle.setAttribute("aria-pressed", favOnly ? "true" : "false");
    apply();
  });
  $("[data-gallery-reset]", root)?.addEventListener("click", () => {
    search.value = "";
    heroSel.value = "";
    sortSel.value = "terbaru";
    category = "";
    chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.chipCategory === "" ? "true" : "false"));
    if (favToggle) { favOnly = false; favToggle.setAttribute("aria-pressed", "false"); }
    apply();
    search.focus();
  });
  $("[data-gallery-zip]", root)?.addEventListener("click", (e) =>
    downloadZip(root._visibleSlugs || [], e.currentTarget, $("[data-zip-status]", root))
  );

  const gallery = { apply, search };
  galleries.push(gallery);
  apply();
  return gallery;
}
$$("[data-gallery]").forEach(initGallery);
syncFavButtons();

/* ---------- Pencarian hero & header ---------- */
$("[data-hero-search]")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("#hero-q").value;
  const gallery = galleries[0];
  if (gallery) {
    gallery.search.value = q;
    gallery.apply();
  }
  document.getElementById("galeri")?.scrollIntoView({ behavior: "smooth" });
});
$("[data-header-search]")?.addEventListener("click", (e) => {
  const gallery = galleries[0];
  if (gallery && document.getElementById("galeri")) {
    e.preventDefault();
    document.getElementById("galeri").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => gallery.search.focus({ preventScroll: true }), 450);
  }
});

/* ---------- Modal pratinjau ---------- */
const modal = $("#asset-modal");
const fmtBytes = (b) =>
  b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1).replace(".", ",")} KB` : `${(b / 1048576).toFixed(2).replace(".", ",")} MB`;
const fmtDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
let modalSlug = null;

function setPreviewBg(previewEl, bg, groupEl) {
  previewEl.dataset.previewBg = bg;
  $$("[data-set-bg]", groupEl).forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.setBg === bg ? "true" : "false")
  );
}
function openModal(slug) {
  const a = bySlug.get(slug);
  if (!a || !modal) return;
  modalSlug = slug;
  const img = $("#modal-img");
  img.src = a.file;
  img.alt = `Pratinjau ${a.name}`;
  $("#modal-name").textContent = a.name;
  $("#modal-sub").textContent = `${a.categoryName} · ${a.hero} · ${a.event} ${a.year}`;
  $("#modal-meta").innerHTML = [
    ["Kategori", a.categoryName],
    ["Hero terkait", a.hero],
    ["Event", `${a.event} (${a.year})`],
    ["Format", a.format],
    ["Dimensi", `${a.width} × ${a.height} px`],
    ["Ukuran file", fmtBytes(a.sizeBytes)],
    ["Ditambahkan", fmtDate(a.addedAt)],
    ["Tag", a.tags.join(", ")],
    ["Status", a.isSample ? "Asset contoh orisinal (prototipe)" : "Asset katalog"],
  ].map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");
  $("#modal-download").href = a.file;
  $("#modal-detail").href = `/asset/${a.slug}/`;
  const favBtn = $("#modal-fav");
  favBtn.dataset.fav = a.slug;
  syncFavButtons();
  $("#modal-copy-status").textContent = "";
  setPreviewBg($("#modal-preview"), "checker", modal);
  if (!modal.open) modal.showModal();
}
$("[data-modal-close]")?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close(); // klik latar
});

/* Toggle latar (modal + halaman detail) */
$$("[data-set-bg]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const target = btn.dataset.bgTarget
      ? document.getElementById(btn.dataset.bgTarget)
      : $("#modal-preview");
    if (target) setPreviewBg(target, btn.dataset.setBg, btn.parentElement);
  })
);

/* Klik kartu -> modal; tombol/tautan di dalam kartu tetap jalan sendiri */
document.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) { toggleFav(favBtn.dataset.fav); return; }
  const card = e.target.closest("[data-card]");
  if (card && !e.target.closest("a, button")) openModal(card.dataset.slug);
});
document.addEventListener("keydown", (e) => {
  const card = e.target.closest?.("[data-card]");
  if (card && (e.key === "Enter" || e.key === " ") && e.target === card) {
    e.preventDefault();
    openModal(card.dataset.slug);
  }
});

/* ---------- Salin tautan ---------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    ta.remove();
    return ok;
  }
}
$("#modal-copy")?.addEventListener("click", async () => {
  if (!modalSlug) return;
  const url = new URL(`/asset/${modalSlug}/`, location.origin).href;
  const ok = await copyText(url);
  $("#modal-copy-status").textContent = ok
    ? "Tautan detail tersalin."
    : `Gagal menyalin otomatis. Tautannya: ${url}`;
  if (ok) toast("Tautan detail tersalin");
});
$("[data-copy-link]")?.addEventListener("click", async () => {
  const ok = await copyText(location.href);
  const status = $("[data-copy-status]");
  if (status) status.textContent = ok ? "Tautan halaman ini tersalin." : `Gagal menyalin otomatis. Tautannya: ${location.href}`;
  if (ok) toast("Tautan tersalin");
});

/* ---------- ZIP (store method, tanpa library) ---------- */
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();
function crc32(bytes) {
  let crc = -1;
  for (let i = 0; i < bytes.length; i++) crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ bytes[i]) & 0xff];
  return (crc ^ -1) >>> 0;
}
function buildZip(entries) {
  const enc = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBytes = enc.encode(name);
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true); // versi
    local.setUint16(6, 0x0800, true); // flag UTF-8
    local.setUint16(8, 0, true); // metode store
    local.setUint16(10, 0, true); // jam
    local.setUint16(12, 0x21, true); // tanggal 1980-01-01
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, data);

    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true);
    cen.setUint16(4, 20, true);
    cen.setUint16(6, 20, true);
    cen.setUint16(8, 0x0800, true);
    cen.setUint16(10, 0, true);
    cen.setUint16(12, 0, true);
    cen.setUint16(14, 0x21, true);
    cen.setUint32(16, crc, true);
    cen.setUint32(20, data.length, true);
    cen.setUint32(24, data.length, true);
    cen.setUint16(28, nameBytes.length, true);
    cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const centralSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
}
async function downloadZip(slugs, btn, status) {
  if (!slugs.length) { toast("Tidak ada asset untuk diunduh"); return; }
  btn.disabled = true;
  try {
    const entries = [];
    const failed = [];
    for (let i = 0; i < slugs.length; i++) {
      const a = bySlug.get(slugs[i]);
      if (status) status.textContent = `Menyiapkan ZIP… ${i + 1}/${slugs.length}`;
      try {
        // Mode "pages": file ada di origin proyek Pages lain, fetch butuh
        // header Access-Control-Allow-Origin dari _headers proyek file.
        const res = await fetch(a.file);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = new Uint8Array(await res.arrayBuffer());
        const fileName = decodeURIComponent(new URL(a.file, location.href).pathname.split("/").pop());
        entries.push({ name: `${a.category}/${fileName}`, data });
      } catch {
        failed.push(a);
      }
    }
    if (entries.length) {
      const blob = buildZip(entries);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "dawnvault-asset-filter.zip";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    if (!failed.length) {
      if (status) status.textContent = `ZIP siap: ${entries.length} file.`;
      toast(`ZIP berisi ${entries.length} asset diunduh`);
    } else {
      // Fallback: file yang gagal di-fetch (mis. CORS) dibuka di tab baru,
      // dan tautannya juga ditampilkan bila popup diblokir browser.
      failed.forEach((a) => window.open(a.file, "_blank", "noopener"));
      if (status) {
        status.innerHTML =
          (entries.length ? `ZIP siap: ${entries.length} file. ` : "") +
          `${failed.length} file tidak bisa dimasukkan ke ZIP, dibuka di tab baru: ` +
          failed.map((a) => `<a href="${a.file}" target="_blank" rel="noopener">${a.name}</a>`).join(", ");
      }
      toast(entries.length ? "ZIP diunduh, sebagian file dibuka di tab baru" : "File dibuka di tab baru");
    }
  } catch (err) {
    if (status) status.textContent = `Gagal membuat ZIP: ${err.message}`;
    toast("Gagal membuat ZIP, coba lagi");
  } finally {
    btn.disabled = false;
  }
}
