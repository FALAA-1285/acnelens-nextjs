/**
 * Tahap yang dijalankan backend (backend/acnelens.py) untuk satu pengecekan,
 * ditampilkan di langkah analisis halaman Cek.
 */
export const TAHAP_CEK = [
  { judul: "Memotong area pilihanmu", teknis: "Crop persegi dari foto asli" },
  { judul: "Menyeragamkan ukuran", teknis: "Resize 96 × 96, bicubic" },
  { judul: "Membaca bentuk di tengah kotak", teknis: "Deskriptor SURF (64 fitur)" },
  { judul: "Membaca tekstur kulit", teknis: "HOG, cell 48 × 48 (36 fitur)" },
  { judul: "Membaca warna", teknis: "Histogram HSV dan selisih warna Lab (118 fitur)" },
  { judul: "Menentukan jenisnya", teknis: "Klasifikasi SVM, kernel polynomial" },
] as const;
