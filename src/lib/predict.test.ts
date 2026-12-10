import { describe, expect, it } from "vitest";
import { bacaRespons, GalatPrediksi, kelasTertinggi, kirimFoto, persenBulat } from "./predict";

describe("bacaRespons", () => {
  it("membaca respons yang benar", () => {
    const hasil = bacaRespons({
      label: "pustula",
      probabilities: { papula: 0.11, pustula: 0.84, blackhead: 0.03, non_acne: 0.02 },
    });
    expect(hasil).toEqual({
      status: "berhasil",
      label: "pustula",
      probabilitas: { papula: 0.11, pustula: 0.84, blackhead: 0.03, non_acne: 0.02 },
    });
  });

  it("membaca label kulit normal", () => {
    const hasil = bacaRespons({
      label: "non_acne",
      probabilities: { papula: 0.1, pustula: 0.05, blackhead: 0.05, non_acne: 0.8 },
    });
    expect(hasil).toMatchObject({ status: "berhasil", label: "non_acne" });
  });

  it("model lama 3 kelas: kelas yang tidak dikirim dianggap 0", () => {
    const hasil = bacaRespons({ label: "papula", probabilities: { papula: 0.7, pustula: 0.2, blackhead: 0.1 } });
    expect(hasil).toEqual({
      status: "berhasil",
      label: "papula",
      probabilitas: { papula: 0.7, pustula: 0.2, blackhead: 0.1, non_acne: 0 },
    });
  });

  it("label null berarti tidak terdeteksi (tidak ada keypoint)", () => {
    expect(bacaRespons({ label: null, reason: "no_keypoint" })).toEqual({ status: "tidak_terdeteksi" });
  });

  it("menolak label yang bukan probabilitas tertinggi", () => {
    expect(() =>
      bacaRespons({ label: "papula", probabilities: { papula: 0.1, pustula: 0.8, blackhead: 0.05, non_acne: 0.05 } }),
    ).toThrow(GalatPrediksi);
  });

  it("menolak label yang probabilitasnya tidak dikirim", () => {
    expect(() =>
      bacaRespons({ label: "non_acne", probabilities: { papula: 0.7, pustula: 0.2, blackhead: 0.1 } }),
    ).toThrow(GalatPrediksi);
  });

  it("menolak total probabilitas yang jauh dari 1", () => {
    expect(() =>
      bacaRespons({ label: "papula", probabilities: { papula: 0.9, pustula: 0.5, blackhead: 0.1, non_acne: 0 } }),
    ).toThrow(GalatPrediksi);
  });

  it("menerima total yang sedikit meleset karena pembulatan", () => {
    const hasil = bacaRespons({
      label: "papula",
      probabilities: { papula: 0.26, pustula: 0.25, blackhead: 0.24, non_acne: 0.24 },
    });
    expect(hasil.status).toBe("berhasil");
  });

  it("menolak label tak dikenal, probabilitas rusak, dan bentuk data salah", () => {
    expect(() => bacaRespons({ label: "komedo", probabilities: { papula: 1, pustula: 0, blackhead: 0 } })).toThrow();
    expect(() => bacaRespons({ label: "papula", probabilities: { papula: "1", pustula: 0, blackhead: 0 } })).toThrow();
    expect(() => bacaRespons({ label: "papula", probabilities: { papula: 1.2, pustula: 0, blackhead: 0 } })).toThrow();
    expect(() => bacaRespons({ label: "papula", probabilities: { papula: 1, non_acne: -0.1 } })).toThrow();
    expect(() => bacaRespons({ label: "papula" })).toThrow();
    expect(() => bacaRespons(null)).toThrow();
    expect(() => bacaRespons("teks")).toThrow();
  });
});

describe("persenBulat", () => {
  it("selalu berjumlah tepat 100", () => {
    const kasus = [
      { papula: 0.25, pustula: 0.25, blackhead: 0.25, non_acne: 0.25 },
      { papula: 1 / 3, pustula: 1 / 3, blackhead: 1 / 3, non_acne: 0 },
      { papula: 0.335, pustula: 0.335, blackhead: 0.165, non_acne: 0.165 },
      { papula: 0.004, pustula: 0.006, blackhead: 0.98, non_acne: 0.01 },
      { papula: 0.5, pustula: 0.49, blackhead: 0.0, non_acne: 0.0 }, // total 0.99
      { papula: 0.51, pustula: 0.5, blackhead: 0.0, non_acne: 0.0 }, // total 1.01
    ];
    for (const p of kasus) {
      const h = persenBulat(p);
      expect(h.papula + h.pustula + h.blackhead + h.non_acne).toBe(100);
    }
  });

  it("membulatkan dengan wajar", () => {
    expect(persenBulat({ papula: 0.11, pustula: 0.84, blackhead: 0.03, non_acne: 0.02 })).toEqual({
      papula: 11,
      pustula: 84,
      blackhead: 3,
      non_acne: 2,
    });
  });
});

describe("kelasTertinggi", () => {
  it("memilih kelas dengan probabilitas terbesar", () => {
    expect(kelasTertinggi({ papula: 0.2, pustula: 0.1, blackhead: 0.6, non_acne: 0.1 })).toBe("blackhead");
    expect(kelasTertinggi({ papula: 0.1, pustula: 0.1, blackhead: 0.1, non_acne: 0.7 })).toBe("non_acne");
  });
});

describe("kirimFoto mode demo", () => {
  it("bisa dibatalkan lewat AbortSignal", async () => {
    const ctrl = new AbortController();
    const janji = kirimFoto(new File(["x"], "a.jpg", { type: "image/jpeg" }), { demo: true, signal: ctrl.signal });
    ctrl.abort();
    await expect(janji).rejects.toMatchObject({ name: "AbortError" });
  });
});
