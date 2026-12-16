// app/buku/tambah/page.js — form tambah buku (CREATE). Alamat: /buku/tambah
import db from "@/lib/db";
import FormBuku from "@/components/FormBuku";

// Menyiapkan halaman tambah buku dengan mengambil daftar kategori dari database untuk pilihan dropdown pada formulir.
export default async function HalamanTambahBuku() {
  // Isi combobox: semua kategori dari database
  const [daftarKategori] = await db.query(
    "SELECT id, nama FROM kategori ORDER BY nama"
  );

  return (
    <div>
      <h1>Tambah Buku</h1>
      <FormBuku daftarKategori={daftarKategori} />
    </div>
  );
}
