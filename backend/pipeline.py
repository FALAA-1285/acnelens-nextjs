"""
Pipeline ekstraksi fitur AcneLens v2, disalin dari notebook AcneLens_v2.ipynb.

Fungsi-fungsi di bawah SENGAJA dibiarkan sama persis dengan notebook
(Cell 1, 4, 6, 8, 9, 11). Kalau notebook diubah lalu model dilatih ulang,
salin ulang fungsi yang berubah ke sini. Fitur yang beda sedikit saja dari
saat pelatihan akan membuat akurasi turun diam-diam.
"""

import cv2
import numpy as np
from PIL import Image
from scipy.ndimage import maximum_filter
from skimage.feature import hog

# ---------------------------------------------------------------- Cell 1
# Urutan label model lama (3 kelas). Model baru sebaiknya menyimpan urutannya
# sendiri di joblib (TERBAIK['kelas'] = KELAS), lihat app.py.
KELAS = ['blackhead', 'papula', 'pustula']                  # label 0, 1, 2

UKURAN = (256, 300)                  # (lebar, tinggi)
INTERPOLASI = {
    'bilinear': Image.BILINEAR,
    'bicubic': Image.BICUBIC,
    'lanczos3': Image.LANCZOS,
}

AMBANG_HESSIAN = 1000                # keypoint dipakai jika det(H) >= 1000
UKURAN_ROI = 64                      # ROI diseragamkan menjadi 64 x 64 piksel


# ---------------------------------------------------------------- Cell 4
def preprocessing_citra(citra, metode):
    """Sama dengan preprocessing() di notebook, tapi menerima PIL.Image (bukan path)."""
    rgb = np.array(citra.convert('RGB').resize(UKURAN, INTERPOLASI[metode]))
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
    return rgb, gray


# ---------------------------------------------------------------- Cell 6: SURF
def citra_integral(img):
    """Setiap titik berisi jumlah semua piksel di kiri atasnya. Ukurannya (tinggi+1, lebar+1)."""
    return cv2.integral(img, sdepth=cv2.CV_64F)


def jumlah_kotak(ii, y0, y1, x0, x1):
    """Jumlah piksel kotak baris y0..y1-1 dan kolom x0..x1-1, rumus D - B - C + A."""
    return ii[y1, x1] - ii[y0, x1] - ii[y1, x0] + ii[y0, x0]


def peta_det_hessian(ii, ys, xs, L):
    """det(H) dengan filter kotak L x L untuk semua titik (ys, xs) sekaligus."""
    Y, X = ys[:, None], xs[None, :]

    def kotak(dy0, dy1, dx0, dx1):
        return jumlah_kotak(ii, Y + dy0, Y + dy1, X + dx0, X + dx1)

    l, h, m = L // 3, L // 2, L // 3 // 2
    a, b = -(l - 1), l
    luas = l * (2 * l - 1)
    Dyy = (kotak(-h, -h + l, a, b) - 2 * kotak(-m, -m + l, a, b) + kotak(h - l + 1, h + 1, a, b)) / luas
    Dxx = (kotak(a, b, -h, -h + l) - 2 * kotak(a, b, -m, -m + l) + kotak(a, b, h - l + 1, h + 1)) / luas
    Dxy = (kotak(-l, 0, -l, 0) + kotak(1, l + 1, 1, l + 1)
           - kotak(-l, 0, 1, l + 1) - kotak(1, l + 1, -l, 0)) / (l * l)
    return Dxx * Dyy - (0.9 * Dxy) ** 2


def cari_keypoint(img, ambang=AMBANG_HESSIAN):
    """Semua keypoint SURF berupa (x, y, ukuran filter, det(H)) dengan det(H) >= ambang."""
    H, W = img.shape
    ii = citra_integral(img)
    keypoint = []
    for oktaf in range(4):
        step = 2 ** oktaf
        ukuran = [(9 + 6 * i) * step for i in range(5)]
        tepi = ukuran[-1] // 2 + 2
        ys = np.arange(tepi, H - tepi, step)
        xs = np.arange(tepi, W - tepi, step)
        if len(ys) < 3 or len(xs) < 3:
            continue
        det = np.stack([peta_det_hessian(ii, ys, xs, L) for L in ukuran])
        puncak = (det == maximum_filter(det, size=3, mode='constant', cval=-np.inf)) & (det >= ambang)
        puncak[0] = puncak[-1] = False
        for i, b, k in zip(*np.nonzero(puncak)):
            keypoint.append((xs[k], ys[b], ukuran[i], det[i, b, k]))
    return keypoint


def haar(ii, px, py, r):
    """Respons Haar: dx = kanan - kiri, dy = bawah - atas (sisi 2r) di titik (px, py)."""
    H1, W1 = ii.shape

    def kotak(y0, y1, x0, x1):
        return jumlah_kotak(ii, np.clip(y0, 0, H1 - 1), np.clip(y1, 0, H1 - 1),
                            np.clip(x0, 0, W1 - 1), np.clip(x1, 0, W1 - 1))
    dx = kotak(py - r, py + r, px, px + r) - kotak(py - r, py + r, px - r, px)
    dy = kotak(py, py + r, px - r, px + r) - kotak(py - r, py, px - r, px + r)
    return dx, dy


