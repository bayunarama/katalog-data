# Rule — Tombol Download HTML Standalone (WAJIB di setiap halaman HTML)

> **WAJIB.** Setiap halaman HTML UI baru di `mockup/<nama-ui>/` harus tampil **dengan tombol download mengambang di kanan bawah** secara default. Jangan menunggu diminta. Jika sebuah halaman belum punya, tambahkan.

Klik tombol → browser mengunduh file `.html` yang **berdiri sendiri**: semua CSS, JS, font, ikon, dan gambar sudah inline (tanpa `./assets/...`, tanpa `<link>` / `<script src>` eksternal).

## 1. Aturan

1. **Halaman harus inline lebih dulu.** CSS di `<style>`, JS di `<script>`, font/ikon/PNG sebagai `data:` URI (base64), library (mis. Three.js) di-inline. Tombol hanya menyimpan sumber halaman; ia tidak mengubah referensi eksternal menjadi inline. Halaman yang masih memakai `./assets/...` harus di-inline dulu.
2. **Posisi:** `position: fixed; right: 24px; bottom: 24px; z-index: 70`, ukuran 44×44, radius 14px, ikon `ph-fill ph-download-simple`, warna ikon `var(--violet)`.
3. **Id & kelas:** `<button class="download-fab" id="download-html">` — sama di semua halaman.
4. **Dark mode:** sediakan `html[data-theme="dark"] .download-fab` bila halaman punya tema gelap.
5. **Cetak:** `@media print { .download-fab { display: none !important; } }`.
6. **Nama file:** `<halaman>-standalone.html` (mis. `overview-standalone.html`, `entity-detail-<id>-standalone.html`).
7. **Halaman yang datanya dinamis** (mis. dibaca dari `localStorage` atau query string) wajib **menanam datanya** ke file unduhan lewat `<script id="entity-data" type="application/json">`, dan membacanya sebagai cadangan saat `localStorage` kosong. Contoh lengkap: `mockup/mailpulse/entity-detail.html` (`withData()` + `window.__detailItem`).
   - Penanda `<script id="entity-data"`, `</script>`, `<head>` **harus disusun dengan penyambungan string** (`'<scr' + 'ipt …'`) di dalam skrip unduh, supaya teks skrip itu sendiri tidak ikut cocok saat dicari/diganti.

## 2. Salin dari sini (jangan didesain ulang)

- **CSS + markup + skrip:** `mockup/mailpulse/overview.html` (blok `Download standalone HTML FAB`, tombol `#download-html` dan skrip di bawahnya).
- **Dengan dark mode:** `mockup/mailpulse/katalog-topnav.html`.
- **Dengan data dinamis tertanam:** `mockup/mailpulse/entity-detail.html`.

## 3. Cek sebelum selesai

- [ ] Tombol terlihat di kanan bawah, tidak tertutup elemen lain (toast, bar sticky).
- [ ] Klik → file terunduh; buka di folder lain tanpa `assets/` → tampilan identik.
- [ ] Tidak ada `href="./assets`, `src="./assets`, `url('./assets` di file unduhan.
- [ ] Halaman dinamis: file unduhan terbuka tanpa `localStorage` dan tanpa `?id=`.
