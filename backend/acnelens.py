"""
Ekstraksi fitur dan prediksi AcneLens v7 (klasifikasi patch 96 x 96).

Semua fungsi di antara tanda "SALINAN NOTEBOOK" disalin PERSIS dari
AcneLens_v7_klasifikasi_patch_96px (sumber kebenaran). Jangan ditulis ulang,
dirapikan, atau dioptimasi: perbedaan sekecil apa pun mengubah fitur, dan SVM
hanya benar untuk fitur yang dihitung sama dengan saat pelatihan.
Setelah mengubah apa pun di sini, jalankan test_kecocokan.py.

Konstanta diambil dari file joblib, tidak ditulis manual.
"""

import os
from pathlib import Path

import cv2
import joblib
import numpy as np
from PIL import Image
from skimage.feature import hog

MODEL_PATH = Path(os.environ.get("MODEL_PATH") or Path(__file__).parent / "models" / "acnelens_v7.joblib")

_isi = joblib.load(MODEL_PATH)
MODEL = _isi["model"]
KELAS = _isi["kelas"]
METODE = _isi["metode"]
CELL = _isi["cell"]
UKURAN_PATCH = _isi["ukuran_patch"]
L_SURF = _isi["l_surf"]

# Notebook menghitung HOG untuk semua cell size yang dicoba; model akhir hanya memakai CELL.
UKURAN_CELL = [CELL]

INTERPOLASI = {
    'bilinear': Image.BILINEAR,      # 4 piksel tetangga
    'bicubic': Image.BICUBIC,        # 16 piksel tetangga
    'lanczos3': Image.LANCZOS,       # kernel sinc a = 3 (Lanczos3)
}


# ==================== SALINAN NOTEBOOK (mulai) ====================

def citra_integral(img):
    """Setiap titik berisi jumlah semua piksel di kiri atasnya. Ukurannya (tinggi+1, lebar+1)."""
    return cv2.integral(img, sdepth=cv2.CV_64F)


def jumlah_kotak(ii, y0, y1, x0, x1):
    """Jumlah piksel kotak baris y0..y1-1 dan kolom x0..x1-1, rumus D - B - C + A."""
    return ii[y1, x1] - ii[y0, x1] - ii[y1, x0] + ii[y0, x0]


def haar(ii, px, py, r):
    """Respons Haar: dx = kanan - kiri, dy = bawah - atas (sisi 2r) di titik (px, py)."""
    H1, W1 = ii.shape
    def kotak(y0, y1, x0, x1):                                  # di-clip agar tidak keluar gambar
        return jumlah_kotak(ii, np.clip(y0, 0, H1 - 1), np.clip(y1, 0, H1 - 1),
                            np.clip(x0, 0, W1 - 1), np.clip(x1, 0, W1 - 1))
    dx = kotak(py - r, py + r, px, px + r) - kotak(py - r, py + r, px - r, px)
    dy = kotak(py, py + r, px - r, px + r) - kotak(py - r, py, px - r, px + r)
    return dx, dy


def orientasi(ii, x, y, s):
    """Arah dominan keypoint (derajat)."""
    g = np.arange(-6, 7)
    I, J = np.meshgrid(g, g, indexing='ij')
    dalam = I ** 2 + J ** 2 <= 36                               # sampel dalam lingkaran radius 6s
    di, dj = I[dalam], J[dalam]
    bobot = np.exp(-(di ** 2 + dj ** 2) / (2 * 2.5 ** 2))       # Gauss sigma 2.5s
    px = np.rint(x + di * s).astype(int)
    py = np.rint(y + dj * s).astype(int)
    dx, dy = haar(ii, px, py, max(1, int(round(2 * s))))        # Haar sisi 4s
    dx, dy = dx * bobot, dy * bobot
    sudut = np.arctan2(dy, dx) % (2 * np.pi)

    terbaik, bx, by = -1, 0, 0
    for mulai in np.arange(0, 2 * np.pi, np.pi / 12):           # jendela 60 derajat digeser 15 derajat
        pilih = (sudut - mulai) % (2 * np.pi) < np.pi / 3
        sx, sy = dx[pilih].sum(), dy[pilih].sum()
        if sx ** 2 + sy ** 2 > terbaik:                         # simpan vektor terpanjang
            terbaik, bx, by = sx ** 2 + sy ** 2, sx, sy
    return np.degrees(np.arctan2(by, bx)) % 360


def deskriptor(ii, x, y, s, sudut):
    """64 fitur SURF: 4 x 4 subregion, tiap subregion (jumlah dx, dy, |dx|, |dy|)."""
    g = np.arange(20) - 9.5                                     # jendela 20s: 20 x 20 sampel
    U, V = np.meshgrid(g, g, indexing='ij')
    U, V = U.ravel(), V.ravel()
    bobot = np.exp(-(U ** 2 + V ** 2) / (2 * 3.3 ** 2))         # Gauss sigma 3.3s
    c, sn = np.cos(np.radians(sudut)), np.sin(np.radians(sudut))
    px = np.rint(x + (V * c - U * sn) * s).astype(int)          # sampel diputar sesuai orientasi
    py = np.rint(y + (V * sn + U * c) * s).astype(int)
    dx, dy = haar(ii, px, py, max(1, int(round(s))))            # Haar sisi 2s
    dxr = ((dx * c + dy * sn) * bobot).reshape(4, 5, 4, 5)      # 4 x 4 subregion, 5 x 5 sampel
    dyr = ((-dx * sn + dy * c) * bobot).reshape(4, 5, 4, 5)
    fitur = np.stack([dxr.sum((1, 3)), dyr.sum((1, 3)),
                      np.abs(dxr).sum((1, 3)), np.abs(dyr).sum((1, 3))], axis=-1).ravel()
    n = np.linalg.norm(fitur)
    return (fitur / n if n > 0 else fitur).astype(np.float32)   # normalisasi panjang = 1


