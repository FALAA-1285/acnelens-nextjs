import { URUTAN_KELAS, type KelasId } from "./kelas";

export type Probabilitas = Record<KelasId, number>;

/** Kotak crop persegi dalam piksel foto asli: pojok kiri atas dan panjang sisi. */
export type Kotak = { x: number; y: number; sisi: number };

export type HasilPrediksi = {
  kelas: KelasId;
  keyakinan: number;
  probabilitas: Probabilitas;
  /** false bila keyakinan < 0,5: pengguna diminta mengatur ulang kotaknya */
  yakin: boolean;
};

/*
 * Respons yang diharapkan dari backend (POST /prediksi, field "foto", "x", "y", "sisi"):
 *
 *   { "kelas": "pustula", "keyakinan": 0.86,
 *     "probabilitas": { "normal": 0.01, "blackhead": 0.02, "papula": 0.11, "pustula": 0.86 } }
 *
 * Bila keyakinan < 0,5 ada tambahan "yakin": false.
 *
 * Mode demo ditentukan di server (lib/backend.ts) lalu diteruskan sebagai prop
 * ke komponen halaman cek — bukan dibaca dari env di browser.
 */

const JEDA_DEMO_MS = 3500;

/** Galat yang pesannya aman ditampilkan langsung ke pengguna. */
export class GalatPrediksi extends Error {
  constructor(
    pesan: string,
    readonly status?: number,
  ) {
    super(pesan);
    this.name = "GalatPrediksi";
  }
}

export async function kirimFoto(
  file: File,
  kotak: Kotak,
  { demo, signal }: { demo: boolean; signal?: AbortSignal },
): Promise<HasilPrediksi> {
  if (demo) return hasilDemo(signal);

  // Foto ASLI + koordinat. Pemotongan dan resize dilakukan backend, supaya sama dengan notebook.
  const form = new FormData();
  form.append("foto", file);
  form.append("x", String(kotak.x));
  form.append("y", String(kotak.y));
  form.append("sisi", String(kotak.sisi));

  // Lewat route internal /api/predict supaya alamat backend tidak terlihat di browser
  const res = await fetch("/api/predict", { method: "POST", body: form, signal });
  if (!res.ok) {
    const info = (await res.json().catch(() => null)) as { error?: unknown } | null;
    const pesan =
      typeof info?.error === "string" && info.error
        ? info.error
        : "Server memberi respons yang tidak terduga. Coba lagi beberapa saat lagi.";
    throw new GalatPrediksi(pesan, res.status);
  }

  return bacaRespons(await res.json());
}

function isKelasId(nilai: unknown): nilai is KelasId {
  return typeof nilai === "string" && (URUTAN_KELAS as readonly string[]).includes(nilai);
}

/** Keempat kelas wajib ada, masing-masing berupa angka 0..1. */
function bacaProbabilitas(nilai: unknown): Probabilitas | null {
  if (typeof nilai !== "object" || nilai === null) return null;
  const hasil = {} as Probabilitas;
  for (const id of URUTAN_KELAS) {
    const p: unknown = Reflect.get(nilai, id);
    if (typeof p !== "number" || !Number.isFinite(p) || p < 0 || p > 1) return null;
    hasil[id] = p;
  }
  return hasil;
}

/** Kelas dengan probabilitas terbesar. */
export function kelasTertinggi(p: Probabilitas): KelasId {
  return URUTAN_KELAS.reduce((a, b) => (p[a] >= p[b] ? a : b));
}

const TOLERANSI_TOTAL = 0.02;

/**
 * Respons API datang dari luar aplikasi, jadi bentuknya diperiksa saat runtime.
 * Kelas yang tidak dikenal, probabilitas rusak, total yang jauh dari 1, atau kelas
 * yang tidak sama dengan probabilitas tertinggi dianggap galat server — supaya
 * halaman hasil tidak pernah menampilkan dua jawaban yang saling bertentangan.
 */
export function bacaRespons(data: unknown): HasilPrediksi {
  const galat = new GalatPrediksi("Server memberi respons yang tidak terduga. Coba lagi beberapa saat lagi.");
  if (typeof data !== "object" || data === null) throw galat;

  const kelas: unknown = Reflect.get(data, "kelas");
  const probabilitas = bacaProbabilitas(Reflect.get(data, "probabilitas"));
  if (!isKelasId(kelas) || !probabilitas) throw galat;

  const total = URUTAN_KELAS.reduce((s, id) => s + probabilitas[id], 0);
  if (Math.abs(total - 1) > TOLERANSI_TOTAL) throw galat;
  if (probabilitas[kelas] < probabilitas[kelasTertinggi(probabilitas)]) throw galat;

  return { kelas, keyakinan: probabilitas[kelas], probabilitas, yakin: Reflect.get(data, "yakin") !== false };
}

function hasilDemo(signal?: AbortSignal): Promise<HasilPrediksi> {
  return new Promise((resolve, reject) => {
    const batal = () => {
      clearTimeout(timer);
      reject(new DOMException("Dibatalkan", "AbortError"));
    };
    if (signal?.aborted) {
      reject(new DOMException("Dibatalkan", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", batal);
      resolve(acakHasil());
    }, JEDA_DEMO_MS);

    signal?.addEventListener("abort", batal, { once: true });
  });
}

function acakHasil(): HasilPrediksi {
  const bobot = URUTAN_KELAS.map(() => Math.random() ** 3);
  const total = bobot.reduce((a, b) => a + b, 0);
  const probabilitas: Probabilitas = { papula: 0, pustula: 0, blackhead: 0, normal: 0 };
  URUTAN_KELAS.forEach((id, i) => {
    probabilitas[id] = bobot[i] / total;
  });
  const kelas = kelasTertinggi(probabilitas);
  const keyakinan = probabilitas[kelas];
  return { kelas, keyakinan, probabilitas, yakin: keyakinan >= 0.5 };
}

/**
 * Persen bulat untuk tiap kelas yang jumlahnya selalu tepat 100
 * (metode sisa terbesar), supaya tidak muncul total 99% atau 101%.
 */
export function persenBulat(p: Probabilitas): Record<KelasId, number> {
  // normalisasi dulu: total dari backend boleh sedikit meleset dari 1
  const total = URUTAN_KELAS.reduce((s, id) => s + p[id], 0) || 1;
  const mentah = URUTAN_KELAS.map((id) => ({ id, nilai: (p[id] / total) * 100 }));
  const hasil = Object.fromEntries(mentah.map((m) => [m.id, Math.floor(m.nilai)])) as Record<KelasId, number>;
  let sisa = 100 - URUTAN_KELAS.reduce((s, id) => s + hasil[id], 0);
  const urutSisa = [...mentah].sort((a, b) => (b.nilai % 1) - (a.nilai % 1));
  for (const m of urutSisa) {
    if (sisa <= 0) break;
    hasil[m.id] += 1;
    sisa -= 1;
  }
  return hasil;
}
