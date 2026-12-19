# Xyra Streamer Hub — Website (GitHub Pages)

Catatan proyek website, dibuat 2026-11-26. Status: **LIVE** di https://xyra-dev.github.io/xyra-streamer-hub/ (rilis pertama).
Proyek terkait: app Android `C:\Dev_Ex\Projek\Xyra Streamer Hub\docs\PROGRESS.md` (v1.0.8).
Situs lain: `C:\Dev_Ex\Projek\Xyra Streamer Hub\gift-db` (pola statis yang ditiru).

---

## 1. Tujuan

Situs publik untuk app **Xyra Streamer Hub** (Android): salam singkat + branding,
cara pakai berbasis **video YouTube**, dan **download APK** via GitHub Releases.
Bukan tempat dokumentasi lengkap — penjelasan cara pakai sengaja dipindah ke video.

## 2. Keputusan yang sudah dikunci

- **Repo terpisah** dari gift-db: Pages independen, Releases khusus APK, URL bersih.
- **Repo**: `xyra-dev/xyra-streamer-hub`, publik, Pages dari `main` folder `/docs`.
- **Bahasa**: Indonesia; label tombol app tetap Inggris (Start / Stop / Continue).
- **Branding**: Xyra Studio, tema gelap aksen ungu, logo `C:\Dev_Ex\Apps\xyra-logo.png`.
- **Tanpa screenshot app** — semua penjelasan lewat video (keputusan 26/11).
- **Tanpa detail game Roblox** (nama/link tidak disebut di situs).
- **APK tidak pernah di repo** — selalu di GitHub Releases (repo publik → asset bisa diunduh).
- **Sumber data versi**: `docs/data/releases.json` (`latest` + `history`).
- **Video**: `docs/data/video.json`; kosong = kartu "Video segera hadir", nggak ada tombol mati.

## 3. Struktur

```
docs/
├─ index.html          Home: salam singkat, 3 poin fitur, CTA download + video
├─ cara-pakai/         video (lite embed) + ringkasan 5 langkah
├─ download/           kartu versi terbaru + syarat + SHA-256 + langkah install
├─ faq/                troubleshooting teks
├─ changelog/          daftar versi (render dari releases.json)
├─ 404.html
├─ .nojekyll
├─ assets/             style.css, nav enhancement JS, logo.png, favicon-64, apple-touch-icon
└─ data/               releases.json, video.json
```

## 4. Fakta app (untuk isi halaman)

- Package `com.xyra.streamerhub`, versionName 1.0.2, versionCode 3.
- MinSdk 29 (**Android 10+**), targetSdk 35, **arm64-v8a only**, ukuran 29.601.311 B (29,6 MB).
- SHA-256 APK 1.0.2:
  `CBB3D9030E736081DFE2882FFC5403485CEA36E2C2CD3348083D5904D363311C`
- Tanggal file APK (semua 2026-11-25): 1.0.0 19:56 · 1.0.1 20:25 · 1.0.2 20:36.
- Alur: token dari Discord (`/token`, tampil sekali) → install APK (unknown sources +
  Play Protect "Scan app") → izin notifikasi + battery "No restrictions" → tempel token
  → **Start** saat live → sambungkan di game → **Stop** kalau selesai.
- 1.0.0 = build non-minify (45,9 MB) · 1.0.1 = minify pertama (29,6 MB).

## 5. Konvensi teknis (warisan pelajaran gift-db)

- Semua path **relatif** — situs hidup di `https://xyra-dev.github.io/xyra-streamer-hub/`.
- JS **classic script** (`defer`), bukan module. Tanpa `?.` / `??` / `replaceChildren`.
- Navigasi & footer **HTML statis** di tiap halaman (jalan tanpa JS).
- JS hanya untuk: render versi (download/changelog) + video (cara-pakai). Semua
  akses elemen di-guard `if (el)`, `fetch` pakai `cache:'no-store'`, ada fallback statis.
