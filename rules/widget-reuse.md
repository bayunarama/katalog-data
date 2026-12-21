# Rule — Widget & Page Reuse (Media Intelligence mockups)

> **WAJIB.** Sebelum membuat widget, section, atau halaman baru, cari dulu apakah widget yang sama **sudah ada** di mockup lain. Kalau ada → **copy dari halaman referensi**, jangan bikin dari nol.

Berlaku untuk semua halaman di `mockup/web-html/project/ima-project/` (web-overview, web-dashboard, web-timeline, web-top-issue, web-top-influencer, web-top-person) **dan** `mockup/web-html/project/isa-project/` (web-overview, web-chronology, web-engagement, dan halaman berikutnya).

---

## 1. Alur wajib

1. **Cari referensi** sebelum menulis kode:
   ```bash
   cd mockup/web-html/project/ima-project
   grep -rn "class=\"[^\"]*NAMA_WIDGET" web-*.html | head
   ```
2. **Buka halaman sumber** pada tabel di bawah, ambil **markup + CSS** apa adanya. Spesifikasi lengkap tiap widget (markup, CSS, opsi chart) ada di [`DESIGN.md` §Widget Components](../design/web/media-intel-2027/DESIGN.md).
3. **Copy class name yang sama** — jangan rename (`rank-list`, `card-h`, `nl-item`, dst).
4. Kalau butuh variasi, tambah **modifier** (`rank--1`, `inf-sent--pos`, `cl-chip--neg`), **jangan fork** class baru.
5. Kalau widget dipakai ≥2 halaman dan berupa komponen (stateful), jadikan **custom element** di `components/` (contoh: `stat-card.js`, `filter-context.js`).
6. Warna **wajib** dari token design system (`--card`, `--border-primary`, `--primary-*`, `--success/error/neutral`, `--chart-1..5`). Tidak boleh hardcode hex baru.

---

## 2. Katalog widget (sumber referensi)

| Widget | Halaman sumber | Class / komponen |
|---|---|---|
| Shell halaman (topbar + breadcrumb + judul + scroll container) | `web-dashboard.html` | `.app-shell`, `.topbar`, `.content-scroll`, `.content-container`, `.topbar-titles/.breadcrumb/.page-title` |
| Sidebar menu (app switcher, grup, sub menjorok, TEMA) | `web-dashboard.html` | `.app-switcher*`, `.side-nav`, `.side-item`, `.side-group-btn`, `.side-theme` |
| Bar filter + pemilih topik | **komponen** | `<filter-context topic="MBG01">` → `components/filter-context.js` |
| KPI / metric card (putih + sparkline) | **komponen** | `<stat-card …>` → `components/stat-card.js` |
| Header & footer card | semua halaman | `.card-h`, `.card-h__t`, `.card-f`, `.icon-btn`, `.link-more` |
| Rank list (nomor + avatar/logo + nama + role + nilai) | `web-dashboard.html` (Top Person / Top Influencer / Media Share / Related Persons) | `.rank-list`, `.rank`, `.rank--1..3`, `.rank__idx`, `.rank__av`, `.rank__av--logo`, `.rank__body`, `.rank__name`, `.rank__role`, `.rank__val` |
| News feed dengan thumbnail | `web-dashboard.html` (Related News Feed) | `.feed`, `.feed-item`, `.feed-item__thumb`, `.feed-item__body`, `.feed-item__t`, `.feed-item__m` |
| Related statements (komentar) | `web-dashboard.html` | `.stmt-list`, `.stmt`, `.stmt__av`, `.stmt__body`, `.stmt__head`, `.stmt__name`, `.stmt__date`, `.stmt__text` |
| News reader (list + detail artikel) | `web-top-influencer.html` (Latest News) | `.nl`, `.nl-head`, `.nl-body`, `.nl-list`, `.nl-item`, `.nl-detail`, `.nl-foot` |
| Related news (kartu list + thumbnail + skor) | `web-top-influencer.html` | `.inf-related`, `.inf-rel`, `.inf-rel__thumb`, `.inf-rel__src`, `.inf-rel__logo`, `.inf-rel__title`, `.inf-rel__meta`, `.inf-rel__val` |
| Sentiment pill (Positive/Neutral/Negative) | `web-top-influencer.html` | `.inf-sent`, `.inf-sent--pos/--neu/--neg` |
| Sentiment groups (3 blok vertikal) | `web-top-influencer.html` | `.inf-sent-grid`, `.inf-sent-col`, `--pos/--neu/--neg`, `.inf-sent-col__head/__dot/__list` |
| Donut sentimen + trend 14 hari | `web-overview.html` / `web-dashboard.html` | ECharts `chart-donut`, `chart-sent-trend` |
| Line/area chart tren | `web-overview.html` / `web-dashboard.html` | opsi ECharts: grid dashed, sumbu Y kanan, area gradient |
| Bar chart volume per jam | `web-timeline.html` | `#chart-hours` + `.dash-chart` |
| Timeline rail (grup hari + dot kanal + cluster ×N) | `web-timeline.html` | `.tl-grid`, `.tl-day`, `.tl-ev`, `.tl-ev__time`, `.tl-ev__dot`, `.tl-card`, `.tl-cluster`, `.tl-side` |
| Cluster explorer + treemap tema | `web-top-issue.html` | `.cl-grid`, `.cl-list-panel`, `.cl-card`, `.cl-chip*`, `.cl-pager`, `.cl-main`, `.cl-panel`, treemap `#chart-cl-treemap` |
| Peta choropleth / marker | `web-dashboard.html` (`initMap()`), `web-top-influencer.html` (marker) | `.map-wrap`, `.dash-map`, `mapboxgl` + `data/indonesia-provinces.geojson` |
| AI insight banner | `web-dashboard.html` | `.insight`, `.insight__badge`, `.insight__label`, `.insight__text`, `.insight__foot`, `.insight__cta` |
| Sentiment criteria + definitions | `web-dashboard.html` | `.crit-card`, `.crit`, `.crit-defs`, `.defs-obj`, `.defs-grid`, `.def` |
| Status bar bawah | semua halaman | `.status-bar`, `.status-bar__sep` |
| Dark-mode palette (selaras sidebar) | semua halaman | blok `html.dark { … }` |
| Download FAB (snapshot + inline asset) | `js/script.js` | `downloadPage()` |

