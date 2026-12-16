# Panduan Perintah dan Terminal — Proyek Katalog Buku

Panduan ini berisi kumpulan perintah terminal (Windows PowerShell / Command Prompt) yang digunakan untuk menyiapkan, menjalankan, dan memeriksa proyek **Katalog Buku** (Next.js + MySQL).

---

## 1. Navigasi Dasar Terminal

Sebelum menjalankan perintah proyek, pastikan terminal berada di dalam folder `katalog-buku`.

```powershell
# Melihat lokasi folder aktif saat ini
pwd

# Melihat daftar file dan folder di lokasi aktif
ls
# (atau di Command Prompt / CMD)
dir

# Masuk ke folder proyek katalog-buku
cd katalog-buku

# Kembali satu tingkat ke folder sebelumnya
cd ..
```

---

## 2. Persiapan Awal Proyek

Lakukan langkah ini satu kali saat pertama kali mengunduh atau menyalin proyek.

```powershell
# 1. Pasang seluruh library yang dibutuhkan (next, react, mysql2, dll.)
npm install

# 2. Salin contoh konfigurasi database menjadi file .env.local
copy .env.example .env.local
```

Setelah menyalin `.env.local`, buka file tersebut dan sesuaikan isi `DB_HOST`, `DB_USER`, `DB_PASSWORD`, dan `DB_NAME` dengan pengaturan MySQL di komputer Anda.

---

## 3. Persiapan Database MySQL

Pastikan layanan MySQL (misalnya melalui XAMPP, Laragon, atau MySQL Server) sudah berjalan.

```powershell
# Masuk ke terminal MySQL (ganti 'root' jika user berbeda; tekan Enter jika tanpa password)
mysql -u root -p
```

Jika ingin langsung mengimpor struktur tabel dan data awal dari `database.sql` lewat terminal:

```powershell
# Mengimpor file database.sql ke MySQL
mysql -u root -p < database.sql
```

*(Alternatif tanpa CLI MySQL: buka phpMyAdmin / MySQL Workbench, lalu impor file `database.sql`.)*

---

## 4. Perintah Utama Menjalankan Aplikasi (`package.json`)

Semua perintah berikut dijalankan dari dalam folder `katalog-buku`:

| Perintah | Fungsi | Kapan Digunakan |
| :--- | :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan (`next dev`) | Saat sedang membuat/mengubah kode |
| `npm run lint` | Memeriksa kualitas & kesalahan sintaks kode (`eslint`) | Sebelum commit atau setelah edit kode |
| `npm run build` | Mengompilasi aplikasi untuk mode produksi (`next build`) | Sebelum aplikasi di-deploy atau diuji produksi |
| `npm run start` | Menjalankan server mode produksi (`next start`) | Setelah menjalankan `npm run build` |

### Contoh Penggunaan

```powershell
# Menjalankan mode pengembangan
npm run dev
```

Setelah muncul pesan `Ready`, buka browser dan kunjungi:
- **Beranda:** `http://localhost:3000`
- **Daftar Buku:** `http://localhost:3000/buku`
- **Tambah Buku:** `http://localhost:3000/buku/tambah`
- **Daftar Kategori:** `http://localhost:3000/kategori`
- **Statistik Buku:** `http://localhost:3000/statistik`
- **Tentang Aplikasi:** `http://localhost:3000/tentang`

```powershell
# Menghentikan server yang sedang berjalan di terminal
# Tekan tombol Ctrl + C lalu ketik Y jika diminta konfirmasi
```

---

## 5. Perintah Pemeriksaan & Troubleshooting

```powershell
# Memeriksa versi Node.js dan npm yang terpasang
node -v
npm -v

# Memeriksa apakah ada error kode atau gaya penulisan dengan ESLint
npm run lint

# Membersihkan folder build (.next) jika tampilan atau cache terasa bermasalah
Remove-Item -Recurse -Force .next
npm run dev
```

### Masalah Umum yang Sering Terjadi
- **`ECONNREFUSED` atau gagal konek database:** Pastikan service MySQL sudah dinyalakan dan isi `.env.local` sudah sesuai.
- **Port `3000` sudah dipakai aplikasi lain:** Hentikan terminal yang masih menjalankan `npm run dev` sebelumnya, atau jalankan di port lain:
  ```powershell
  npx next dev -p 3001
  ```
- **Perintah `npm` tidak dikenali:** Pastikan Node.js sudah terpasang dan terminal dibuka ulang setelah instalasi.