- Aset diberi `?v=` saat berubah (cache Pages ±10 menit).
- Disclaimer di footer: bukan produk resmi TikTok/Roblox, proyek independen Xyra Studio.

## 6. Alur rilis APK baru (wajib urut)

1. Upload APK ke GitHub Releases (`gh release create vX.Y.Z <apk>`).
2. Update `docs/data/releases.json` (pindahkan `latest` lama ke `history`, isi catatan).
3. Bump fallback statis di `download/index.html` & `changelog/index.html` (teks default
   untuk pengunjung tanpa JS) + bump `?v=` kalau HTML berubah.
4. Push → tunggu build Pages → cek halaman download.

## 7. TODO / sisa kerjaan

- [x] Deploy: repo + push + Pages `/docs` aktif (build `1b4c694` "built").
- [x] Release `v1.0.2` + upload `XyraStreamerHub-1.0.2.apk` (asset 200, 29.601.311 B).
- [x] Verifikasi live: 6 halaman HTTP 200; DOM check download (v1.0.2 + SHA + tombol) & cara-pakai.
- [ ] Isi `docs/data/video.json` begitu video YouTube jadi (cukup 1 file, tanpa ubah HTML).
- [ ] (Opsional) custom domain kalau nanti diminta.

## 8. Log

- **2026-11-26** — Proyek dimulai. Aset disiapkan (logo di-resize + favicon; screenshot
  app sempat disiapkan lalu **dibuang** dari scope: keputusan final tanpa gambar).
  SHA-256 & metadata APK terkumpul. File situs ditulis.
- **2026-11-26** — Deploy pertama: repo `xyra-dev/xyra-streamer-hub` publik, commit
  `1b4c694`, Pages "built". Release `v1.0.2` + APK ter-upload dan bisa diunduh.
  Uji lokal & live lolos semua (lihat AGENTS.md untuk konvensi; README.md untuk update).
- **2026-11-26** — Integrasi Katalog Gift (`gift-db`) & In-Game Roblox:
  - Website: link "Katalog Gift" ditambahkan di navbar dan footer semua 5 halaman. Step 5 Cara Pakai & FAQ dilengkapi panduan katalog gift.
  - In-Game Roblox (`ServerStorage.Gz_Streamer`): `GiftCatalog`, `GiftPicker` (hint header "More"), `_README`, dan `_ROADMAP` diperbarui dengan referensi `xyra-dev.github.io/gift-db`. Place disimpan ke cloud (v3913).
  - Katalog Gift (`gift-db`): tampilan diseragamkan total ke tema Xyra Studio (header nav bolak-balik, tema gelap ungu, logo Xyra, footer resmi).
- **2026-11-26** — Redesign UI Modern & Background Pure Black:
  - Redesign visual: sistem obsidian dark `#050508`, mobile navbar smooth scroll pills, aura pendar logo hero, highlights bar (`Tanpa PC`, `WebSocket Realtime`, `±30 MB Ringan`, `Bebas Iklan`), timeline step cards `01`–`05`, dan 1-click copy SHA-256.
  - Sesuai arahan user: seluruh background kartu (`.card`, `.steps li`, `.download-card`, `.release`, `.faq details`, `.controls-card`) diubah menjadi pure hitam pekat (`#000000`) tanpa semu ungu agar lebih tajam dan bersih.
  - Cache Pages di-bump ke `style.css?v=3` (hub) dan `style.css?v=8` (gift-db). Status Pages: `built`.
- **2026-11-26** — Perencanaan In-Game Overlay (Fase 9 di Roblox `_ROADMAP`):
  - Dirancang konsep In-Game Stream Overlay di `ServerStorage.Gz_Streamer._ROADMAP` (v3920) mencakup Alert Box, Goal Bar, Top Gifter, dan toggle di panel Settings.
  - Mitigasi gambar: direncanakan fallback icon generic (koin/bintang) agar streamer tidak perlu upload ratusan gambar gift satu per satu.
