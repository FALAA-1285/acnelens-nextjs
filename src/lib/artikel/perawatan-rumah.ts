import type { DataArtikel } from "./tipe";

/** Berdasarkan NHS, "Acne" (ditinjau 22 September 2026). */
export const perawatanRumah: DataArtikel = {
  slug: "perawatan-jerawat-di-rumah",
  judul: "Jerawat: gejala, perawatan di rumah, dan kapan perlu ke dokter",
  ringkas:
    "Panduan lengkap dari layanan kesehatan Inggris (NHS): gejala dan jenis jerawat, apa yang boleh dan tidak boleh dilakukan di rumah, kapan perlu ke dokter, pengobatan yang bisa diresepkan, serta penyebab dan pemicunya.",
  kategori: "Mengatasi jerawat",
  sumber: "NHS",
  href: "https://www.nhs.uk/conditions/acne/",
  gambar: "/img/artikel-rumah-hero.jpg",
  isi: [
    {
      t: "p",
      teks: "Jerawat adalah kondisi kulit yang sangat umum. Keparahannya bisa ringan sampai berat, dan biasanya muncul di wajah, dada, dan punggung. Panduan dari NHS, layanan kesehatan nasional Inggris, membahas jerawat dari awal sampai akhir: cara mengenalinya, cara merawatnya di rumah, dan kapan sudah waktunya meminta bantuan tenaga kesehatan.",
    },

    { t: "h2", teks: "Gejala", miring: "jerawat" },
    {
      t: "daftar",
      isi: [
        "Kulit berminyak.",
        "Muncul bintik atau jerawat.",
        "Benjolan besar yang kadang terasa sakit.",
        "Perubahan warna atau tekstur kulit, termasuk bekas luka.",
        "Kulit terasa panas atau nyeri.",
      ],
    },
    {
      t: "p",
      teks: "Jerawat juga bisa memengaruhi kesehatan mental, misalnya menimbulkan rasa cemas, depresi, atau rendah diri. Dampak ini nyata dan sama pentingnya untuk diperhatikan seperti dampak fisiknya.",
    },
    { t: "h3", teks: "Jenis-jenis jerawat" },
    {
      t: "tabel",
      kolom: ["Jenis", "Ciri"],
      baris: [
        ["Komedo putih (whitehead)", "Benjolan kecil berwarna putih atau sewarna kulit"],
        ["Komedo hitam (blackhead)", "Titik kecil berwarna gelap di pori yang terbuka"],
        ["Papula", "Benjolan kecil merah yang bisa terasa sakit"],
        ["Pustula", "Seperti papula, dengan ujung putih berisi nanah"],
        ["Nodul", "Benjolan keras yang besar di bawah kulit, sering terasa sakit"],
        ["Kista", "Benjolan besar berisi nanah, paling berisiko meninggalkan bekas"],
        ["Bekas luka", "Lubang kecil yang dalam (ice-pick) atau cekungan lebar bersudut (boxcar)"],
      ],
    },

    { t: "h2", teks: "Yang bisa dilakukan", miring: "di rumah" },
    { t: "h3", teks: "Lakukan" },
    {
      t: "daftar",
      isi: [
        "Cuci area yang berjerawat dua kali sehari dengan pembersih yang lembut.",
        "Bersihkan riasan di akhir hari.",
        "Pakai produk yang berlabel non-comedogenic, artinya tidak menyumbat pori.",
        "Coba produk yang mengandung asam salisilat atau benzoil peroksida. Tanyakan ke apoteker produk mana yang cocok.",
        "Untuk jerawat di dada atau punggung, kenakan pakaian longgar yang menyerap keringat, terutama saat banyak berkeringat.",
      ],
    },
    { t: "h3", teks: "Jangan" },
    {
      t: "daftar",
      isi: [
        "Jangan memencet atau mengorek jerawat, karena bisa meninggalkan bekas luka.",
        "Jangan menggosok kulit dengan keras.",
      ],
    },
    { t: "gambar", src: "/img/artikel-rumah-isi.jpg", keterangan: "Pembersih lembut sudah cukup untuk perawatan harian." },
    { t: "h3", teks: "Bantuan dari apoteker" },
    {
      t: "p",
      teks: "Apoteker dapat menyarankan krim, gel, atau sabun jerawat yang dijual bebas dan menjelaskan cara memakainya. Mereka juga bisa memberi tahu kapan sebaiknya kamu ke dokter. Perawatan jerawat butuh waktu, sering kali beberapa minggu sampai beberapa bulan, jadi pakailah secara teratur sebelum menilai hasilnya.",
    },
    {
      t: "kutipan",
      teks: "Jerawat yang mengganggu rasa percaya diri juga merupakan alasan yang sah untuk mencari bantuan.",
    },

    { t: "h2", teks: "Kapan perlu", miring: "ke dokter" },
    {
      t: "p",
      teks: "Di Inggris, langkah pertama adalah dokter umum (GP). Di Indonesia, padanannya adalah dokter umum di puskesmas atau klinik, yang bisa merujuk ke dokter spesialis kulit bila perlu. Temui dokter jika:",
    },
    {
      t: "daftar",
      isi: [
        "Perawatan sendiri di rumah tidak berhasil.",
        "Jerawat sangat banyak, atau terasa dalam, sakit, atau mulai meninggalkan bekas.",
        "Ada tanda infeksi: kulit terasa panas, bengkak, dan merah. Kemerahan bisa lebih sulit terlihat pada kulit cokelat atau gelap.",
        "Jerawat memengaruhi kesehatan mentalmu.",
      ],
    },

    { t: "h2", teks: "Pengobatan dari", miring: "dokter" },
    { t: "h3", teks: "Obat oles dengan resep" },
    {
      t: "daftar",
      isi: [
        "Retinoid topikal seperti tretinoin dan adapalene: mengurangi peradangan dan minyak, serta mencegah jerawat baru.",
        "Antibiotik topikal seperti klindamisin dan eritromisin: membunuh bakteri yang memicu peradangan.",
      ],
    },
    { t: "h3", teks: "Obat minum dengan resep" },
    {
      t: "daftar",
      isi: [
        "Antibiotik minum seperti doksisiklin dan limesiklin, untuk mengendalikan bakteri.",
        "Terapi hormon, misalnya pil KB kombinasi, untuk sebagian perempuan.",
        "Isotretinoin, untuk mengurangi peradangan dan minyak serta mencegah jerawat. Obat ini hanya diberikan dokter spesialis dengan pengawasan ketat.",
      ],
    },

    { t: "h2", teks: "Penyebab dan", miring: "pemicunya" },
    {
      t: "p",
      teks: "Jerawat terjadi ketika folikel rambut tersumbat oleh minyak berlebih dan sel kulit mati. Bakteri kemudian berkembang di dalam sumbatan itu, memicu peradangan dan pembentukan nanah.",
    },
    { t: "p", teks: "Beberapa hal dapat memicu atau memperparahnya:" },
    {
      t: "daftar",
      isi: [
        "Perubahan hormon, misalnya saat pubertas, menstruasi, kehamilan, dan menopause.",
        "Kondisi tertentu seperti sindrom ovarium polikistik (PCOS) dan rosacea.",
        "Obat-obatan tertentu.",
        "Produk kulit atau rambut yang berminyak.",
      ],
    },

    { t: "h2", teks: "Ringkasnya", miring: "" },
    {
      t: "daftar",
      isi: [
        "Jerawat ringan bisa dirawat di rumah: cuci lembut dua kali sehari, produk non-comedogenic, asam salisilat atau benzoil peroksida.",
        "Jangan memencet dan jangan menggosok.",
        "Ke dokter bila tidak membaik, jerawat dalam atau berbekas, ada tanda infeksi, atau jerawat mengganggu kesehatan mental.",
        "Dokter punya pilihan obat oles dan obat minum yang lebih kuat.",
      ],
    },
  ],
};
