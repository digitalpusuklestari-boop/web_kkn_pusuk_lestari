# Portal Edukasi, Sekolah & Wisata Desa (v2 - Produksi Aman & Hemat Storage)

Aplikasi web full-stack berbasis **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Drizzle ORM**, dan **Neon PostgreSQL**.

## Pembaruan Keamanan & Kapasitas (v2)
1. **Autentikasi Cookie `HttpOnly` (HMAC-SHA256)**:
   - Sesi login admin tersimpan aman di server via Cookie `HttpOnly` berdurasi 7 hari.
   - Admin **tidak ter-logout saat me-refresh browser (`F5`)**, dan username/password tidak pernah disimpan di memori JavaScript browser.
2. **Mode Input Hybrid (Upload File & Link URL / Google Drive)**:
   - Mendukung input tautan URL gambar serta tautan **Google Drive** untuk file modul PDF/DOCX berukuran besar agar ruang gratis **Neon PostgreSQL (512 MB)** tetap awet bertahun-tahun.

## Cara Menjalankan di Laptop
1. Ekstrak file `.zip` ini lalu buka foldernya di **VS Code**.
2. Jalankan di terminal VS Code:
   ```bash
   npm install
   npm run dev
   ```
3. Buka `http://localhost:3000` (Akun bawaan: `admin` / `kkn2026`).

## Environment Variables di Vercel
Saat deploy ke Vercel, tambahkan variabel berikut:
- `DATABASE_URL` = *(Connection String dari Neon)*
- `ADMIN_USERNAME` = `admin` *(ganti sesuai kebutuhan desa)*
- `ADMIN_PASSWORD` = `kkn2026` *(ganti dengan password kuat)*
- `ADMIN_SESSION_SECRET` = *(teks acak rahasia untuk tanda tangan sesi cookie)*