- **2026-12-01** — Rilis app v1.0.7 (versionCode 8): release GitHub `v1.0.7` diunggah lebih dulu (HTTP 200, SHA-256 unduhan cocok dengan build), baru `releases.json` + fallback statis (download, changelog, hero home) dan fakta APK di `AGENTS.md` diperbarui. Isi rilis: pesan error koneksi lebih jelas, kartu pengingat baterai, cek update otomatis di app. Karena app kini membaca `releases.json` sendiri saat dibuka, urutan rilis (APK dulu, JSON kemudian) jadi wajib.
- **2026-12-19** - Website diperbarui ke app v1.0.8 (versionCode 9, 30.326.323 B, SHA-256 `89700792...C94A04E`): `releases.json` (1.0.7 pindah ke `history`) dan fallback statis `download/index.html` (pill versi, tanggal, link tombol, SHA-256, nama file di langkah install, riwayat versi). Pemicu: tombol Download 404, karena Release GitHub terbaru sudah `v1.0.8` sedangkan website masih menunjuk `XyraStreamerHub-1.0.7.apk` lewat `releases/latest/download/`. Pelajaran: begitu `gh release create` selesai, langsung kerjakan langkah 2 dan 3 Alur rilis di `AGENTS.md` di hari yang sama; jangan biarkan Release `latest` lebih baru daripada `releases.json`.

## Catatan 2026-12-13 (rapiin tampilan)

Sudah push dan live (website `90b36f7`, gift-db `dd37c66`):
- Gaya pemilik: jangan terlihat "AI slop". Tanpa label kecil di atas judul, tanpa kartu bertumpuk, tile angka, atau glow. Pakai daftar polos (`.flow`).
- Home: badge Android, "Kenapa app ini", catatan video, dan kotak "Siap dipakai?" dihapus.
- Cara Pakai, Download, FAQ, Changelog diringkas. `style.css?v=13`.
- "Layout Gift Generator" untuk judul halaman, tab, dan daftar alat di Home. Menu tetap "Layout Gift".

Belum dikerjakan:
- Katalog Gift (gift-db/docs/index.html): header masih panjang, ada label "DATABASE LIVE TIKTOK".
- Layout Gift: usul pindah "Slot gift" ke atas panel (belum disetujui).
- `docs/data/video.json` masih kosong.
- Screenshot pemilik yang menunjukkan versi lama ternyata cache browser, sudah aman (dicek pemilik).

## Catatan 2026-12-13 (gabung changelog ke Download)

Belum di-commit/push saat ditulis. Keputusan pemilik:
- Halaman Changelog digabung ke Download sebagai "Riwayat versi" (`#riwayat`): satu `<details>` per versi, versi terbaru terbuka, versi lama tertutup. Pakai markup dan gaya `.faq`.
- `docs/changelog/` dihapus total, tanpa redirect. Link Changelog dihapus dari navbar dan footer semua halaman, termasuk gift-db (`index.html`, `layout.html`).
- `app.js`: `initChangelog` dihapus, `releaseHtml` jadi pembuat `<details>`. Versi aset: `style.css?v=14`, `app.js?v=6`.
- CSS mati dibuang: `.old-list`, `.release*`, `.tag-latest`, `.older`.
- Push gift-db bareng atau sebelum website supaya link Changelog di sana tidak 404.


## Catatan 2026-12-13 (hash SHA-256 jadi baris biasa)

Belum di-commit/push saat ditulis. Keputusan pemilik: hash SHA-256 di Download tampil sebagai baris spesifikasi biasa (`.spec-hash`), tanpa tombol salin dan tanpa toast.
- `download/index.html`: kotak SHA diganti baris `spec spec-hash`.
- `app.js`: `showToast`, `copyToClipboard`, `fallbackCopy`, dan handler tombol salin dihapus.
- `style.css`: sisa `.btn-copy-sha` dibuang. Versi aset: `style.css?v=15`, `app.js?v=7` (semua halaman).
