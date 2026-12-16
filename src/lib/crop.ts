/**
 * Hitungan letak kotak crop. Mengikuti cara react-easy-crop menampilkan foto:
 * translate(crop) lalu scale(zoom), dengan kotak selalu di tengah wadah.
 */

export type Titik = { x: number; y: number };
export type Ukuran = { width: number; height: number };
export type AturanCrop = { crop: Titik; zoom: number };

const batasi = (n: number, maks: number) => Math.min(maks, Math.max(-maks, n));

/** Ubah zoom tanpa menggeser titik yang sedang berada di tengah kotak. */
export function ubahZoom({ crop, zoom }: AturanCrop, zoomBaru: number): AturanCrop {
  const skala = zoomBaru / zoom;
  return { crop: { x: crop.x * skala, y: crop.y * skala }, zoom: zoomBaru };
}

/**
 * Pindahkan titik yang diketuk ke tengah kotak.
 * `ketuk` = jarak titik dari tengah wadah (piksel layar); `foto` = ukuran foto di layar pada zoom 1.
 * Di tepi foto, kotak berhenti di batas foto, jadi titiknya bisa tidak tepat di tengah.
 */
export function pusatkan(
  ketuk: Titik,
  { crop, zoom }: AturanCrop,
  zoomBaru: number,
  foto: Ukuran,
  kotak: Ukuran,
): AturanCrop {
  const geser = (titik: number, posisi: number, sisiFoto: number, sisiKotak: number) =>
    batasi((-(titik - posisi) / zoom) * zoomBaru, Math.max(0, (sisiFoto * zoomBaru - sisiKotak) / 2));
  return {
    crop: {
      x: geser(ketuk.x, crop.x, foto.width, kotak.width),
      y: geser(ketuk.y, crop.y, foto.height, kotak.height),
    },
    zoom: zoomBaru,
  };
}
