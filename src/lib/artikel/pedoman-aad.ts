import type { DataArtikel } from "./tipe";

/**
 * Berdasarkan R. V. Reynolds dkk., "Guidelines of care for the management of acne vulgaris",
 * J Am Acad Dermatol 90(5):1006.e1–1006.e30 (2024). Halaman penerbit tidak bisa dibaca otomatis
 * saat artikel ini ditulis; kekuatan rekomendasi disusun dari pengetahuan tentang pedoman tersebut.
 * Periksa ulang dengan sumber.
 */
export const pedomanAad: DataArtikel = {
  slug: "pedoman-penanganan-acne-vulgaris-2024",
  judul: "Pedoman terbaru penanganan acne vulgaris untuk dokter",
  ringkas:
    "Pedoman berbasis bukti dari American Academy of Dermatology (2024): bagaimana disusun, terapi apa yang direkomendasikan kuat atau bersyarat, dan bagaimana prinsip pemakaian antibiotik, terapi hormon, serta isotretinoin.",
  kategori: "Riset",
  sumber: "Journal of the American Academy of Dermatology",
  tahun: "2024",
  href: "https://doi.org/10.1016/j.jaad.2023.12.017",
  gambar: "/img/artikel-dokter-hero.jpg",
  isi: [
    {
      t: "p",
      teks: "Pada 2024, American Academy of Dermatology (AAD) menerbitkan “Guidelines of care for the management of acne vulgaris” di Journal of the American Academy of Dermatology. Pedoman ini adalah acuan bagi dokter dalam menangani jerawat pada remaja dan dewasa, dan juga dikutip oleh jurnal acuan AcneLens ketika menjelaskan perbedaan papula dan pustula.",
    },
    {
      t: "p",
      teks: "Artikel ini menjelaskan cara pedoman itu disusun, isi rekomendasinya, dan apa artinya bagi kamu sebagai pasien. Pedoman ini ditulis untuk tenaga medis, sehingga obat resep di dalamnya hanya boleh dipakai dengan resep dan pengawasan dokter.",
    },

    { t: "h2", teks: "Bagaimana pedoman", miring: "disusun" },
    {
      t: "p",
      teks: "Sekelompok ahli dermatologi meninjau secara sistematis penelitian-penelitian tentang terapi jerawat. Kualitas buktinya dinilai dengan metode GRADE, yang mengelompokkan keyakinan terhadap bukti dari tinggi sampai sangat rendah. Dari situ setiap rekomendasi diberi kekuatan:",
    },
    {
      t: "daftar",
      isi: [
        "Rekomendasi kuat (“kami merekomendasikan”): manfaatnya jelas lebih besar daripada risiko dan bebannya, sehingga cocok untuk sebagian besar pasien.",
        "Rekomendasi bersyarat (“kami menyarankan”): manfaatnya ada, tetapi pilihan terbaik bisa berbeda antarpasien bergantung pada kondisi, preferensi, dan biaya.",
      ],
    },

    { t: "h2", teks: "Terapi", miring: "oles (topikal)" },
    {
      t: "p",
      teks: "Pedoman merekomendasikan kuat tiga golongan obat oles: benzoil peroksida, retinoid topikal (misalnya tretinoin, adapalene, tazarotene, trifarotene), dan antibiotik topikal (misalnya klindamisin). Antibiotik topikal dianjurkan dipakai bersama benzoil peroksida atau retinoid, bukan sendirian, agar bakteri tidak menjadi kebal.",
    },
    {
      t: "p",
      teks: "Terapi oles lain yang disarankan secara bersyarat adalah klaskoteron (krim antiandrogen), asam salisilat, dan asam azelat. Pedoman juga mendukung terapi kombinasi, yaitu memakai beberapa obat dengan cara kerja berbeda sekaligus, termasuk sediaan kombinasi dosis tetap seperti benzoil peroksida dengan klindamisin atau adapalene dengan benzoil peroksida.",
    },
    { t: "gambar", src: "/img/artikel-dokter-isi.jpg", keterangan: "Pilihan terapi ditentukan bersama dokter." },

    { t: "h2", teks: "Terapi", miring: "minum (sistemik)" },
    { t: "h3", teks: "Antibiotik minum" },
    {
      t: "p",
      teks: "Doksisiklin direkomendasikan kuat. Minosiklin dan sarecycline disarankan secara bersyarat. Prinsip penting dalam pedoman ini adalah menahan pemakaian antibiotik minum: lamanya dibatasi, tidak dipakai sebagai satu-satunya obat, dan selalu didampingi terapi oles seperti benzoil peroksida atau retinoid. Tujuannya mencegah resistansi antibiotik.",
    },
    { t: "h3", teks: "Terapi hormon" },
    {
      t: "p",
      teks: "Untuk sebagian perempuan, pil kontrasepsi kombinasi dan spironolakton disarankan secara bersyarat. Keduanya bekerja dengan menekan pengaruh hormon androgen terhadap kelenjar minyak.",
    },
    { t: "h3", teks: "Isotretinoin" },
    {
      t: "p",
      teks: "Isotretinoin direkomendasikan kuat untuk jerawat yang berat, jerawat yang menimbulkan beban psikologis atau bekas luka, dan jerawat yang tidak membaik dengan terapi oles maupun minum yang standar. Obat ini sangat efektif tetapi berisiko menyebabkan cacat janin, sehingga hanya boleh dipakai dengan pengawasan ketat dokter, termasuk pencegahan kehamilan selama pengobatan.",
    },
    { t: "h3", teks: "Suntikan kortikosteroid" },
    {
      t: "p",
      teks: "Untuk nodul atau kista yang besar dan nyeri, suntikan kortikosteroid langsung ke lesi disarankan secara bersyarat untuk meredakannya dengan cepat.",
    },

    { t: "h2", teks: "Ringkasan", miring: "rekomendasi" },
    {
      t: "tabel",
      kolom: ["Terapi", "Kekuatan rekomendasi", "Catatan"],
      baris: [
        ["Benzoil peroksida", "Kuat", "Dasar terapi oles; juga mencegah resistansi antibiotik"],
        ["Retinoid topikal", "Kuat", "Mencegah sumbatan pori dan jerawat baru"],
        ["Antibiotik topikal", "Kuat", "Dipakai bersama benzoil peroksida atau retinoid"],
        ["Klaskoteron, asam salisilat, asam azelat", "Bersyarat", "Pilihan tambahan terapi oles"],
        ["Doksisiklin", "Kuat", "Antibiotik minum; lama pemakaian dibatasi"],
        ["Minosiklin, sarecycline", "Bersyarat", "Antibiotik minum alternatif"],
        ["Pil kontrasepsi kombinasi, spironolakton", "Bersyarat", "Terapi hormon untuk sebagian perempuan"],
        ["Isotretinoin", "Kuat", "Jerawat berat, berbekas, berbeban psikologis, atau gagal terapi standar"],
        ["Suntikan kortikosteroid ke lesi", "Bersyarat", "Nodul besar yang nyeri"],
      ],
      keterangan: "Disederhanakan dari pedoman AAD 2024. Pedoman asli juga memuat tingkat keyakinan bukti untuk setiap rekomendasi.",
    },
    {
      t: "kutipan",
      teks: "Pedoman ini ditujukan untuk tenaga medis. Obat resep di dalamnya harus dipakai dengan pengawasan dokter.",
    },

    { t: "h2", teks: "Apa artinya", miring: "untuk kamu" },
    {
      t: "daftar",
      isi: [
        "Benzoil peroksida dan retinoid adalah tulang punggung terapi jerawat, dan sebagian tersedia tanpa resep.",
        "Kombinasi beberapa obat dengan cara kerja berbeda biasanya lebih efektif daripada satu obat saja.",
        "Jika diberi antibiotik minum, tanyakan berapa lama harus dipakai dan obat oles apa yang mendampinginya.",
        "Jerawat berat atau berbekas punya pilihan terapi yang efektif. Jangan menunda ke dokter kulit.",
        "Jangan memulai obat resep tanpa konsultasi, terutama isotretinoin dan terapi hormon.",
      ],
    },
  ],
};
