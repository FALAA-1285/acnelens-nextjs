export type KelasId = "papula" | "pustula" | "blackhead";

export const URUTAN_KELAS: readonly KelasId[] = ["papula", "pustula", "blackhead"];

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
    label: 1,
    warna: "bg-rose",
    ringkas: "Benjolan kecil yang meradang, padat, dan kemerahan, tanpa nanah.",
    detail:
      "Benjolan kecil yang meradang, padat, dan kemerahan, tanpa nanah. Kelas ini sering samar dengan kondisi kulit lain karena tonjolan dan warnanya.",
  },
  pustula: {
    nama: "Pustula",
    label: 2,
    warna: "bg-sand",
    ringkas: "Benjolan meradang dengan ujung berisi nanah putih atau kekuningan.",
    detail:
      "Benjolan meradang dengan ujung berisi nanah putih atau kekuningan, biasanya dikelilingi kulit kemerahan.",
  },
  blackhead: {
    nama: "Blackhead",
    label: 0,
    warna: "bg-sage",
    ringkas: "Pori-pori tersumbat minyak dan sel kulit mati yang terbuka dan tampak gelap.",
    detail:
      "Komedo terbuka akibat pori-pori tersumbat sebum dan sel kulit mati yang teroksidasi udara sehingga tampak sebagai bintik hitam kecil.",
  },
};
