/** Nama kelas sama persis dengan yang dikirim backend (KELAS di notebook v7). */
export type KelasId = "papula" | "pustula" | "blackhead" | "normal";

export const URUTAN_KELAS: readonly KelasId[] = ["papula", "pustula", "blackhead", "normal"];

/** Urutan label saat model dilatih (harus sama dengan KELAS di notebook): 0 normal, 1 blackhead, 2 papula, 3 pustula. */
export const URUTAN_LABEL: readonly KelasId[] = ["normal", "blackhead", "papula", "pustula"];

type InfoKelas = {
  nama: string;
  label: number;
  warna: string;
  ringkas: string;
  detail: string;
};

export const KELAS: Record<KelasId, InfoKelas> = {
  papula: {
    nama: "Papula",
    label: 2,
    warna: "bg-rose",
    ringkas: "Benjolan kecil yang meradang, padat, dan kemerahan, tanpa nanah.",
    detail:
      "Benjolan kecil yang meradang, padat, dan kemerahan, tanpa nanah. Kelas ini sering samar dengan kondisi kulit lain karena tonjolan dan warnanya.",
  },
  pustula: {
    nama: "Pustula",
    label: 3,
    warna: "bg-sand",
    ringkas: "Benjolan meradang dengan ujung berisi nanah putih atau kekuningan.",
    detail:
      "Benjolan meradang dengan ujung berisi nanah putih atau kekuningan, biasanya dikelilingi kulit kemerahan.",
  },
  blackhead: {
    nama: "Blackhead",
    label: 1,
    warna: "bg-sage",
    ringkas: "Pori-pori tersumbat minyak dan sel kulit mati yang terbuka dan tampak gelap.",
    detail:
      "Komedo terbuka akibat pori-pori tersumbat sebum dan sel kulit mati yang teroksidasi udara sehingga tampak sebagai bintik hitam kecil.",
  },
  normal: {
    nama: "Kulit normal",
    label: 0,
    warna: "bg-mist",
    ringkas: "Tidak ada lesi jerawat pada area yang difoto.",
    detail:
      "Tidak ada lesi jerawat pada area yang difoto. Pori dan tekstur kulit tetap terlihat seperti biasa.",
  },
};
