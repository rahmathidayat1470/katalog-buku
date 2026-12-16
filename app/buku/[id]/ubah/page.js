// app/buku/[id]/ubah/page.js — form ubah buku (UPDATE). Alamat: /buku/3/ubah
import { notFound } from "next/navigation";
import db from "@/lib/db";
import FormBuku from "@/components/FormBuku";

// Mengambil data buku yang akan diedit beserta daftar kategori untuk mengisi nilai awal pada formulir ubah buku.
export default async function HalamanUbahBuku({ params }) {
  const { id } = await params;

  // Pastikan buku dengan ID tersebut benar-benar ada sebelum formulir ditampilkan.
  const [hasil] = await db.query("SELECT * FROM buku WHERE id = ?", [id]);
  const buku = hasil[0];
  if (!buku) notFound();

  // Ambil seluruh kategori agar pengguna dapat memindahkan buku ke kategori lain jika diperlukan.
  const [daftarKategori] = await db.query(
    "SELECT id, nama FROM kategori ORDER BY nama"
  );

  return (
    <div>
      <h1>Ubah Buku</h1>
      <FormBuku daftarKategori={daftarKategori} buku={buku} />
    </div>
  );
}
