// app/kategori/page.js — daftar kategori (READ), dibaca dari MySQL
import Link from "next/link";
import db from "@/lib/db";

export default async function HalamanKategori() {
  // LEFT JOIN + COUNT: hitung jumlah buku di setiap kategori (kategori tanpa buku tetap tampil)
  const [daftarKategori] = await db.query(`
    SELECT kategori.id, kategori.nama, COUNT(buku.id) AS jumlah_buku
    FROM kategori
    LEFT JOIN buku ON buku.kategori_id = kategori.id
    GROUP BY kategori.id, kategori.nama
    ORDER BY kategori.nama
  `);

  return (
    <div>
      <h1>Daftar Kategori</h1>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Kategori</th>
            <th className="angka">Jumlah Buku</th>
          </tr>
        </thead>
        <tbody>
          {daftarKategori.map((kategori, urutan) => (
            <tr key={kategori.id}>
              <td>{urutan + 1}</td>
              <td>
                <Link href={`/kategori/${kategori.id}`}>{kategori.nama}</Link>
              </td>
              <td className="angka">{kategori.jumlah_buku}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
