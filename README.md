# AcneLens Web

Frontend Next.js untuk proyek akhir PCVK Kelompok 7 (TI-3D, Politeknik Negeri Malang):
klasifikasi blackhead, papula, pustula, dan kulit normal dari potongan foto dengan SURF, HOG,
fitur warna, dan SVM. Backend Python ada di folder `backend/`.

## Menjalankan

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
cp .env.example .env.local   # opsional, lihat bagian Backend
npm run dev
```

Buka http://localhost:3000.

| Perintah        | Fungsi                                  |
| --------------- | --------------------------------------- |
| `npm run dev`   | Server pengembangan                     |
| `npm run build` | Build produksi                          |
| `npm start`     | Menjalankan hasil build                 |
| `npm run lint`  | ESLint                                  |
| `npm test`      | Tes unit (Vitest)                       |

## Halaman

| Rute             | Isi                                                        |
| ---------------- | ---------------------------------------------------------- |
| `/`              | Beranda                                                    |
| `/cek`           | Unggah foto, atur kotak crop, analisis, dan hasil          |
| `/jurnal`        | Daftar bacaan                                              |
| `/jurnal/[slug]` | Ringkasan artikel                                          |
| `/tentang`       | Latar belakang, metode, dataset, hasil penelitian, dan tim |
| `/api/predict`   | Proxy ke backend Python (`foto`, `x`, `y`, `sisi`)         |

## Struktur

```
src/
├── app/                    rute halaman, API, style global (tema warna & font)
│   ├── api/predict/        proxy + validasi foto + batas laju
│   ├── not-found.tsx       halaman 404
│   └── error.tsx           halaman galat
├── components/
│   ├── beranda/            section-section beranda
│   ├── cek/                alur cek kulit: unggah → crop → analisis → hasil
│   ├── jurnal/             foto, isi artikel, tombol bagikan
│   ├── tentang/            komponen kecil halaman tentang
│   ├── motion/             reveal, parallax, smooth scroll, preloader, transisi halaman
│   ├── bagian.tsx          potongan section yang dipakai ulang (eyebrow, gambar parallax, …)
│   ├── ui.tsx              tombol pill, tag, ikon bulat
│   ├── icons.tsx           ikon SVG
│   ├── site-header.tsx
│   └── footer-situs.tsx
└── lib/
    ├── backend.ts          konfigurasi backend (khusus server)
    ├── batas-laju.ts       rate limit sederhana untuk /api/predict
    ├── validasi-foto.ts    aturan format & ukuran foto (dipakai browser dan server)
    ├── predict.ts          kirim foto, baca & validasi respons, mode demo
    ├── tahap-cek.ts        tahap model v7 yang tampil saat analisis
    ├── penelitian.ts       angka & tahap dari jurnal acuan (satu sumber data)
    ├── kelas.ts            nama, warna, dan deskripsi tiap kelas
    ├── jurnal.ts           isi halaman jurnal
    ├── tentang.ts          isi halaman tentang (keterbatasan, tim)
    └── gambar.ts           semua path gambar/video
```

## Backend

| Berkas                     | Isi                                                                   |
| -------------------------- | --------------------------------------------------------------------- |
| `backend/acnelens.py`      | Ekstraksi fitur dan prediksi, disalin persis dari notebook v7         |
| `backend/app.py`           | API FastAPI: `POST /prediksi`, `GET /health`                          |
| `backend/models/`          | `acnelens_v7.joblib` (model, kelas, dan semua konstanta)              |
| `backend/test_kecocokan.py`| Membandingkan hasil backend dengan hasil notebook                     |

Butuh Python 3.11–3.13. Pertama kali (PowerShell):

```powershell
cd backend
py -3.11 -m venv .venv311
.venv311\Scripts\pip install -r requirements.txt
```

Menjalankan:

```powershell
cd backend
.venv311\Scripts\uvicorn app:app --port 8000
```

Lalu isi `.env.local` di folder utama dan jalankan `npm run dev` di terminal lain:

```
BACKEND_API_URL=http://localhost:8000
```

Selama `BACKEND_API_URL` kosong, aplikasi berjalan dalam **mode demo**: hasil prediksi
diacak dan ada keterangan di layar. Konfigurasi dibaca di server; setelah mengubah env di
produksi jalankan `npm run build` ulang. `NEXT_PUBLIC_API_URL` (nama lama) masih dibaca
sebagai cadangan.

Browser mengirim foto **asli** dan koordinat kotak ke `POST /api/predict`; pemotongan dan resize
hanya dilakukan backend. Route ini:

1. menolak permintaan bila backend belum diatur (503) atau terlalu sering (429, 12/menit per IP);
2. memeriksa ukuran (maks 4 MB, karena Vercel menolak kiriman di atas 4,5 MB), isi file (harus benar-benar JPG, PNG, atau WebP), dan kotaknya;
3. meneruskan semuanya ke `POST {BACKEND_API_URL}/prediksi`, batas waktu 30 detik;
4. mengembalikan galat sebagai `{ "error": "...", "kode": "..." }` tanpa detail internal.

`POST /prediksi` menerima form-data `foto` (file), `x`, `y`, `sisi` (piksel foto asli) dan membalas:

```json
{ "kelas": "pustula", "keyakinan": 0.86,
  "probabilitas": { "normal": 0.01, "blackhead": 0.02, "papula": 0.11, "pustula": 0.86 } }
```

Bila keyakinan < 0,5 ada tambahan `"yakin": false`. Kesalahan input dibalas `{ "detail": "..." }`.
Origin yang boleh memanggil backend langsung dari browser diatur lewat env `CORS_ORIGINS`
(dipisah koma, bawaan `http://localhost:3000`).

### Tes kecocokan dengan notebook

```powershell
cd backend
.venv311\Scripts\python test_kecocokan.py
```

Kelas harus sama dan probabilitas berbeda maksimal 0,01. Untuk menguji 20 patch dari sel terakhir
notebook, ekstrak `contoh_uji.zip` ke `backend/contoh_uji/`. Jalankan tes ini setiap kali
`acnelens.py`, model, atau versi library berubah.

## Sumber data & aset

- Angka penelitian diambil dari jurnal acuan (A. Luthfi & M. Ali, JARPET Vol. 6 No. 1, 2026,
  doi:10.25077/jarpet.v6i1.147). File PDF-nya tidak disimpan di repo.
- Sumber foto tercatat di `public/img/SUMBER.md`.
