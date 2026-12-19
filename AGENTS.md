# AGENTS.md — Xyra Streamer Hub (website)

Catatan untuk AI/agent berikutnya. Proyek induk app:
`C:\Dev_Ex\Projek\Xyra Streamer Hub\docs\PROGRESS.md`.

## Fakta repo

- Repo publik: `xyra-dev/xyra-streamer-hub`, remote `origin`, branch `main`.
- Pages: branch `main`, folder `/docs` — URL `https://xyra-dev.github.io/xyra-streamer-hub/`.
- Statis murni, tanpa build step, tanpa dependency npm. `.nojekyll` wajib ada di `docs/`.
- Preview lokal: `python -m http.server 4321 --directory docs` (bind 127.0.0.1).
- Verifikasi sebelum push: `node --check docs/assets/app.js` dan
  `node --check docs/assets/reveal.js`.

## Keputusan desain (jangan dibalik tanpa alasan)

- **Bahasa Indonesia**, label tombol app tetap Inggris (Start/Stop/Continue).
- **Tema gelap aksen ungu** (Xyra Studio). Logo yang dipakai halaman adalah turunan PNG di
  `docs/assets/`: `logo-96.png` (header), `logo-192.png` (hero DPR 2), `logo-288.png` (hero DPR 3),
  dipasang lewat `srcset`/`sizes`. Master `logo.png` (512 px, 140 KB, dari
  `C:\Dev_Ex\Apps\xyra-logo.png`) **tidak lagi dirujuk halaman mana pun**. Logo tampil di atas
  tile putih — PNG aslinya background putih, jangan dipaksa transparan karena garis X-nya putih.
- **Tanpa screenshot app** — semua penjelasan lewat video (keputusan 26/11/2026).
- **Tanpa nama/link game Roblox** di konten situs; cukup "game" secara umum.
- **Tidak ada link Discord** di situs (belum ada invite resmi); cukup sebut "Discord Xyra" teks.
- Disclaimer footer wajib di semua halaman: proyek independen, bukan afiliasi TikTok/Roblox.
- **Tanpa em dash** di teks situs (title, copy, footer, teks JSON yang tampil). Pakai koma, titik, titik dua, atau tanda kurung.

## Konvensi teknis (warisan pelajaran gift-db)

- Semua path **relatif** dari lokasi file (`./` di root, `../` di subfolder).
- Navigasi + footer **HTML statis** di tiap halaman — situs tetap jalan tanpa JS.
- `docs/assets/app.js` = **classic script** (`defer`), tanpa `?.`/`??`/`replaceChildren`.
  Router via `document.body.dataset.page` (`download` | `cara-pakai`).
- `docs/assets/reveal.js` = classic script yang sama aturannya; hanya dimuat di halaman yang
  punya `.cards` atau `.steps` (home, cara-pakai, download).
- Semua akses elemen di-guard; `fetch` pakai `cache:'no-store'`; setiap halaman ber-JS
  punya inline watchdog 5 detik (`window.__xyraBoot`) + kotak `#boot-error` ber-`role="status"`.
- Aset diberi `?v=` — bump angkanya setiap kali file aset berubah (cache Pages ±10 menit).
  Status saat ini: `style.css?v=14`, `app.js?v=6`, `reveal.js?v=1`, `logo-*.png?v=1`.
- `<details>` untuk FAQ (tanpa JS). Riwayat versi di halaman Download memakai markup dan gaya `.faq` yang sama
  (`#release-list`, versi terbaru `open`); tidak ada halaman changelog terpisah (dihapus 13/12/2026, tanpa redirect).

## Aset, performa, dan animasi

- **Jangan rujuk `logo.png` di HTML.** Master 512 px itu 140 KB, dulu 82% berat halaman.
  Pakai turunannya dengan `srcset` + `sizes`: header butuh maksimal 102 px (34 px CSS × DPR 3),
  hero maksimal 288 px. Kalau logo sumber berubah, generate ulang ketiganya
  (sharp, `lanczos3`, PNG `compressionLevel: 9`). Palet dan truecolor menghasilkan byte identik,
  jadi cukup truecolor.
