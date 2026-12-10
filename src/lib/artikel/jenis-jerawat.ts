import type { DataArtikel } from "./tipe";

/** Berdasarkan AAD, "How to treat different types of acne" (diperbarui 12/9/2023). */
export const jenisJerawat: DataArtikel = {
  slug: "beda-jenis-jerawat-beda-cara",
  judul: "Beda jenis jerawat, beda pula cara mengatasinya",
  ringkas:
    "Komedo putih, komedo hitam, papula, pustula, hingga nodul dan kista terbentuk dengan cara berbeda dan butuh penanganan berbeda. Panduan ini membahas ciri, bahan aktif, dan waktu yang dibutuhkan untuk tiap jenis.",
  kategori: "Mengatasi jerawat",
  sumber: "American Academy of Dermatology",
  href: "https://www.aad.org/public/diseases/acne/diy/types-breakouts",
  gambar: "/img/artikel-jenis-hero.jpg",
  isi: [
    {
      t: "p",
      teks: "Tidak semua jerawat sama. Menurut American Academy of Dermatology (AAD), setiap jenis jerawat terbentuk dengan cara yang sedikit berbeda, sehingga perawatannya pun berbeda. Bahan yang ampuh untuk komedo belum tentu cukup untuk jerawat yang meradang, dan jerawat yang dalam tidak sebaiknya ditangani sendiri di rumah.",
    },
    {
      t: "p",
      teks: "Semua jerawat berawal dari hal yang sama: pori tersumbat oleh campuran minyak kulit (sebum), sel kulit mati, dan bakteri. Yang membedakan adalah apa yang terjadi pada sumbatan itu, apakah pori tetap tertutup, terbuka, atau peradangannya terdorong lebih dalam ke kulit.",
    },

    { t: "h2", teks: "Komedo:", miring: "pori yang tersumbat" },
    { t: "h3", teks: "Komedo putih (whitehead)" },
    {
      t: "p",
      teks: "Whitehead terjadi ketika pori yang tersumbat minyak, bakteri, dan sel kulit mati tertutup di bagian atasnya. Hasilnya benjolan sangat kecil berwarna putih atau sewarna kulit.",
    },
    { t: "h3", teks: "Komedo hitam (blackhead)" },
    {
      t: "p",
      teks: "Pada blackhead, pori yang tersumbat tetap terbuka. Isinya yang terpapar udara tampak sebagai titik gelap. Warna hitam itu bukan kotoran, jadi komedo hitam tidak akan hilang dengan digosok. Menggosok justru membuat kulit iritasi.",
    },
    { t: "h3", teks: "Cara mengatasi komedo" },
    {
      t: "daftar",
      isi: [
        "Pakai retinoid untuk membuka sumbatan pori. Adapalene adalah retinoid yang tersedia tanpa resep.",
        "Tambahkan sabun cuci muka dengan benzoil peroksida untuk mengurangi bakteri penyebab jerawat (P. acnes).",
        "Beri waktu 6–8 minggu. Jika komedo masih ada, temui dokter kulit. Dokter bisa melakukan ekstraksi komedo dengan alat steril atau memberi obat dengan kekuatan resep.",
      ],
    },

    { t: "h2", teks: "Papula dan pustula:", miring: "jerawat yang meradang" },
    { t: "h3", teks: "Papula" },
    {
      t: "p",
      teks: "Papula adalah tahap awal jerawat meradang. Ia terbentuk ketika minyak, bakteri, dan sel kulit mati terdorong lebih dalam ke kulit sehingga memicu peradangan. Bentuknya benjolan kecil, keras, dan merah. Jika jumlahnya banyak, kulit bisa terasa kasar seperti amplas saat diraba.",
    },
    { t: "h3", teks: "Pustula" },
    {
      t: "p",
      teks: "Pustula mirip papula, tetapi berisi cairan kekuningan (nanah), sehingga bagian tengahnya tampak putih atau kuning. Pustula tidak boleh dipencet, karena memencet bisa mendorong peradangan lebih dalam dan meninggalkan bekas.",
    },
    { t: "gambar", src: "/img/metode.jpg", keterangan: "Mulai dari satu produk, lalu amati reaksi kulit." },
    { t: "h3", teks: "Cara mengatasi papula dan pustula" },
    {
      t: "daftar",
      isi: [
        "Cuci wajah dua kali sehari dengan pembersih yang mengandung benzoil peroksida atau asam salisilat.",
        "Jangan memencet atau memecahkan pustula.",
        "Jika papula sangat banyak, atau tidak ada perbaikan setelah 6–8 minggu, temui dokter kulit.",
      ],
    },

    { t: "h2", teks: "Nodul dan kista:", miring: "jerawat yang dalam" },
    {
      t: "p",
      teks: "Nodul dan kista adalah jerawat yang terletak jauh di dalam kulit. Ukurannya besar, sering terasa nyeri, dan jenis inilah yang paling sering meninggalkan bekas luka permanen. Perawatan yang dijual bebas biasanya tidak cukup kuat untuk menjangkaunya.",
    },
    {
      t: "kutipan",
      teks: "Untuk nodul dan kista, semakin cepat ditangani dokter kulit, semakin kecil kemungkinan meninggalkan bekas luka.",
    },

    { t: "h2", teks: "Ringkasnya,", miring: "per jenis" },
    {
      t: "tabel",
      kolom: ["Jenis", "Ciri", "Yang bisa dilakukan", "Kapan ke dokter"],
      baris: [
        ["Komedo putih", "Benjolan kecil putih/sewarna kulit, pori tertutup", "Retinoid (adapalene) + pembersih benzoil peroksida", "Tidak membaik setelah 6–8 minggu"],
        ["Komedo hitam", "Titik gelap, pori terbuka; bukan kotoran", "Retinoid (adapalene) + pembersih benzoil peroksida; jangan digosok", "Tidak membaik setelah 6–8 minggu"],
        ["Papula", "Benjolan kecil, keras, merah", "Pembersih benzoil peroksida atau asam salisilat, dua kali sehari", "Jumlahnya banyak atau tidak membaik"],
        ["Pustula", "Seperti papula, tengahnya putih/kuning berisi nanah", "Pembersih benzoil peroksida atau asam salisilat; jangan dipencet", "Tidak membaik setelah 6–8 minggu"],
        ["Nodul dan kista", "Besar, dalam, nyeri, berisiko bekas luka", "Jangan ditangani sendiri", "Sesegera mungkin"],
      ],
    },
    {
      t: "p",
      teks: "Pesan dari AAD: hampir semua orang yang berjerawat bisa mendapatkan kulit yang bersih. Sebagian cukup dengan perawatan di rumah, sebagian lagi membutuhkan bantuan dokter kulit. Keduanya sama wajarnya.",
    },
  ],
};
