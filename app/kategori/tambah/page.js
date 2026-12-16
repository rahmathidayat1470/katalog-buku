// app/kategori/tambah/page.js — form tambah kategori (CREATE). Alamat: /kategori/tambah
import FormKategori from "@/components/FormKategori";

// Menyediakan halaman dengan formulir kosong untuk menambahkan kategori buku baru.
export default function HalamanTambahKategori() {
  return (
    <div>
      <h1>Tambah Kategori</h1>
      <FormKategori />
    </div>
  );
}