- `alt=""` untuk logo header dan hero: nama merek sudah ada sebagai teks di sebelahnya.
- Hasil terukur home 360×740 DPR 2, Slow 4G: payload 171.513 B → 44.878 B, LCP 688 → 652 ms.
  Elemen LCP adalah `p.lead` (teks), bukan logo, jadi `fetchpriority` di logo tidak diperlukan.
- **Animasi = CSS keyframes + IntersectionObserver, tanpa library.** GSAP ditolak:
  core + ScrollTrigger ~42 KB brotli untuk kebutuhan yang bisa diselesaikan ~2,5 KB.
  - `docs/assets/reveal.js` hanya menyembunyikan `.cards`/`.steps` yang benar-benar masih di
    bawah viewport, lalu menambah `.is-in` dan membersihkan kelas setelah 1 detik.
    Aman tanpa JS, tanpa `IntersectionObserver`, dan saat reduced-motion (tidak ada elemen
    yang disembunyikan lewat CSS).
  - Semua gerak berada di dalam `@media (prefers-reduced-motion: no-preference)`.
    Jangan kembalikan pola lama `* { animation-duration: 0.01ms !important }`.
  - Hover yang menggeser elemen dibungkus `@media (hover: hover) and (pointer: fine)`
    supaya efek tidak nyangkut setelah tap di HP.
  - `h1` dan `p.lead` sengaja tidak dianimasikan: `p.lead` adalah elemen LCP, memudarkannya
    dari `opacity: 0` justru menunda paint.
- Target sentuh minimal 44 px di `@media (pointer: coarse)` untuk `.main-nav a`,
  `.footer-links a`, dan `.btn-copy-sha`.
- `[hidden] { display: none !important; }` wajib ada. Tanpa itu `.btn { display: inline-flex }`
  mengalahkan `hidden` bawaan browser, dan tombol yang seharusnya mati ikut tampil saat JS off.
- `:root { color-scheme: dark }` plus `<meta name="theme-color" content="#050508" />` di semua halaman.
- Header sempit: satu baris. Di ≤ 600px teks merek disembunyikan secara visual lewat `.brand-name`
  (tetap terbaca pembaca layar), di ≤ 980px menu dibuka lewat tombol ☰ (checkbox `#nav-toggle`, tanpa JS; 6 menu baru muat sebaris di atas 980px).
  Sebelumnya nav digeser horizontal, dan streamer bingung karena menu ujung tidak kelihatan
  (13/12/2026). Tombol ini HTML statis di tiap halaman ber-nav, jadi samakan kalau menambah halaman.

## Alur rilis APK (urutan wajib)

1. Upload APK: `gh release create vX.Y.Z <path-apk> --title "Xyra Streamer Hub X.Y.Z" --notes "..."`
2. Edit `docs/data/releases.json`: pindahkan `latest` lama ke awal `history`, isi `latest` baru
   (version, versionCode, date, file, size, sizeText, sha256, minAndroid, arch, notes).
3. Update fallback statis (teks default untuk pengunjung tanpa JS):
   - `docs/download/index.html` — `#dl-*` + link `#dl-btn` + daftar riwayat `#release-list`
     (satu `<details>` per versi, versi terbaru diberi `open`).
   - `docs/index.html`: hero home saat ini tidak memuat nomor versi (hanya "~30 MB Ringan"), jadi tidak perlu diubah. Cek ulang dengan `Select-String '1\.0\.' docs\index.html` sebelum push.
4. Bump `?v=` di halaman yang HTML-nya berubah.
5. Push, tunggu build (`gh api repos/xyra-dev/xyra-streamer-hub/pages/builds/latest --jq '{status,commit}'`).

Menghitung SHA-256: `Get-FileHash <apk> -Algorithm SHA256`.

Sejak app 1.0.7, app membaca `latest` dari `releases.json` otomatis tiap dibuka dan menampilkan penanda "Update available". Jadi **jangan push `releases.json` sebelum APK di GitHub Release bisa diunduh** (cek `curl -sIL <url-apk>` = HTTP 200 dan SHA-256 unduhan cocok). Kalau terbalik, streamer melihat update tapi link downloadnya 404.

Sebaliknya juga berlaku: `releases/latest/download/<file>` selalu mengarah ke Release **terbaru**. Kalau Release baru sudah terbit tapi `releases.json` dan fallback `docs/download/index.html` masih menyebut nama file versi lama, tombol Download 404 (terjadi 2026-12-19 pada v1.0.8). Kerjakan langkah 2 dan 3 di hari yang sama dengan langkah 1.

