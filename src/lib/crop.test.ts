import { describe, expect, it } from "vitest";
import { pusatkan, ubahZoom, type AturanCrop, type Titik } from "./crop";

// foto 1200 x 900 tampil 400 x 300 di layar, kotak 300 x 300
const FOTO = { width: 400, height: 300 };
const KOTAK = { width: 300, height: 300 };
const KE_ASLI = 3;

/** Titik foto asli yang berada di tengah kotak. */
const tengah = ({ crop, zoom }: AturanCrop): Titik => ({
  x: (FOTO.width / 2 - crop.x / zoom) * KE_ASLI,
  y: (FOTO.height / 2 - crop.y / zoom) * KE_ASLI,
});
/** Letak titik foto asli di layar, dihitung dari tengah wadah. */
const diLayar = (p: Titik, { crop, zoom }: AturanCrop): Titik => ({
  x: crop.x + (p.x / KE_ASLI - FOTO.width / 2) * zoom,
  y: crop.y + (p.y / KE_ASLI - FOTO.height / 2) * zoom,
});

describe("pusatkan", () => {
  const jerawat = { x: 748, y: 548 };

  it("ketukan pertama: jerawat pindah ke tengah kotak yang diperbesar", () => {
    const awal = { crop: { x: 0, y: 0 }, zoom: 1 };
    const hasil = pusatkan(diLayar(jerawat, awal), awal, 6, FOTO, KOTAK);
    expect(hasil.zoom).toBe(6);
    expect(tengah(hasil).x).toBeCloseTo(748);
    expect(tengah(hasil).y).toBeCloseTo(548);
  });

  it("ketukan kedua: memperbaiki letak tanpa mengubah zoom", () => {
    const meleset = { crop: { x: -270, y: -150 }, zoom: 6 };
    const hasil = pusatkan(diLayar(jerawat, meleset), meleset, 6, FOTO, KOTAK);
    expect(hasil.zoom).toBe(6);
    expect(tengah(hasil).x).toBeCloseTo(748);
    expect(tengah(hasil).y).toBeCloseTo(548);
  });

  it("di tepi foto, kotak tidak keluar dari foto", () => {
    const awal = { crop: { x: 0, y: 0 }, zoom: 1 };
    const t = tengah(pusatkan(diLayar({ x: 0, y: 0 }, awal), awal, 6, FOTO, KOTAK));
    expect(t.x).toBeCloseTo(75); // setengah sisi kotak: 900 / 6 / 2
    expect(t.y).toBeCloseTo(75);
  });
});

describe("ubahZoom", () => {
  it("titik di tengah kotak tidak bergeser", () => {
    const awal = { crop: { x: -300, y: -200 }, zoom: 4 };
    for (const z of [1.5, 8, 30]) {
      expect(tengah(ubahZoom(awal, z)).x).toBeCloseTo(tengah(awal).x);
      expect(tengah(ubahZoom(awal, z)).y).toBeCloseTo(tengah(awal).y);
    }
  });
});