---

## 3. Checklist halaman baru

1. Copy shell dari `web-dashboard.html` (sidebar + topbar + `filter-context` + `.content-container`).
2. Set breadcrumb: `<a>Analyze</a> / <current>`, judul di `<h1 class="page-title">`.
3. Tandai menu sidebar aktif: `.side-item.active` (grup otomatis ikut merah via `:has()`).
4. Sertakan: `css/media-intel-2027/variable.css`, `css/styles.css`, ikon jsDelivr, `js/script.js?v=N`.
   - Halaman di `mockup/web-html/project/<project>/` memakai `../../css/…`, `../../components/…`, `../../img/…`, `../../data/…`.
5. Sertakan blok **dark palette** `html.dark { … }` yang sama.
6. Widget → ambil markup + CSS dari tabel di atas / DESIGN.md.
7. Judul widget 13px (`.card-h__t`), base isi 12px.
8. Akhiri dengan `.status-bar`.
9. Cek: `node --check` untuk JS inline, HTML balanced, console 0 error, dan link sidebar mengarah ke file yang ada.

---

## 4. Larangan

- ❌ Bikin widget baru padahal sudah ada padanannya (mis. membuat ulang "Top Person" dengan class berbeda).
- ❌ Rename class referensi → memecah konsistensi styling & download.
- ❌ Warna hardcode (`#fff`, `#333`, dll) di luar token.
- ❌ Duplikasi halaman penuh hanya untuk mengubah satu widget — edit halaman sumber, lalu copy hasilnya.

---

## 5. Referensi desain

Spesifikasi visual tiap widget (anatomi, class, token, aturan chart) ada di:

**[`design/web/media-intel-2027/DESIGN.md` → Widget Components (Library)](../design/web/media-intel-2027/DESIGN.md)**

Urutan pakai: baca DESIGN.md (spesifikasi) → ambil markup dari halaman sumber (tabel katalog) → copy apa adanya.

---

## 6. Halaman baru — wajib reuse, dilarang bikin style widget baru

1. Pakai widget di [`DESIGN.md` §Widget Components](../design/web/media-intel-2027/DESIGN.md) **apa adanya**: `<stat-card>`, `.card`/panel (header/body/footer), `.rank-list`, chart §6–§7, `.tag`, `.badge-sentiment`, `.segmented`, `<filter-context>`, drawer/toast.
2. **Dilarang** menulis CSS widget baru di `<style>` halaman (kelas widget, varian kartu, bar/aksi baru, dsb.). Halaman hanya boleh berisi layout (`.grid`, `.span-*`, `.kpi-grid`).
3. Butuh variasi? Dua jalur yang diizinkan:
   - **Opsi/atribut komponen** — contoh `<stat-card hint="…" hide-meta hide-spark>` + ikon via `<i slot="icon" class="ph ph-heart">`.
   - **Kelas varian di file bersama** — ISA: `project/isa-project/isa.css` (contoh `.kpi-grid--5`, `.rank__bar`, `.rank__name--wrap`, `.chron-*`, `.post-grid`); IMA: `css/styles.css` + `components/*.js`.
4. Setiap varian baru **wajib didokumentasikan di DESIGN.md** (widget library + changelog) sebelum dipakai halaman lain.
5. Kalau menemukan halaman yang masih menyimpan CSS widget di `<style>`, pindahkan ke file bersama dan hapus dari halaman.
