// app/page.js — halaman beranda (alamat: /)
import KartuMenu from "@/components/KartuMenu";

// Halaman beranda yang berfungsi sebagai pintu masuk utama menuju fitur pengelolaan buku, kategori, dan statistik.
export default function Beranda() {
  return (
    <div>
      <h1>Selamat Datang di Katalog Buku</h1>
      <p>Aplikasi sederhana untuk mencatat buku dan kategorinya.</p>

      <div className="daftar-kartu">
        <KartuMenu
          judul="Buku"
          keterangan="Lihat, tambah, ubah, dan hapus buku."
          alamat="/buku"
        />
        <KartuMenu
          judul="Kategori"
          keterangan="Kelola kategori buku."
          alamat="/kategori"
        />
        {/* <KartuMenu
          judul="Statistik"
          keterangan="Lihat statistik buku dan kategori."
          alamat="/statistik"
        /> */}
        {/* <KartuMenu
          judul="Tentang"
          keterangan="Kenali aplikasi ini."
          alamat="/tentang"
        /> */}
      </div>
    </div>
  );
}
