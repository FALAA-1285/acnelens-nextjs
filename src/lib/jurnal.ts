/**
 * Data halaman /jurnal dan /jurnal/[slug].
 *
 * Isi setiap artikel (src/lib/artikel/) ditulis sendiri oleh tim AcneLens sebagai
 * pemaparan lengkap berdasarkan sumber yang dicantumkan — bukan salinan teks aslinya.
 * Informasi bersifat umum dan bukan pengganti saran dokter.
 *
 * Foto: Unsplash/Pexels (lisensi gratis), sudah di-color-grade agar senada
 * dengan palet situs. Daftar sumber foto ada di /public/img/SUMBER.md.
 */
import { bahanAktif } from "./artikel/bahan-aktif";
import { jenisJerawat } from "./artikel/jenis-jerawat";
import { jurnalAcuan } from "./artikel/jurnal-acuan";
import { kebiasaanMemperparah } from "./artikel/kebiasaan-memperparah";
import { kebiasaanMerawat } from "./artikel/kebiasaan-merawat";
import { kulitSawoMatang } from "./artikel/kulit-sawo-matang";
import { papulaPustula } from "./artikel/papula-pustula";
import { pedomanAad } from "./artikel/pedoman-aad";
import { perawatanRumah } from "./artikel/perawatan-rumah";
import type { Artikel, Blok, DataArtikel } from "./artikel/tipe";

export type { Artikel, Blok, Kategori } from "./artikel/tipe";

/** tanggal artikel ditulis */
export const TANGGAL_TULIS = "10 Des 2026";
export const TANGGAL_TULIS_ISO = "2026-12-10";

/** Kecepatan baca rata-rata (kata per menit) untuk menghitung "menit baca". */
const KATA_PER_MENIT = 200;

function teksBlok(b: Blok): string {
  switch (b.t) {
    case "p":
    case "h3":
    case "kutipan":
      return b.teks;
    case "h2":
      return `${b.teks} ${b.miring}`;
    case "daftar":
      return b.isi.join(" ");
    case "tabel":
      return [b.judul ?? "", ...b.kolom, ...b.baris.flat(), b.keterangan ?? ""].join(" ");
    case "gambar":
      return b.keterangan ?? "";
  }
}

function hitungMenitBaca(a: DataArtikel): number {
  const kata = [a.ringkas, ...a.isi.map(teksBlok)].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(kata / KATA_PER_MENIT));
}

export const JURNAL: Artikel[] = [
  jurnalAcuan,
  kebiasaanMerawat,
  kebiasaanMemperparah,
  jenisJerawat,
  papulaPustula,
  perawatanRumah,
  bahanAktif,
  pedomanAad,
  kulitSawoMatang,
].map((a) => ({ ...a, menitBaca: hitungMenitBaca(a) }));

export function cariArtikel(slug: string) {
  return JURNAL.find((a) => a.slug === slug);
}

/** Id jangkar untuk subjudul h2 ke-`i`, dipakai daftar isi. */
export function idBagian(i: number) {
  return `bagian-${i + 1}`;
}
