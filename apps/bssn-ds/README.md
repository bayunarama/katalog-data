# BSSN-DS — Sun Tzu Tools

Paket handoff frontend berisi mockup halaman daftar dan detail Sun Tzu Tools beserta design system BSSN-DS yang digunakan.

## Halaman

- `index.html` — entry point, membuka halaman List Analysis.
- `web-list-analysis.html` — landing page untuk memilih agent tool.
- `web-list-tools-sun-tzu.html` — daftar hasil analisis.
- `web-tools-sun-tzu.html` — detail hasil analisis.
- `web-news-analytic-maps.html` — peta sebaran mention dan ranking provinsi dengan pemilihan topik yang diprioritaskan.

Menu **Tools** membuka List Analysis. Tombol **Buka log** pada kartu Sun Tzu membuka daftar hasil, lalu **View Result** membuka halaman detail.

Setiap hasil membawa parameter `analysis` yang berbeda. Parameter ini digunakan oleh halaman detail untuk menampilkan kombinasi skor Five Factors yang sesuai. Faktor dengan skor `0` tetap dirender menggunakan state **Belum dinilai**.

Parameter yang sama juga mengatur Entity Mapping. Setiap hasil memiliki entitas berbeda dalam empat state: **Directly Involved**, **Indirectly Affected**, **Hidden Drivers & Beneficiaries**, dan **Opportunists**.

## Struktur

```text
bssn-ds/
├── index.html
├── web-list-analysis.html
├── web-list-tools-sun-tzu.html
├── web-tools-sun-tzu.html
├── web-news-analytic-maps.html
├── css/
│   ├── styles.css
│   └── bssn-ds/
│       ├── variable.css
│       └── tailwind.css
├── js/
│   └── script.js
└── design-system/
    ├── DESIGN.md
    ├── variable.css
    └── tailwind.css
```

## Menjalankan

Jalankan dari direktori `bssn-ds` menggunakan static HTTP server. Contoh:

```bash
python3 -m http.server 4173
```

Kemudian buka:

```text
http://127.0.0.1:4173/
```

HTTP server dibutuhkan karena konfigurasi Tailwind dimuat melalui `fetch()`.

## Integrasi FE

- Token warna, typography, spacing, radius, dan komponen dijelaskan di `design-system/DESIGN.md`.
- Runtime mockup menggunakan `css/bssn-ds/variable.css` dan `css/bssn-ds/tailwind.css`.
- `css/styles.css` menyediakan base style dan scrollbar bersama.
- `js/script.js` menangani theme switcher dan download HTML.
- Phosphor Icons, Roboto, Tailwind Browser, Perfect Scrollbar, dan Mapbox GL JS masih dimuat melalui CDN.
- Data pada halaman saat ini bersifat statis dan dapat diganti dengan data API oleh tim FE.

## Theme

BSSN-DS menggunakan mode system dengan dark-first. Tombol theme di kanan bawah menyediakan mode light, dark, dan system.
