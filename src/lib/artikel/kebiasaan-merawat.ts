import type { DataArtikel } from "./tipe";

/** Berdasarkan AAD, "6 skin care habits that can clear acne" (diperbarui 16/11/2022). */
export const kebiasaanMerawat: DataArtikel = {
  slug: "kebiasaan-merawat-kulit-berjerawat",
  judul: "Kebiasaan sederhana untuk merawat kulit berjerawat",
  ringkas:
    "Enam kebiasaan yang disarankan dokter kulit untuk membantu jerawat membaik: mencuci wajah dengan benar, memilih produk yang lembut, merawat rambut, konsisten, tidak menyentuh jerawat, dan melindungi kulit dari matahari.",
  kategori: "Perawatan",
  sumber: "American Academy of Dermatology",
  href: "https://www.aad.org/public/diseases/acne/skin-care/tips",
  gambar: "/img/artikel-rawat-isi.jpg",
  isi: [
    {
      t: "p",
      teks: "Merawat kulit berjerawat tidak harus rumit atau mahal. Menurut para dokter kulit di American Academy of Dermatology (AAD), yang paling berpengaruh justru kebiasaan sehari-hari yang dilakukan dengan benar dan konsisten. Obat jerawat sebagus apa pun akan sulit bekerja jika kulit terus diiritasi oleh cara merawat yang keliru.",
    },
    {
      t: "p",
      teks: "AAD merangkum enam kebiasaan dasar yang bisa dilakukan di rumah. Kebiasaan ini berlaku untuk hampir semua jenis jerawat, baik komedo maupun jerawat yang meradang, dan bisa dipadukan dengan obat jerawat yang sedang kamu pakai.",
    },

    { t: "h2", teks: "1. Jaga kebersihan kulit", miring: "dengan lembut" },
    {
      t: "p",
      teks: "Cuci wajah paling banyak dua kali sehari, ditambah setiap kali selesai berkeringat, misalnya setelah olahraga atau beraktivitas di udara panas. Keringat yang dibiarkan menempel bisa ikut memperburuk jerawat.",
    },
    {
      t: "p",
      teks: "Gunakan pembersih yang lembut dan tidak mengandung butiran kasar (non-abrasif). Oleskan dengan ujung jari saja. Waslap, spons, dan alat pembersih lain mudah membuat kulit iritasi, dan kulit yang iritasi justru tampak lebih merah serta lebih lama pulih.",
    },
    { t: "gambar", src: "/img/artikel-rawat-hero.jpg", keterangan: "Cukup air dan pembersih yang lembut, tanpa digosok keras." },

    { t: "h2", teks: "2. Pilih produk", miring: "yang lembut" },
    {
      t: "p",
      teks: "Cari produk perawatan kulit yang berlabel bebas alkohol (alcohol-free). Hindari astringen, toner, dan eksfoliator yang keras. Produk seperti ini membuat kulit kering, dan kulit yang terlalu kering bisa membuat jerawat tampak lebih parah.",
    },
    {
      t: "p",
      teks: "Untuk pelembap, tabir surya, dan riasan, pilih yang berlabel non-comedogenic atau “tidak menyumbat pori”. Label ini menandakan produk dirancang agar tidak memicu komedo baru.",
    },

    { t: "h2", teks: "3. Keramas", miring: "secara teratur" },
    {
      t: "p",
      teks: "Minyak dari rambut bisa berpindah ke kulit dan memicu jerawat, terutama di dahi. Jika rambutmu berminyak, keramaslah lebih sering. Usahakan juga agar rambut tidak terus-menerus menempel di wajah, misalnya dengan menjauhkan poni dari dahi.",
    },

    { t: "h2", teks: "4. Konsisten dengan", miring: "satu perawatan" },
    {
      t: "p",
      teks: "Berganti-ganti produk terlalu cepat membuat kulit terus beradaptasi dan mudah iritasi. Obat jerawat butuh waktu untuk bekerja: perubahan biasanya baru terlihat setelah beberapa minggu sampai beberapa bulan pemakaian rutin.",
    },
    {
      t: "kutipan",
      teks: "Sebagian besar perawatan jerawat butuh beberapa minggu sebelum hasilnya terlihat. Kesabaran adalah bagian dari perawatan.",
    },

    { t: "h2", teks: "5. Jauhkan", miring: "tangan dari wajah" },
    {
      t: "p",
      teks: "Menyentuh, mengorek, atau memencet jerawat memperlambat penyembuhan. Kebiasaan ini juga menaikkan risiko bekas luka (jaringan parut) dan hiperpigmentasi pascainflamasi, yaitu noda gelap yang tertinggal setelah jerawat sembuh. Noda seperti ini bisa bertahan jauh lebih lama daripada jerawatnya sendiri.",
    },

    { t: "h2", teks: "6. Lindungi kulit dari", miring: "sinar matahari" },
    {
      t: "p",
      teks: "Paparan sinar ultraviolet, baik dari matahari maupun tanning bed, menaikkan risiko kanker kulit dan bisa memperburuk jerawat. Beberapa obat jerawat juga membuat kulit lebih peka terhadap sinar UV, sehingga kulit lebih mudah terbakar.",
    },
    {
      t: "daftar",
      isi: [
        "Hindari berjemur atau tanning, baik di luar ruangan maupun dengan alat.",
        "Cari tempat teduh saat matahari terik.",
        "Kenakan pakaian pelindung, terutama yang memiliki label UPF.",
        "Pakai tabir surya spektrum luas (broad-spectrum), tahan air, dengan SPF 30 atau lebih pada kulit yang tidak tertutup pakaian.",
        "Pilih tabir surya berlabel non-comedogenic agar tidak menyumbat pori.",
      ],
    },

    { t: "h2", teks: "Kapan perlu", miring: "ke dokter kulit" },
    {
      t: "p",
      teks: "Jerawat memang butuh waktu untuk membaik. Namun, jika jerawat terus muncul walaupun kebiasaan di atas sudah dijalankan dengan rutin, sebaiknya periksakan diri ke dokter spesialis kulit. Dokter dapat mengobati jerawat yang ada, mencegah jerawat baru, dan mengurangi kemungkinan timbulnya bekas luka.",
    },

    { t: "h2", teks: "Ringkasnya", miring: "setiap hari" },
    {
      t: "daftar",
      isi: [
        "Cuci wajah dengan lembut memakai ujung jari, maksimal dua kali sehari dan setelah berkeringat.",
        "Pakai produk bebas alkohol dan non-comedogenic; hindari astringen, toner, dan eksfoliator keras.",
        "Keramas teratur dan jauhkan rambut dari wajah.",
        "Bertahan dengan satu perawatan selama beberapa minggu sampai bulan sebelum menilai hasilnya.",
        "Jangan menyentuh, mengorek, atau memencet jerawat.",
        "Lindungi kulit dari sinar UV dengan teduh, pakaian, dan tabir surya SPF 30+.",
      ],
    },
  ],
};