## Video

- Sumber: `docs/data/video.json` — `youtubeId`, `url`, `channelUrl`, `title`, `chapters[]`
  (`{"t": detik, "label": "..."}`; chapter jadi link `youtu.be/<id>?t=<detik>`).
- Kosong = kartu "Video segera hadir" di `cara-pakai` (tidak ada tombol mati).
- Embed: thumbnail `i.ytimg.com/vi/<id>/hqdefault.jpg` + tombol play; iframe
  `youtube-nocookie` baru dibuat setelah klik (ringan, tanpa cookie YouTube sebelum klik).

## Fakta APK terakhir (v1.0.8)

- Package `com.xyra.streamerhub`, versionCode 9, minSdk 29 (Android 10+), arm64-v8a only.
- Ukuran 30.326.323 B (30,3 MB); SHA-256
  `897007922772F5C07516571BA6A69476110A2CD5807CCD71268F68490C94A04E`.
- 1.0.0 non-minify (45,9 MB) · 1.0.1 minify pertama (29,6 MB) · 1.0.2 (29,6 MB) · 1.0.3 (30,2 MB) · 1.0.4 (30,3 MB) · 1.0.5 (30,3 MB) · 1.0.6 (30,3 MB, 29 Nov 2026) · 1.0.7 (30,3 MB, 1 Des 2026) · 1.0.8 (30,3 MB, 16 Des 2026).
- `docs/data/games.json` (katalog game) dibuat otomatis oleh `tools/sync-catalog.mjs` — jangan diedit manual; hanya `id`, `name`, `developer`, `thumbnailUrl` (tanpa `description`).
- APK **tidak pernah** disimpan di repo — selalu via GitHub Releases (repo publik → asset bisa diunduh).

## Temuan terbuka (aksesibilitas)

Sudah diperbaiki: `[hidden]`, `color-scheme`, target sentuh 44 px, header mobile 61 px,
`role="status"` di `#boot-error`, `role="list"` di `.steps`, `theme-color`,
`scroll-padding-top` untuk header sticky, `border` transparan di nav supaya pill aktif
tidak menggeser tetangganya.

Belum dikerjakan, sengaja ditunda:

- Skip link ke konten utama.
- FAQ masih memakai penanda teks `+`/`−` di `::after`, belum ikon SVG.
- `h1` bergradien belum punya fallback `forced-colors`.

## Cara mengukur

Patokan audit mobile: viewport 360×740, DPR 2, UA Android, throttle Slow 4G
(1,6 Mbps, 150 ms RTT), cache dimatikan, 5 sampel dengan satu warm-up lebih dulu.
Run pertama di browser baru selalu lebih lambat, jadi jangan dipakai sebagai angka.

## Awas

- Jangan commit `node_modules` atau file sampah; repo ini tidak punya package.json sama sekali.
- Jangan menaruh token/secret apa pun di repo (token streamer bukan milik situs).
- Jangan ubah `docs/assets/logo.png` jadi versi transparan — garis putih logo akan hilang.
  Jangan juga menaruhnya lagi di HTML: pakai `logo-96/192/288.png`.


## Modernisasi dengan Modern Web Guidance (opencode)

- Skill `modern-web-guidance` terpasang lokal di `.agents/skills/` (plus `skills-lock.json`), keduanya di-exclude lewat `.git/info/exclude`. Jangan di-commit, repo ini publik.
- **Baseline target proyek ini: Baseline Widely available.** Jangan pakai fitur Limited availability atau Newly available.
- Modernisasi cukup di **HTML dan CSS**. Jangan ubah sintaks `docs/assets/app.js`: tetap classic script tanpa `?.`, `??`, `replaceChildren`.
- Semua keputusan desain dan konvensi di atas tetap berlaku untuk hasil modernisasi (tanpa em dash, path relatif, nav + footer HTML statis, tanpa dependency atau build step, tanpa screenshot, disclaimer footer).
- Alur kerja: audit dulu (tanpa ubah kode), lalu kerjakan satu per satu. Setiap perubahan: `node --check docs/assets/app.js`, preview lokal, bump `?v=` pada aset yang berubah.