def orientasi(ii, x, y, s):
    """Arah dominan keypoint (derajat)."""
    g = np.arange(-6, 7)
    I, J = np.meshgrid(g, g, indexing='ij')
    dalam = I ** 2 + J ** 2 <= 36
    di, dj = I[dalam], J[dalam]
    bobot = np.exp(-(di ** 2 + dj ** 2) / (2 * 2.5 ** 2))
    px = np.rint(x + di * s).astype(int)
    py = np.rint(y + dj * s).astype(int)
    dx, dy = haar(ii, px, py, max(1, int(round(2 * s))))
    dx, dy = dx * bobot, dy * bobot
    sudut = np.arctan2(dy, dx) % (2 * np.pi)

    terbaik, bx, by = -1, 0, 0
    for mulai in np.arange(0, 2 * np.pi, np.pi / 12):
        pilih = (sudut - mulai) % (2 * np.pi) < np.pi / 3
        sx, sy = dx[pilih].sum(), dy[pilih].sum()
        if sx ** 2 + sy ** 2 > terbaik:
            terbaik, bx, by = sx ** 2 + sy ** 2, sx, sy
    return np.degrees(np.arctan2(by, bx)) % 360


def deskriptor(ii, x, y, s, sudut):
    """64 fitur SURF: 4 x 4 subregion, tiap subregion (jumlah dx, dy, |dx|, |dy|)."""
    g = np.arange(20) - 9.5
    U, V = np.meshgrid(g, g, indexing='ij')
    U, V = U.ravel(), V.ravel()
    bobot = np.exp(-(U ** 2 + V ** 2) / (2 * 3.3 ** 2))
    c, sn = np.cos(np.radians(sudut)), np.sin(np.radians(sudut))
    px = np.rint(x + (V * c - U * sn) * s).astype(int)
    py = np.rint(y + (V * sn + U * c) * s).astype(int)
    dx, dy = haar(ii, px, py, max(1, int(round(s))))
    dxr = ((dx * c + dy * sn) * bobot).reshape(4, 5, 4, 5)
    dyr = ((-dx * sn + dy * c) * bobot).reshape(4, 5, 4, 5)
    fitur = np.stack([dxr.sum((1, 3)), dyr.sum((1, 3)),
                      np.abs(dxr).sum((1, 3)), np.abs(dyr).sum((1, 3))], axis=-1).ravel()
    n = np.linalg.norm(fitur)
    return (fitur / n if n > 0 else fitur).astype(np.float32)


def fitur_surf(img, kp):
    """Hitung orientasi dan 64 fitur SURF di keypoint kp = (x, y, ukuran filter)."""
    x, y, L = kp
    s = L * 1.2 / 9
    ii = citra_integral(img)
    return deskriptor(ii, x, y, s, orientasi(ii, x, y, s))


def roi_bersih(img, kp, batas=0.05):
    """True jika ROI (sisi 20s) hampir tidak berisi area hitam bekas augmentasi rotasi (maks 5%)."""
    x, y, L = int(kp[0]), int(kp[1]), int(kp[2])
    r = int(round(10 * L * 1.2 / 9))
    area = img[max(0, y - r): y + r, max(0, x - r): x + r]
    return (area < 10).mean() <= batas


def surf_terkuat(img):
    """SURF: (jumlah keypoint kuat, keypoint terkuat, 64 fitur)."""
    kuat = [k for k in cari_keypoint(img) if roi_bersih(img, k)]
    keypoint = kuat if kuat else [k for k in cari_keypoint(img, ambang=0) if roi_bersih(img, k)]
    if len(keypoint) == 0:
        return 0, None, None
    x, y, L, _ = max(keypoint, key=lambda k: k[3])
    kp = (int(x), int(y), int(L))
    return len(kuat), kp, fitur_surf(img, kp)


# ---------------------------------------------------------------- Cell 8: HOG
def ambil_roi(img, kp):
    """Potong ROI persegi 20s di sekitar keypoint, lalu ubah ke 64 x 64."""
    x, y, L = kp
    r = int(round(10 * L * 1.2 / 9))
    bingkai = cv2.copyMakeBorder(img, r, r, r, r, cv2.BORDER_REPLICATE)
    roi = bingkai[y: y + 2 * r, x: x + 2 * r]
    cara = cv2.INTER_AREA if 2 * r > UKURAN_ROI else cv2.INTER_LINEAR
    return cv2.resize(roi, (UKURAN_ROI, UKURAN_ROI), interpolation=cara)


def fitur_hog(roi, cell):
    """HOG: 9 bin arah, cell x cell piksel, blok 2 x 2 cell, normalisasi L2-Hys."""
    return hog(roi, orientations=9, pixels_per_cell=(cell, cell),
               cells_per_block=(2, 2), block_norm='L2-Hys').astype(np.float32)


# ---------------------------------------------------------------- Cell 9: warna
def histogram_warna(rgb, mask=None):
    """Histogram HSV: 12 x 8 bin (hue, saturasi) + 8 bin value, dinormalisasi agar totalnya 1."""
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    hs = cv2.calcHist([hsv], [0, 1], mask, [12, 8], [0, 180, 0, 256]).ravel()
    v = cv2.calcHist([hsv], [2], mask, [8], [0, 256]).ravel()
    f = np.concatenate([hs, v])
    return (f / max(f.sum(), 1)).astype(np.float32)


def fitur_warna(rgb, kp):
    """208 fitur warna: histogram ROI (104) + histogram seluruh kulit (104)."""
    roi = ambil_roi(rgb, kp)
    kulit = (cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY) >= 10).astype(np.uint8)
    return np.concatenate([histogram_warna(roi), histogram_warna(rgb, kulit)])


# ---------------------------------------------------------------- Cell 11
def ekstrak_fitur(citra, metode, cell):
    """Satu baris fitur [SURF | HOG | warna] dari satu foto, atau None jika tidak ada keypoint."""
    rgb, img = preprocessing_citra(citra, metode)
    _, kp, f_surf = surf_terkuat(img)
    if kp is None:
        return None
    f_hog = fitur_hog(ambil_roi(img, kp), cell)
    return np.concatenate([f_surf, f_hog, fitur_warna(rgb, kp)])
