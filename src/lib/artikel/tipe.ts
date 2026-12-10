export type Kategori = "Riset" | "Perawatan" | "Mengatasi jerawat" | "Jenis jerawat";

export type Blok =
  | { t: "p"; teks: string }
  /** subjudul besar; `miring` ditulis dengan huruf serif miring. Juga menjadi entri daftar isi. */
  | { t: "h2"; teks: string; miring: string }
  | { t: "h3"; teks: string }
  | { t: "gambar"; src: string; keterangan?: string }
  | { t: "kutipan"; teks: string }
  | { t: "daftar"; isi: string[] }
  /** tabel data; `judul` tampil di atas, `keterangan` di bawah */
  | { t: "tabel"; judul?: string; kolom: string[]; baris: string[][]; keterangan?: string };

export type DataArtikel = {
  slug: string;
  judul: string;
  ringkas: string;
  kategori: Kategori;
  sumber: string;
  tahun?: string;
  href: string;
  gambar: string;
  isi: Blok[];
};

export type Artikel = DataArtikel & { menitBaca: number };
