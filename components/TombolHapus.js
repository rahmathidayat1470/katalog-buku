"use client";
// components/TombolHapus.js — tombol hapus dengan konfirmasi. Dipakai untuk kategori DAN buku.
import { useActionState } from "react";

// Menyediakan tombol hapus yang meminta konfirmasi pengguna terlebih dahulu guna mencegah penghapusan data secara tidak sengaja.
export default function TombolHapus({ id, nama, aksiHapus }) {
  const [state, formAction] = useActionState(aksiHapus, {});

  // Tampilkan dialog konfirmasi sebelum form dikirim ke server; batalkan pengiriman jika pengguna memilih Cancel.
  function konfirmasi(event) {
    // confirm() menampilkan kotak OK/Cancel. Bila Cancel, pengiriman form dibatalkan.
    if (!confirm(`Yakin menghapus "${nama}"?`)) {
      event.preventDefault();
    }
  }

  return (
    <form action={formAction} onSubmit={konfirmasi} className="aksi">
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="tombol tombol-merah">
        Hapus
      </button>
      {state.galat && <span className="galat">{state.galat}</span>}
    </form>
  );
}
