import { afterEach, describe, expect, it, vi } from "vitest";
import { bacaRespons, GalatPrediksi, kelasTertinggi, kirimFoto, persenBulat } from "./predict";

const PROB = { papula: 0.11, pustula: 0.84, blackhead: 0.03, normal: 0.02 };

describe("bacaRespons", () => {
  it("membaca respons yang benar", () => {
    expect(bacaRespons({ kelas: "pustula", keyakinan: 0.84, probabilitas: PROB })).toEqual({
      kelas: "pustula",
      keyakinan: 0.84,
      probabilitas: PROB,
      yakin: true,
    });
  });

  it("membaca penanda tidak yakin", () => {
    const hasil = bacaRespons({
      kelas: "papula",
      keyakinan: 0.45,
      yakin: false,
      probabilitas: { papula: 0.45, pustula: 0.4, blackhead: 0.1, normal: 0.05 },
    });
    expect(hasil).toMatchObject({ kelas: "papula", yakin: false });
  });

  it("menolak kelas yang bukan probabilitas tertinggi", () => {
    expect(() => bacaRespons({ kelas: "papula", probabilitas: PROB })).toThrow(GalatPrediksi);
  });

  it("menolak total probabilitas yang jauh dari 1", () => {
    expect(() =>
      bacaRespons({ kelas: "papula", probabilitas: { papula: 0.9, pustula: 0.5, blackhead: 0.1, normal: 0 } }),
    ).toThrow(GalatPrediksi);
  });

  it("menerima total yang sedikit meleset karena pembulatan", () => {
    const hasil = bacaRespons({
      kelas: "papula",
      probabilitas: { papula: 0.26, pustula: 0.25, blackhead: 0.24, normal: 0.24 },
    });
    expect(hasil.kelas).toBe("papula");
  });

  it("menolak kelas tak dikenal, probabilitas rusak atau tidak lengkap, dan bentuk data salah", () => {
    const nol = { pustula: 0, blackhead: 0, normal: 0 };
    expect(() => bacaRespons({ kelas: "non_acne", probabilitas: { papula: 1, ...nol } })).toThrow();
    expect(() => bacaRespons({ kelas: "papula", probabilitas: { papula: "1", ...nol } })).toThrow();
    expect(() => bacaRespons({ kelas: "papula", probabilitas: { papula: 1.2, ...nol } })).toThrow();
    expect(() => bacaRespons({ kelas: "papula", probabilitas: { ...nol, papula: 1, normal: -0.1 } })).toThrow();
    expect(() => bacaRespons({ kelas: "papula", probabilitas: { papula: 0.7, pustula: 0.2, blackhead: 0.1 } })).toThrow();
    expect(() => bacaRespons({ kelas: "papula" })).toThrow();
    expect(() => bacaRespons(null)).toThrow();
    expect(() => bacaRespons("teks")).toThrow();
  });
});

describe("persenBulat", () => {
  it("selalu berjumlah tepat 100", () => {
    const kasus = [
      { papula: 0.25, pustula: 0.25, blackhead: 0.25, normal: 0.25 },
      { papula: 1 / 3, pustula: 1 / 3, blackhead: 1 / 3, normal: 0 },
      { papula: 0.335, pustula: 0.335, blackhead: 0.165, normal: 0.165 },
      { papula: 0.004, pustula: 0.006, blackhead: 0.98, normal: 0.01 },
      { papula: 0.5, pustula: 0.49, blackhead: 0.0, normal: 0.0 }, // total 0.99
      { papula: 0.51, pustula: 0.5, blackhead: 0.0, normal: 0.0 }, // total 1.01
    ];
    for (const p of kasus) {
      const h = persenBulat(p);
      expect(h.papula + h.pustula + h.blackhead + h.normal).toBe(100);
    }
  });

  it("membulatkan dengan wajar", () => {
    expect(persenBulat({ papula: 0.11, pustula: 0.84, blackhead: 0.03, normal: 0.02 })).toEqual({
      papula: 11,
      pustula: 84,
      blackhead: 3,
      normal: 2,
    });
  });
});

describe("kelasTertinggi", () => {
  it("memilih kelas dengan probabilitas terbesar", () => {
    expect(kelasTertinggi({ papula: 0.2, pustula: 0.1, blackhead: 0.6, normal: 0.1 })).toBe("blackhead");
    expect(kelasTertinggi({ papula: 0.1, pustula: 0.1, blackhead: 0.1, normal: 0.7 })).toBe("normal");
  });
});

describe("kirimFoto", () => {
  const foto = new File(["isi foto asli"], "a.jpg", { type: "image/jpeg" });
  const kotak = { x: 356, y: 200, sisi: 225 };
  afterEach(() => vi.unstubAllGlobals());

  it("mode demo bisa dibatalkan lewat AbortSignal", async () => {
    const ctrl = new AbortController();
    const janji = kirimFoto(foto, kotak, { demo: true, signal: ctrl.signal });
    ctrl.abort();
    await expect(janji).rejects.toMatchObject({ name: "AbortError" });
  });

  it("mengirim foto asli tanpa diubah beserta koordinat kotaknya", async () => {
    const fetchPalsu = vi.fn(async () => Response.json({ kelas: "pustula", keyakinan: 0.84, probabilitas: PROB }));
    vi.stubGlobal("fetch", fetchPalsu);
    await expect(kirimFoto(foto, kotak, { demo: false })).resolves.toMatchObject({ kelas: "pustula" });

    const [, opsi] = fetchPalsu.mock.calls[0] as unknown as [string, RequestInit];
    const form = opsi.body as FormData;
    expect(await (form.get("foto") as File).text()).toBe("isi foto asli");
    expect([form.get("x"), form.get("y"), form.get("sisi")]).toEqual(["356", "200", "225"]);
  });
});
