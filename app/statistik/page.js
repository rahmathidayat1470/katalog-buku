// app/statistik/page.js — ringkasan statistik buku dan stok per kategori (READ)
import Link from "next/link";
import db from "@/lib/db";
import { formatRupiah } from "@/lib/format";

// Menghitung dan menampilkan ringkasan inventaris buku serta distribusi jumlah buku dan stok per kategori dari database.
export default async function HalamanStatistik() {
  // Hitung metrik agregat seluruh buku; COALESCE memastikan hasil tetap 0 jika tabel buku masih kosong.
  const [[ringkasan]] = await db.query(`
    SELECT
      COUNT(*) AS total_buku,
      COALESCE(SUM(stok), 0) AS total_stok,
      COALESCE(AVG(harga), 0) AS rata_harga,
      COALESCE(MAX(harga), 0) AS harga_tertinggi
    FROM buku
  `);

  // Kelompokkan buku berdasarkan kategori agar kategori yang belum memiliki buku tetap muncul dengan nilai 0.
  const [perKategori] = await db.query(`
    SELECT
      kategori.id,
      kategori.nama,
      COUNT(buku.id) AS jumlah_buku,
      COALESCE(SUM(buku.stok), 0) AS total_stok
    FROM kategori
    LEFT JOIN buku ON buku.kategori_id = kategori.id
    GROUP BY kategori.id, kategori.nama
    ORDER BY jumlah_buku DESC, kategori.nama ASC
  `);

  return (
    <div>
      <h1>Statistik Buku</h1>

      <div className="daftar-kartu kartu-statistik">
        <div className="kartu">
          <div className="label-kartu">Total Judul Buku</div>
          <p className="angka-kartu">{ringkasan.total_buku}</p>
        </div>
        <div className="kartu">
          <div className="label-kartu">Total Stok</div>
          <p className="angka-kartu">{ringkasan.total_stok}</p>
        </div>
        <div className="kartu">
          <div className="label-kartu">Rata-rata Harga</div>
          <p className="angka-kartu">{formatRupiah(ringkasan.rata_harga)}</p>
        </div>
        <div className="kartu">
          <div className="label-kartu">Harga Tertinggi</div>
          <p className="angka-kartu">
            {formatRupiah(ringkasan.harga_tertinggi)}
          </p>
        </div>
      </div>

      <h2>Ringkasan per Kategori</h2>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Kategori</th>
            <th className="angka">Jumlah Judul</th>
            <th className="angka">Total Stok</th>
          </tr>
        </thead>
        <tbody>
          {perKategori.map((k, urutan) => (
            <tr key={k.id}>
              <td>{urutan + 1}</td>
              <td>
                <Link href={`/kategori/${k.id}`}>{k.nama}</Link>
              </td>
              <td className="angka">{k.jumlah_buku}</td>
              <td className="angka">{k.total_stok}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
