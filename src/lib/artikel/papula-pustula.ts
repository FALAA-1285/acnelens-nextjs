import type { DataArtikel } from "./tipe";

/** Berdasarkan DermNet, "Inflammatory lesions in acne". */
export const papulaPustula: DataArtikel = {
  slug: "mengenal-papula-dan-pustula",
  judul: "Mengenal lesi jerawat yang meradang: papula dan pustula",
  ringkas:
    "Papula, pustula, nodul, dan pseudokista adalah lesi jerawat yang meradang. Artikel ini membahas ciri masing-masing, bagaimana peradangan itu terbentuk di dalam kulit, dan cara membedakannya.",
  kategori: "Jenis jerawat",
  sumber: "DermNet",
  href: "https://dermnetnz.org/topics/inflammatory-lesions-in-acne",
  gambar: "/img/artikel-lesi-hero.jpg",
  isi: [
    {
      t: "p",
      teks: "Jerawat dibagi menjadi dua kelompok besar: yang tidak meradang (komedo putih dan komedo hitam) dan yang meradang. Papula dan pustula, dua kelas yang dikenali AcneLens, termasuk kelompok kedua. Lesi yang meradang biasanya lebih terlihat, sering terasa nyeri, dan lebih berisiko meninggalkan noda atau bekas.",
    },
    {
      t: "p",
      teks: "Artikel ini mengikuti penjelasan DermNet, sumber dermatologi dari Selandia Baru, tentang jenis-jenis lesi yang meradang dan apa yang sebenarnya terjadi di dalam kulit saat jerawat menjadi merah dan bengkak.",
    },

    { t: "h2", teks: "Empat jenis", miring: "lesi yang meradang" },
    {
      t: "tabel",
      kolom: ["Lesi", "Ciri"],
      baris: [
        ["Papula", "Benjolan kecil berwarna merah, padat, tanpa titik nanah"],
        ["Pustula", "Benjolan meradang dengan titik putih atau kuning berisi nanah di tengahnya"],
        ["Nodul", "Benjolan merah yang besar dan terletak lebih dalam di kulit"],
        ["Pseudokista", "Nodul yang terasa lunak dan berisi cairan saat ditekan"],
      ],
    },
    {
      t: "p",
      teks: "Keempatnya sering terasa nyeri. Semakin besar dan dalam lesinya, semakin lama biasanya ia bertahan dan semakin besar risikonya meninggalkan bekas.",
    },

    { t: "h2", teks: "Ciri", miring: "masing-masing" },
    { t: "h3", teks: "Papula" },
    {
      t: "p",
      teks: "Papula berupa benjolan kecil berwarna kemerahan, terasa padat, dan sering nyeri saat disentuh. Tidak ada titik nanah yang terlihat di permukaannya. Papula yang kecil dan tidak terlalu merah kadang sulit dibedakan dari kulit biasa, dan inilah kelas yang paling sering salah ditebak di jurnal acuan AcneLens.",
    },
    { t: "gambar", src: "/img/kelas-papula-1.jpg", keterangan: "Papula: benjolan merah tanpa titik nanah." },
    { t: "h3", teks: "Pustula" },
    {
      t: "p",
      teks: "Pustula juga meradang, tetapi bagian tengahnya berisi nanah sehingga tampak titik putih atau kekuningan, sering dikelilingi kulit yang kemerahan. Nanah itu adalah kumpulan sel-sel kekebalan tubuh yang sedang melawan peradangan di dalam folikel.",
    },
    { t: "h3", teks: "Nodul dan pseudokista" },
    {
      t: "p",
      teks: "Lesi yang lebih besar dan lebih dalam disebut nodul. Bila nodul terasa lunak dan berisi cairan saat ditekan, ia disebut pseudokista. Kedua jenis ini biasanya bertahan lebih lama, lebih nyeri, dan sebaiknya diperiksakan ke dokter kulit.",
    },

    { t: "h2", teks: "Bagaimana", miring: "peradangan terbentuk" },
    {
      t: "p",
      teks: "Lesi yang meradang biasanya berawal dari komedo tertutup (whitehead) yang dindingnya pecah. Namun, lesi meradang juga bisa muncul dari kulit yang sebelumnya tampak normal.",
    },
    {
      t: "p",
      teks: "Peradangan itu sendiri adalah reaksi sistem kekebalan tubuh di sekitar unit pilosebasea, yaitu folikel rambut beserta kelenjar minyaknya. Beberapa hal memicunya:",
    },
    {
      t: "daftar",
      isi: [
        "Asam lemak bebas dan sebum yang bocor ke lapisan dermis setelah saluran folikel pecah.",
        "Zat kimia yang dihasilkan bakteri Cutibacterium acnes (dulu disebut Propionibacterium acnes) dan merembes ke dermis.",
        "Zat pemicu radang seperti interleukin-1α, interleukin-1β, dan TNF yang dilepaskan sel-sel dinding saluran kelenjar minyak, sebagai bagian dari kekebalan bawaan.",
        "Sisa material di dalam folikel yang memancing peradangan granulomatosa, dengan melibatkan sel makrofag dan sel raksasa.",
        "Reaksi hipersensitivitas terhadap bakteri jerawat, yang diduga menjadi penyebab acne fulminans, bentuk jerawat yang paling berat.",
      ],
    },
    {
      t: "kutipan",
      teks: "Titik putih atau kuning di tengah benjolan adalah pembeda utama pustula dari papula.",
    },

    { t: "h2", teks: "Pada kulit", miring: "yang lebih gelap" },
    {
      t: "p",
      teks: "Pada kulit sawo matang atau gelap, kemerahan sering tidak terlalu terlihat, sehingga papula bisa tampak sewarna kulit atau sedikit lebih gelap. Sebaliknya, noda gelap setelah jerawat sembuh cenderung bertahan lebih lama. Karena itu, menangani peradangan sejak dini penting untuk mencegah noda.",
    },

    { t: "h2", teks: "Kapan perlu", miring: "ke dokter kulit" },
    {
      t: "daftar",
      isi: [
        "Ada nodul atau pseudokista yang besar, dalam, dan nyeri.",
        "Jerawat meradang sangat banyak atau terus bertambah.",
        "Mulai muncul bekas luka atau noda yang tidak memudar.",
        "Kamu ragu dengan jenis lesinya. DermNet tidak memberikan konsultasi daring, jadi pemeriksaan langsung ke dokter tetap diperlukan.",
      ],
    },

    { t: "h2", teks: "Ringkasnya", miring: "" },
    {
      t: "daftar",
      isi: [
        "Papula: benjolan merah, padat, tanpa titik nanah.",
        "Pustula: benjolan meradang dengan titik putih atau kuning berisi nanah.",
        "Nodul dan pseudokista: lesi besar dan dalam yang perlu perhatian dokter.",
        "Peradangan terjadi ketika isi folikel bocor ke kulit dan memicu reaksi kekebalan tubuh.",
      ],
    },
  ],
};