def fitur_surf(img, kp):
    """Hitung orientasi dan 64 fitur SURF di keypoint kp = (x, y, ukuran filter)."""
    x, y, L = kp
    s = L * 1.2 / 9                                             # skala keypoint
    ii = citra_integral(img)
    return deskriptor(ii, x, y, s, orientasi(ii, x, y, s))


def potong(rgb, cx, cy, sisi):
    """Patch persegi berpusat di (cx, cy). Pinggir foto diisi salinan piksel tepi."""
    r = int(sisi / 2)
    bingkai = cv2.copyMakeBorder(rgb, r, r, r, r, cv2.BORDER_REPLICATE)
    x, y = int(cx), int(cy)
    return bingkai[y: y + 2 * r, x: x + 2 * r].copy()


def preprocessing(patch, metode):
    """Resize patch ke UKURAN_PATCH x UKURAN_PATCH. Hasil: (citra berwarna, citra grayscale)."""
    rgb = np.array(Image.fromarray(patch).resize((UKURAN_PATCH, UKURAN_PATCH), INTERPOLASI[metode]))
    return rgb, cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)


def fitur_hog(gray, cell):
    return hog(gray, orientations=9, pixels_per_cell=(cell, cell),
               cells_per_block=(2, 2), block_norm='L2-Hys').astype(np.float32)


def fitur_pusat(rgb):
    """Pembeda pustula dan papula: titik putih/kuning (nanah) di tengah patch (11 nilai)."""
    lab = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).astype(np.float32)    # L = terang, a = merah, b = kuning
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    n = UKURAN_PATCH
    tengah = np.zeros((n, n), bool)
    tengah[11 * n // 32: 21 * n // 32, 11 * n // 32: 21 * n // 32] = True                                     # area jerawat
    pinggir = np.ones((n, n), bool)
    pinggir[n // 8: 7 * n // 8, n // 8: 7 * n // 8] = False                                     # kulit di sekitar jerawat
    Lt, at, bt = L[tengah], a[tengah], b[tengah]
    Lp, ap, bp = L[pinggir].mean(), a[pinggir].mean(), b[pinggir].mean()
    terang = Lt > Lp + 15                                           # jauh lebih terang dari kulit sekitar
    putih = terang & (at < ap + 5)                                  # terang dan tidak merah = nanah putih
    kuning = terang & (bt > bp + 5)                                 # terang dan kekuningan
    return np.array([
        Lt.max() - Lp, np.percentile(Lt, 90) - Lp,                 # puncak kecerahan di tengah
        Lt.mean() - Lp, at.mean() - ap, bt.mean() - bp,            # selisih rata-rata Lab tengah vs pinggir
        at.max() - ap,                                              # kemerahan paling kuat
        terang.mean(), putih.mean(), kuning.mean(),                 # proporsi piksel terang, putih, kuning
        L.std(), a.std(),                                           # variasi kecerahan dan kemerahan
    ], dtype=np.float32)


def fitur_warna(rgb):
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    hs = cv2.calcHist([hsv], [0, 1], None, [12, 8], [0, 180, 0, 256]).ravel()
    v = cv2.calcHist([hsv], [2], None, [8], [0, 256]).ravel()
    n = UKURAN_PATCH
    a, b, t = 3 * n // 8, 5 * n // 8, n // 8                      # pada patch 64 px: 24, 40, 8
    hist = np.concatenate([hs, v]) / (n * n)
    hsv = hsv.astype(np.float32)
    tengah = hsv[a:b, a:b].reshape(-1, 3).mean(0)
    pinggir = np.concatenate([hsv[:t].reshape(-1, 3), hsv[-t:].reshape(-1, 3),
                              hsv[:, :t].reshape(-1, 3), hsv[:, -t:].reshape(-1, 3)]).mean(0)
    return np.concatenate([hist, tengah - pinggir, fitur_pusat(rgb)]).astype(np.float32)


def ekstraksi(rgb, gray):
    """Fitur satu patch: SURF (64), HOG per cell, dan warna (107 + 11 fitur pusat)."""
    return {'surf': fitur_surf(gray, (UKURAN_PATCH // 2, UKURAN_PATCH // 2, L_SURF)),
            'hog': {cell: fitur_hog(gray, cell) for cell in UKURAN_CELL},
            'warna': fitur_warna(rgb)}


def prediksi(rgb):
    """Alur web: potongan gambar jerawat (array RGB) -> (kelas, keyakinan)."""
    p_rgb, p_gray = preprocessing(rgb, METODE)
    f = ekstraksi(p_rgb, p_gray)
    x = np.concatenate([f['surf'], f['hog'][CELL], f['warna']])[None]
    p = MODEL.predict_proba(x)[0]
    return KELAS[int(MODEL.classes_[p.argmax()])], float(p.max())


# ==================== SALINAN NOTEBOOK (selesai) ====================


def probabilitas(rgb):
    """Sama seperti prediksi(), tetapi mengembalikan probabilitas semua kelas: {kelas: nilai}."""
    p_rgb, p_gray = preprocessing(rgb, METODE)
    f = ekstraksi(p_rgb, p_gray)
    x = np.concatenate([f['surf'], f['hog'][CELL], f['warna']])[None]
    p = MODEL.predict_proba(x)[0]
    return {KELAS[int(k)]: float(v) for k, v in zip(MODEL.classes_, p)}
