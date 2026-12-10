import type { DataArtikel } from "./tipe";

/**
 * Berdasarkan artikel in-depth Mayo Clinic tentang produk jerawat tanpa resep.
 * Halaman sumber menolak akses otomatis saat artikel ini ditulis, jadi isinya
 * disusun dari pengetahuan umum yang konsisten dengan AAD dan NHS. Periksa ulang dengan sumber.
 */
export const bahanAktif: DataArtikel = {
  slug: "bahan-aktif-produk-tanpa-resep",
  judul: "Produk jerawat tanpa resep: bahan mana yang efektif?",
  ringkas:
    "Benzoil peroksida, asam salisilat, adapalene, asam alfa hidroksi, dan sulfur adalah bahan yang umum dijual bebas. Artikel ini membahas cara kerja, kecocokan, efek samping, dan cara memakai masing-masing.",
  kategori: "Mengatasi jerawat",
  sumber: "Mayo Clinic",
  href: "https://www.mayoclinic.org/diseases-conditions/acne/in-depth/acne-treatments/art-20045814",
  gambar: "/img/artikel-bahan-hero.jpg",
  isi: [
    {
      t: "p",
      teks: "Rak produk jerawat penuh dengan pilihan: sabun cuci muka, toner, gel, krim, sampai plester jerawat. Meski kemasannya beragam, bahan aktif yang benar-benar umum dipakai sebenarnya tidak banyak. Mengenal cara kerja setiap bahan membantu kamu memilih produk yang sesuai dengan jenis jerawat dan kondisi kulitmu.",
    },
    {
      t: "p",
      teks: "Produk tanpa resep paling cocok untuk jerawat ringan, misalnya komedo dan beberapa papula atau pustula. Jerawat yang lebih berat biasanya membutuhkan obat resep dari dokter.",
    },

    { t: "h2", teks: "Bahan aktif", miring: "yang paling umum" },
    { t: "h3", teks: "Benzoil peroksida" },
    {
      t: "p",
      teks: "Benzoil peroksida membunuh bakteri penyebab jerawat dan membantu meluruhkan sel kulit mati, sehingga cocok terutama untuk jerawat yang meradang seperti papula dan pustula. Produk tanpa resep umumnya tersedia dalam kadar 2,5% sampai 10%. Kadar rendah (2,5%) sering sama efektifnya dengan kadar tinggi, tetapi lebih jarang menimbulkan iritasi.",
    },
    {
      t: "p",
      teks: "Efek sampingnya bisa berupa kulit kering, kemerahan, rasa terbakar ringan, dan mengelupas. Benzoil peroksida juga bisa memudarkan warna rambut dan kain, termasuk handuk dan sarung bantal.",
    },
    { t: "gambar", src: "/img/artikel-bahan-isi.jpg", keterangan: "Gunakan sedikit dulu, lalu tambah perlahan." },
    { t: "h3", teks: "Asam salisilat" },
    {
      t: "p",
      teks: "Asam salisilat membantu meluruhkan sel kulit mati dan membuka pori yang tersumbat, sehingga paling cocok untuk komedo putih dan komedo hitam. Biasanya tersedia sebagai sabun cuci muka atau produk yang dibiarkan di kulit, dalam kadar sekitar 0,5–2%. Efek sampingnya bisa berupa rasa perih ringan dan iritasi kulit.",
    },
    { t: "h3", teks: "Adapalene (retinoid)" },
    {
      t: "p",
      teks: "Adapalene termasuk golongan retinoid, turunan vitamin A. Ia bekerja di dalam pori untuk mencegah sumbatan baru dan mengurangi peradangan, sehingga membantu mencegah jerawat sebelum muncul. Adapalene gel 0,1% tersedia tanpa resep di beberapa negara.",
    },
    {
      t: "p",
      teks: "Di awal pemakaian, kulit sering terasa kering, kemerahan, atau mengelupas, dan jerawat bisa tampak sedikit memburuk dalam beberapa minggu pertama sebelum membaik. Retinoid membuat kulit lebih peka terhadap matahari, jadi pakailah malam hari dan gunakan tabir surya setiap pagi. Retinoid tidak dianjurkan saat hamil.",
    },
    { t: "h3", teks: "Asam alfa hidroksi (AHA)" },
    {
      t: "p",
      teks: "AHA seperti asam glikolat dan asam laktat adalah asam yang berasal dari buah atau susu. Keduanya membantu mengangkat sel kulit mati dan meredakan peradangan ringan, sekaligus membuat permukaan kulit tampak lebih halus. Efeknya pada jerawat lebih ringan dibanding bahan-bahan di atas.",
    },
    { t: "h3", teks: "Sulfur" },
    {
      t: "p",
      teks: "Sulfur membantu mengurangi minyak dan sel kulit mati. Bahan ini sering dipadukan dengan bahan lain seperti resorsinol. Kekurangannya, sulfur bisa membuat kulit kering dan baunya kurang sedap.",
    },

    { t: "h2", teks: "Perbandingan", miring: "bahan aktif" },
    {
      t: "tabel",
      kolom: ["Bahan", "Cara kerja", "Paling cocok untuk", "Efek samping umum"],
      baris: [
        ["Benzoil peroksida", "Membunuh bakteri, meluruhkan sel kulit mati", "Papula dan pustula", "Kering, kemerahan, mengelupas; memudarkan kain"],
        ["Asam salisilat", "Membuka pori yang tersumbat", "Komedo putih dan hitam", "Perih ringan, iritasi"],
        ["Adapalene (retinoid)", "Mencegah sumbatan baru, mengurangi radang", "Komedo dan jerawat ringan", "Kering, kemerahan; peka matahari"],
        ["AHA", "Mengangkat sel kulit mati", "Jerawat ringan, tekstur kulit", "Perih, peka matahari"],
        ["Sulfur", "Mengurangi minyak dan sel kulit mati", "Jerawat ringan", "Kering, bau"],
      ],
    },

    { t: "h2", teks: "Cara", miring: "memakainya" },
    {
      t: "daftar",
      isi: [
        "Mulai dari satu bahan dan kadar terendah. Jika kulit iritasi, pakai selang sehari dulu.",
        "Oleskan tipis-tipis dan merata ke seluruh area yang rawan berjerawat, bukan hanya pada jerawat yang terlihat.",
        "Jangan langsung mencampur beberapa bahan aktif sekaligus. Jika ingin menggabungkan, tambahkan satu per satu dan amati reaksi kulit.",
        "Pakai pelembap non-comedogenic untuk mengurangi kering dan iritasi.",
        "Gunakan tabir surya setiap pagi, terutama jika memakai retinoid atau AHA.",
        "Beri waktu. Produk jerawat umumnya butuh 4–8 minggu, kadang lebih lama, untuk menunjukkan hasil.",
      ],
    },
    {
      t: "kutipan",
      teks: "Mulailah dari konsentrasi rendah agar kulit sempat beradaptasi.",
    },

    { t: "h2", teks: "Kapan perlu", miring: "obat resep" },
    {
      t: "p",
      teks: "Jika setelah beberapa bulan pemakaian rutin jerawat tidak membaik, atau jerawatmu besar, dalam, nyeri, dan mulai berbekas, sudah saatnya ke dokter. Dokter bisa meresepkan retinoid yang lebih kuat, antibiotik oles atau minum, terapi hormon, atau isotretinoin untuk jerawat berat.",
    },
    {
      t: "p",
      teks: "Hentikan produk dan segera cari pertolongan medis bila muncul reaksi alergi berat setelah memakai produk jerawat, seperti sesak napas, bengkak di wajah, bibir, atau mata, atau rasa ingin pingsan.",
    },

    { t: "h2", teks: "Ringkasnya", miring: "" },
    {
      t: "daftar",
      isi: [
        "Jerawat meradang: benzoil peroksida. Komedo: asam salisilat atau adapalene.",
        "Mulai dari satu bahan dan kadar rendah, oles merata, lalu beri waktu 4–8 minggu.",
        "Pelembap dan tabir surya membantu mengurangi iritasi.",
        "Tidak membaik setelah beberapa bulan, atau jerawat berat: konsultasikan ke dokter.",
      ],
    },
  ],
};
