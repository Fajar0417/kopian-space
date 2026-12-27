# Kopian Space — Website Company Profile

Starter project berdasarkan dokumen rencana website:
- Next.js + TypeScript + Tailwind CSS
- Static export (`out/`) untuk Cloudflare
- Beranda dan halaman Menu terpisah (cocok untuk QR Code)
- Data menu tersimpan di `data/menu.ts`
- WhatsApp dan Google Maps sebagai aksi utama
- Tidak ada kasir, pembayaran online, akun pelanggan, atau pemesanan online

## 1. Persiapan
Install Node.js versi LTS, lalu buka terminal di folder project.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## 2. Build static
```bash
npm run build
```
Hasil website statis ada di folder `out/`.

## 3. Hal yang wajib diganti sebelum rilis
1. Ganti data contoh menu, harga, deskripsi, dan foto di `data/menu.ts`.
2. Ganti foto Unsplash dengan foto asli cafe yang sudah mendapat izin. Kompres ke WebP.
3. Konfirmasi nomor WhatsApp `+62 822-6027-6446`, jam buka, alamat, dan fasilitas kepada pemilik.
4. Ganti tautan Instagram contoh di `components/Footer.tsx` dengan akun resmi.
5. Ganti pencarian Google Maps dengan tautan lokasi/pin resmi cafe.
6. Sesuaikan cerita pada bagian Tentang.

## 4. QR Code halaman menu
Setelah domain aktif, buat QR Code yang mengarah ke:
`https://DOMAIN-RESMI/menu/`

## 5. Cloudflare
Ikuti proses deployment Cloudflare Workers Static Assets sesuai dokumentasi Cloudflare. Build command: `npm run build`; direktori hasil build: `out`.


## 7. Hero campaign dan logo Kopian Space
- Artwork hero kopi melayang tersimpan di `public/images/hero-kopian-space.webp`.
- Logo K transparan dari file logo yang diberikan tersimpan di `public/images/kopian-mark.png`.
- Navbar menampilkan logo K dan tulisan KOPIAN SPACE.
- Hero memakai artwork kopi dengan ruang teks di sisi kiri dan gelas berlogo di sisi kanan.


## 7. Halaman tambahan
- `/galeri/` — galeri foto terpisah dengan filter kategori. Tambahkan foto di `data/gallery.ts`.
- `/tentang/` — profil, history/perjalanan, dan bagian pemilik. Ganti data contoh dengan informasi resmi.
- `/berita/` — daftar berita/artikel.
- `/berita/[slug]/` — halaman detail berita. Tambahkan artikel di `data/news.ts`; slug menjadi URL artikel.

Konten sejarah, pemilik, artikel, foto, dan tanggal yang belum dikonfirmasi adalah contoh/draf. Verifikasi sebelum publikasi.


## 8. Admin Dashboard (UI tahap awal)
- Buka `/admin/` untuk melihat dashboard admin bertema neon cyan, ungu, dan pink.
- Area admin memiliki sidebar tersendiri dan tidak menampilkan navbar/footer website publik.
- Angka statistik, grafik, dan aktivitas masih data ilustrasi.
- Menu sidebar lain ditandai "SOON" karena CRUD, login, API, database, dan penyimpanan gambar belum diimplementasikan.
- Dashboard ini adalah fondasi tampilan, bukan sistem admin yang sudah aman untuk dipublikasikan. Login dan otorisasi perlu dibuat sebelum penggunaan nyata.


## 9. Admin login
1. Copy `.env.example` to `.env.local`.
2. Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and a long random `ADMIN_SESSION_SECRET` (at least 32 characters).
3. Run `npm install` and `npm run dev`.
4. Open `/admin/login`. After successful login, the admin dashboard is available at `/admin`.
5. Use the LOG OUT button to end the session.

The session uses a signed, HttpOnly, SameSite=Strict cookie with an eight-hour expiry. Credentials are read from server environment variables and are not exposed to the browser. This is a single-admin starter authentication layer; add rate limiting and a proper user store/role management before production use.
