import type { DataArtikel } from "./tipe";

/**
 * Pemaparan lengkap jurnal acuan:
 * A. Luthfi & M. Ali, "Analisis Kinerja Ekstraksi Fitur SURF dan HOG pada Deteksi Acne Vulgaris",
 * JARPeT Vol. 06 No. 01 (2026) 069–075. Angka disalin apa adanya dari jurnal (Tabel 1–4).
 */
export const jurnalAcuan: DataArtikel = {
  slug: "jurnal-acuan-surf-hog-svm",
  judul: "Jurnal acuan AcneLens: menggabungkan fitur SURF dan HOG untuk mendeteksi jerawat",
  ringkas:
    "Pemaparan lengkap penelitian yang menjadi dasar AcneLens: latar belakang, dataset, tahapan SURF, HOG, dan SVM, seluruh tabel hasil, analisis kesalahan, serta kesimpulannya.",
  kategori: "Riset",
  sumber: "Jurnal Andalas: Rekayasa dan Penerapan Teknologi",
  tahun: "2026",
  href: "https://doi.org/10.25077/jarpet.v6i1.147",
  gambar: "/img/artikel-riset-hero.jpg",
  isi: [
    {
      t: "p",
      teks: "AcneLens tidak dirancang dari nol. Alur kerjanya mengikuti penelitian Amirul Luthfi dan Mutiara Ali dari Departemen Teknik Elektro, Universitas Andalas, berjudul “Analisis Kinerja Ekstraksi Fitur Speeded Up Robust Features (SURF) dan Histogram of Oriented Gradients (HOG) pada Deteksi Acne Vulgaris”. Penelitian ini terbit di Jurnal Andalas: Rekayasa dan Penerapan Teknologi (JARPeT) volume 6 nomor 1 tahun 2026, halaman 69–75.",
    },
    {
      t: "p",
      teks: "Artikel ini memaparkan isi penelitian tersebut secara utuh: masalah yang ingin dipecahkan, celah dari penelitian sebelumnya, data yang dipakai, setiap tahap pemrosesan citra, seluruh hasil pengujian, sampai keterbatasan dan saran penelitiannya. Tujuannya agar kamu bisa memahami dari mana angka dan cara kerja AcneLens berasal.",
    },

    { t: "h2", teks: "Latar belakang", miring: "penelitian" },
    { t: "h3", teks: "Acne vulgaris dan dampaknya" },
    {
      t: "p",
      teks: "Acne vulgaris adalah penyakit inflamasi kronis pada unit pilosebasea, yaitu folikel rambut beserta kelenjar minyaknya. Kondisi ini paling sering ditemukan pada remaja dan dewasa muda, dan bisa muncul sebagai komedo, papula, pustula, nodul, maupun kista. Lokasinya terutama di wajah, dada, punggung, dan bagian tubuh lain yang kelenjar minyaknya padat.",
    },
    {
      t: "p",
      teks: "Dampaknya tidak hanya fisik. Jerawat juga dapat menimbulkan beban psikologis dan kosmetik, terutama bila peradangannya berlangsung lama lalu meninggalkan hiperpigmentasi pascainflamasi (noda gelap) atau jaringan parut permanen.",
    },
    { t: "h3", teks: "Mengapa papula dan pustula perlu dibedakan" },
    {
      t: "p",
      teks: "Papula dan pustula adalah dua lesi inflamasi yang penting dalam menilai keparahan jerawat. Papula berupa benjolan inflamasi padat berukuran kecil tanpa nanah. Pustula ditandai oleh kumpulan nanah (material purulen) di dalam folikel yang meradang. Keduanya mirip secara visual, padahal pendekatan terapinya bisa berbeda: papula umumnya lebih responsif terhadap terapi antiinflamasi topikal seperti retinoid, sedangkan pustula sering berkaitan dengan peradangan yang lebih lanjut.",
    },
    {
      t: "p",
      teks: "Kesalahan mengenali jenis lesi dapat menunda penanganan yang tepat, memperpanjang peradangan, dan menaikkan risiko jaringan parut. Karena itu, sistem otomatis yang bisa membedakan papula, pustula, dan kulit normal secara konsisten berpotensi menjadi alat bantu skrining dan analisis citra dermatologis.",
    },
    { t: "gambar", src: "/img/kelas-papula-1.jpg", keterangan: "Contoh papula: benjolan merah kecil yang meradang." },

    { t: "h2", teks: "Penelitian sebelumnya dan", miring: "celahnya" },
    {
      t: "p",
      teks: "Penulis meninjau beberapa penelitian yang berkaitan dengan pengenalan wajah dan penyakit kulit berbasis citra:",
    },
    {
      t: "daftar",
      isi: [
        "Nuryanto memakai SURF untuk pengenalan wajah, dengan memanfaatkan keypoint lokal yang relatif stabil terhadap perubahan citra.",
        "Setianingrum dkk. menerapkan Gray Level Co-occurrence Matrix (GLCM) dan SVM untuk mengidentifikasi tipe jerawat.",
        "Tanjung membahas modifikasi SURF dengan HOG untuk klasifikasi citra blur, yang menunjukkan potensi penggabungan fitur lokal dan fitur gradien.",
        "Prayogo dan Sugiyono memakai Convolutional Neural Network (CNN) untuk mendeteksi penyakit kulit secara otomatis.",
        "Yoren dkk. menerapkan HOG dan Haar-Cascade pada sistem pengenalan objek.",
      ],
    },
    { t: "p", teks: "Dari tinjauan itu, penulis menemukan beberapa celah yang belum terjawab:" },
    {
      t: "daftar",
      isi: [
        "Penelitian GLCM + SVM menekankan tekstur statistik, tetapi belum mengevaluasi gabungan keypoint lokal dan orientasi gradien untuk membedakan papula, pustula, dan kulit normal.",
        "CNN memang kuat untuk klasifikasi citra, tetapi butuh data besar, komputasi tinggi, dan fiturnya sulit ditafsirkan dibanding metode ekstraksi fitur konvensional.",
        "SURF atau HOG yang dipakai sendiri-sendiri hanya menangkap satu sisi citra jerawat. SURF unggul dalam menemukan lokasi dan struktur lokal lesi, sedangkan HOG unggul dalam menangkap pola tekstur tepi.",
        "Pengaruh parameter pemrosesan belum diuji secara sistematis: ukuran cell HOG mengubah keseimbangan detail lokal dan gambaran global, interpolasi saat resize mengubah ketajaman tepi dan arah gradien, dan kernel SVM menentukan bentuk batas keputusan.",
      ],
    },
    { t: "h3", teks: "Kontribusi dan kebaruan" },
    {
      t: "p",
      teks: "Penelitian ini menganalisis gabungan SURF dan HOG untuk deteksi acne vulgaris tiga kelas, yaitu papula, pustula, dan non-acne (kulit normal). Variasi interpolasi citra, ukuran cell HOG, dan kernel SVM diuji secara sistematis. Selain akurasi klasifikasi, penelitian ini juga menilai kestabilan fitur melalui nilai similarity antara citra asli dan citra yang ditransformasi. Kebaruannya terletak pada evaluasi gabungan fitur SURF-HOG untuk acne vulgaris beserta analisis pengaruh kombinasi parameter preprocessing, ekstraksi fitur, dan kernel SVM.",
    },

    { t: "h2", teks: "Cara kerja", miring: "sistemnya" },
    { t: "h3", teks: "Proses pelatihan" },
    {
      t: "p",
      teks: "Setiap citra wajah dari dataset lebih dulu melewati preprocessing agar kualitas dan formatnya seragam. Berikutnya SURF mencari keypoint dengan menghitung determinan matriks Hessian, det(H). Hanya keypoint dengan det(H) ≥ 1000 yang dipakai sebagai kandidat; yang di bawah ambang itu dibuang. Keypoint terkuat dipakai untuk menentukan skala dan membentuk region of interest (ROI). Dari ROI itu dibentuk bounding box yang menjadi area ekstraksi HOG.",
    },
    {
      t: "p",
      teks: "Fitur SURF dan HOG kemudian digabung, dinormalisasi, dan disimpan sebagai data latih untuk model SVM. Model yang terbentuk divalidasi dengan cross-validation untuk mengukur kestabilan dan kemampuan generalisasinya.",
    },
    { t: "h3", teks: "Proses pengujian" },
    {
      t: "p",
      teks: "Citra uji melewati preprocessing dan ekstraksi fitur yang sama persis, lalu fiturnya dimasukkan ke model SVM. Sistem menentukan apakah wajah berjerawat atau tidak berdasarkan hasil prediksi dan nilai det(H). Jika citra tidak memenuhi kriteria, hasilnya “wajah tidak berjerawat”. Jika terdeteksi berjerawat, sistem melanjutkan klasifikasi untuk menentukan jenisnya, papula atau pustula. Terakhir, sistem menghitung confusion matrix untuk mengevaluasi akurasi. Keluaran akhirnya berupa status deteksi wajah, jenis jerawat, dan parameter evaluasi.",
    },

    { t: "h2", teks: "Dataset dan", miring: "pembagian data" },
    {
      t: "p",
      teks: "Penelitian ini bersifat kuantitatif berbasis simulasi pemrosesan citra. Datanya 1.500 citra wajah yang seimbang, 500 citra untuk tiap kelas. Citra papula dan pustula diambil dari Kaggle Acne Dataset, sedangkan citra kulit normal dari Kaggle Skin Disease Detection Dataset. Semua citra dinormalisasi ke ukuran 256 × 300 piksel, lalu dibagi 80% untuk latih dan 20% untuk uji, yaitu 1.200 citra latih dan 300 citra uji.",
    },
    {
      t: "tabel",
      judul: "Tabel 1. Dataset citra wajah",
      kolom: ["Kelas", "Label", "Jumlah citra", "Sumber"],
      baris: [
        ["Non-acne / kulit normal", "0", "500", "Kaggle Skin Disease Detection Dataset"],
        ["Papula", "1", "500", "Kaggle Acne Dataset"],
        ["Pustula", "2", "500", "Kaggle Acne Dataset"],
      ],
    },

    { t: "h2", teks: "Tahap demi tahap", miring: "pemrosesan citra" },
    { t: "h3", teks: "1. Preprocessing: grayscale dan interpolasi" },
    {
      t: "p",
      teks: "Citra RGB diubah ke grayscale supaya komputasi lebih ringan dan fokus pada intensitas piksel. Setelah itu citra di-resize dengan tiga metode interpolasi yang dibandingkan:",
    },
    {
      t: "daftar",
      isi: [
        "Bicubic: memakai 16 piksel tetangga, menghasilkan citra yang halus.",
        "Bilinear: memakai 4 piksel tetangga, komputasinya paling sederhana.",
        "Lanczos3: memakai kernel berbasis fungsi sinc, mampu mempertahankan ketajaman tepi dan mengurangi aliasing.",
      ],
    },
    { t: "h3", teks: "2. Ekstraksi fitur SURF" },
    {
      t: "p",
      teks: "SURF dimulai dengan membentuk citra integral agar filter kotak bisa dihitung dengan cepat. Determinan matriks Hessian kemudian dipakai untuk mendeteksi kandidat keypoint, yaitu titik yang menonjol pada permukaan kulit. Keypoint dengan respons kuat menjadi pusat ROI.",
    },
    {
      t: "p",
      teks: "Di setiap ROI, respons Haar wavelet dihitung pada arah horizontal dan vertikal. Area di sekitar keypoint dibagi menjadi 4 × 4 subregion, dan setiap subregion menghasilkan empat nilai: jumlah dx, jumlah dy, jumlah |dx|, dan jumlah |dy|. Hasilnya 16 × 4 = 64 fitur SURF untuk setiap ROI.",
    },
    { t: "h3", teks: "3. Ekstraksi fitur HOG" },
    {
      t: "p",
      teks: "ROI dari tahap SURF dipakai sebagai bounding box dan dinormalisasi ke 64 × 64 piksel. Gradien arah x dan y dihitung untuk memperoleh besar (magnitude) dan arah (orientasi) gradien setiap piksel. Orientasi itu dikelompokkan ke dalam histogram 9 bin. Ukuran cell divariasikan 4 × 4, 8 × 8, 16 × 16, dan 32 × 32 piksel. Normalisasi dilakukan per blok 2 × 2 cell dengan jendela yang saling tumpang-tindih, supaya fitur lebih tahan terhadap perubahan kontras dan pencahayaan.",
    },
    { t: "h3", teks: "4. Penggabungan fitur dan klasifikasi SVM" },
    {
      t: "p",
      teks: "Fitur SURF dan HOG digabung menjadi satu vektor, dinormalisasi, lalu menjadi masukan Support Vector Machine (SVM). SVM dipilih karena mencari hyperplane dengan margin terbesar untuk memisahkan kelas di ruang fitur. Tiga kernel diuji: linear untuk fitur yang relatif mudah dipisahkan, serta polynomial dan radial basis function (RBF) untuk batas keputusan yang tidak lurus.",
    },
    {
      t: "tabel",
      judul: "Tabel 2. Parameter pengujian",
      kolom: ["Parameter yang dianalisis", "Variasi"],
      baris: [
        ["Interpolasi citra", "Bicubic, Bilinear, Lanczos3"],
        ["Ukuran cell HOG", "4×4, 8×8, 16×16, 32×32"],
        ["Kernel SVM", "Linear, Polynomial, RBF"],
      ],
    },
    { t: "h3", teks: "5. Cara mengevaluasi" },
    {
      t: "p",
      teks: "Evaluasi dilakukan dua kali. Pertama, kestabilan ekstraksi fitur diukur dengan rata-rata similarity antara fitur citra asli dan fitur citra yang kontrasnya diubah dengan CLAHE (Contrast Limited Adaptive Histogram Equalization). Nilai yang mendekati 1 berarti fitur tetap stabil walaupun tampilan citra berubah. Kedua, performa klasifikasi diukur dengan confusion matrix, yang menghasilkan nilai akurasi untuk melihat seberapa baik model membedakan setiap kelas.",
    },

    { t: "h2", teks: "Hasil:", miring: "kestabilan fitur" },
    {
      t: "tabel",
      judul: "Tabel 3. Rata-rata similarity fitur citra asli vs citra hasil CLAHE",
      kolom: ["Metode fitur", "Similarity", "Interpretasi"],
      baris: [
        ["SURF", "0,8858", "Stabil dalam merepresentasikan keypoint lokal"],
        ["HOG", "0,9057", "Lebih stabil dalam merepresentasikan tekstur gradien"],
      ],
    },
    {
      t: "p",
      teks: "Kedua metode terbukti cukup stabil sehingga layak dipakai sebagai data pembelajaran mesin. HOG sedikit lebih stabil, artinya representasi tekstur berbasis gradien lebih tahan terhadap perubahan kontras. Meski begitu, SURF tetap penting karena memberi informasi lokasi dan struktur lokal lesi. Gabungan keduanya menghasilkan gambaran yang lebih lengkap daripada salah satunya saja.",
    },

    { t: "h2", teks: "Hasil:", miring: "akurasi deteksi" },
    {
      t: "tabel",
      judul: "Tabel 4. Akurasi deteksi acne vulgaris (uji / latih, %)",
      kolom: ["Kernel", "Interpolasi", "Cell 4×4", "Cell 8×8", "Cell 16×16", "Cell 32×32"],
      baris: [
        ["Linear", "Bicubic", "92,33 / 94,75", "93 / 94,75", "93 / 94,74", "90 / 92,08"],
        ["Linear", "Bilinear", "92 / 94,75", "92,67 / 94,75", "92,33 / 94,74", "90 / 93,08"],
        ["Linear", "Lanczos3", "91,67 / 94,75", "93,33 / 94,75", "92,33 / 94,74", "90,67 / 91,83"],
        ["Polynomial", "Bicubic", "70 / 70,2", "54 / 52,08", "23 / 23,42", "92 / 94,75"],
        ["Polynomial", "Bilinear", "73,67 / 73,08", "57,67 / 58,75", "45,67 / 46,25", "92,67 / 94,75"],
        ["Polynomial", "Lanczos3", "74 / 75,33", "67 / 67,25", "30,67 / 34,58", "92,67 / 94,75"],
        ["RBF", "Bicubic", "90,33 / 94,75", "90,33 / 94,75", "90,33 / 94,75", "91,33 / 94,75"],
        ["RBF", "Bilinear", "90,33 / 94,75", "90,33 / 94,75", "90,33 / 94,75", "91,33 / 94,75"],
      ],
      keterangan:
        "Angka disalin apa adanya dari Tabel 4 jurnal. Tabel di jurnal tidak memuat baris RBF + Lanczos3. Konfigurasi terbaik: Linear + Lanczos3 + cell 8×8 (93,33% uji, 94,75% latih).",
    },
    { t: "h3", teks: "Pengaruh interpolasi" },
    {
      t: "p",
      teks: "Dengan bicubic, kernel linear mencapai akurasi uji tertinggi 93% pada cell 8 × 8 dan 16 × 16. Kernel polynomial lemah pada cell kecil sampai menengah, tetapi membaik tajam pada cell 32 × 32. Kernel RBF stabil di semua ukuran cell, sekitar 90,33–91,33%.",
    },
    {
      t: "p",
      teks: "Interpolasi bilinear menunjukkan pola serupa: kernel linear stabil pada cell 4 × 4 sampai 16 × 16, polynomial baru bagus pada cell 32 × 32, dan RBF stabil tetapi tidak melampaui kernel linear terbaik. Dengan Lanczos3, hasil terbaik didapat pada cell 8 × 8 dan kernel linear. Lanczos3 menjaga ketajaman kontur, sehingga lokasi keypoint SURF dan arah gradien HOG menjadi lebih informatif.",
    },
    { t: "h3", teks: "Pengaruh ukuran cell HOG" },
    {
      t: "p",
      teks: "Cell kecil seperti 4 × 4 menghasilkan informasi yang sangat rinci, tetapi juga lebih peka terhadap noise, variasi cahaya, dan tekstur kulit yang tidak relevan. Cell besar seperti 32 × 32 menghasilkan gambaran yang lebih global, sehingga detail kecil papula dan pustula bisa hilang. Cell 8 × 8 menjadi yang terbaik karena menjaga tekstur lokal tanpa membuat dimensi fitur terlalu besar.",
    },
    { t: "h3", teks: "Pengaruh kernel SVM" },
    {
      t: "p",
      teks: "Kernel linear unggul pada kombinasi Lanczos3 dan cell 8 × 8. Ini menandakan fitur gabungan SURF-HOG pada konfigurasi itu sudah cukup terpisah secara linear. Kernel polynomial dan RBF yang non-linear justru lebih optimal pada cell 32 × 32. Pada cell kecil, fitur yang terlalu rinci membuat model non-linear mudah overfitting karena batas keputusannya menjadi terlalu rumit. Pada cell besar, fiturnya lebih sederhana sehingga kernel non-linear bekerja lebih stabil.",
    },

    { t: "h2", teks: "Model terbaik dan", miring: "kesalahannya" },
    {
      t: "p",
      teks: "Model terbaik memakai interpolasi Lanczos3, cell 8 × 8, dan kernel SVM linear, dengan akurasi latih 94,75% dan akurasi uji 93,33%. Dari 300 citra uji, 20 salah diklasifikasikan, dan semuanya berasal dari kelas papula:",
    },
    {
      t: "tabel",
      kolom: ["Kelas sebenarnya", "Diprediksi sebagai", "Jumlah citra"],
      baris: [
        ["Papula", "Non-acne (kulit normal)", "19"],
        ["Papula", "Pustula", "1"],
        ["Total salah klasifikasi", "", "20 dari 300"],
      ],
    },
    {
      t: "kutipan",
      teks: "Papula adalah kelas yang paling sulit dibedakan, karena warna dan tonjolannya bisa menyerupai kulit normal atau pustula yang ringan.",
    },
    {
      t: "p",
      teks: "Pada data latih pun, kesalahan utama terjadi pada papula yang diprediksi sebagai kulit normal. Pola ini masuk akal: papula yang kecil dan tidak terlalu merah memang sulit dibedakan dari kulit biasa, terutama setelah citra diubah ke grayscale.",
    },

    { t: "h2", teks: "Dibandingkan dengan", miring: "pendekatan lain" },
    {
      t: "p",
      teks: "Penulis menyimpulkan bahwa gabungan fitur lokal dan tekstur menutup kekurangan pendekatan tunggal. GLCM + SVM bertumpu pada hubungan intensitas statistik dan tidak menangkap keypoint objek. SURF mampu menemukan titik penting, tetapi kurang menggambarkan distribusi tekstur secara menyeluruh. HOG kuat untuk tekstur dan kontur, tetapi tidak menentukan sendiri lokasi yang paling informatif. Gabungan SURF-HOG menjadi jalan tengah yang seimbang untuk citra jerawat yang bentuk, tekstur, dan pencahayaannya beragam.",
    },
    {
      t: "p",
      teks: "Dibanding CNN, pendekatan SURF-HOG-SVM lebih ringan dan lebih mudah dianalisis karena fiturnya eksplisit. Penelitian ini juga menunjukkan bahwa performa tidak hanya ditentukan oleh algoritma klasifikasi, tetapi oleh kombinasi preprocessing, ukuran cell, dan kernel SVM. Temuan ini penting untuk membangun sistem deteksi jerawat yang efisien ketika datanya terbatas.",
    },

    { t: "h2", teks: "Kesimpulan dan", miring: "saran penelitian" },
    {
      t: "daftar",
      isi: [
        "SURF memberi keypoint lokal, HOG memberi tekstur dan bentuk dari distribusi orientasi gradien. Gabungannya memuat informasi lokasi sekaligus tekstur.",
        "Konfigurasi terbaik adalah interpolasi Lanczos3, cell 8 × 8, dan kernel linear, dengan akurasi latih 94,75% dan uji 93,33%.",
        "Similarity SURF 0,8858 dan HOG 0,9057 menunjukkan kedua fitur cukup stabil terhadap perubahan citra.",
        "Kesalahan paling banyak terjadi pada papula karena mirip kulit normal dan pustula ringan.",
        "Saran ke depan: menambah jumlah dataset, mengendalikan variasi pencahayaan, dan mencoba kombinasi fitur lain atau metode deep learning ringan agar generalisasi sistem meningkat.",
      ],
    },

    { t: "h2", teks: "Hubungannya dengan", miring: "AcneLens" },
    {
      t: "p",
      teks: "AcneLens memakai kerangka yang sama: resize dengan interpolasi, keypoint SURF dengan ambang det(H) ≥ 1000, ROI dari keypoint terkuat, HOG pada ROI 64 × 64, lalu SVM. Model di aplikasi dilatih ulang oleh tim dengan data dan kelas yang bisa berbeda dari penelitian, sehingga akurasinya juga bisa berbeda dari angka di jurnal.",
    },
    {
      t: "daftar",
      isi: [
        "Angka akurasi berlaku untuk data penelitian. Foto pengguna lebih beragam dalam jarak, sudut, dan cahaya, sehingga hasil di aplikasi bisa lebih rendah.",
        "Sistem hanya mengenali kelas yang ada di data latihnya. Jenis jerawat lain, seperti nodul atau kista, tidak akan dikenali dengan benar.",
        "Hasil AcneLens adalah perkiraan berbasis gambar untuk skrining awal, bukan diagnosis medis.",
      ],
    },
  ],
};
