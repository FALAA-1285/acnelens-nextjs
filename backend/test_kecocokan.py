"""
Tes kecocokan backend dengan notebook AcneLens v7.

Untuk setiap gambar patch: kelas harus sama, dan probabilitas berbeda maksimal 0,01.
Kalau gagal, berarti ada perbedaan kode (acnelens.py) atau versi library (requirements.txt).

Jalankan dari folder backend:
  python test_kecocokan.py

Dua sumber contoh, formatnya sama (gambar .png + hasil_notebook.json):

  contoh_uji/       Hasil sel terakhir notebook (contoh_uji.zip): 20 patch, 5 per kelas, dengan
                    probabilitas 4 angka di belakang koma. Ekstrak zip-nya ke backend/contoh_uji/.
                    Selama folder ini belum ada, tesnya dilewati (skipped), bukan lulus.

  contoh_notebook/  9 patch yang dipulihkan dari gambar keluaran notebook (sel 10 dan sel sesudahnya).
                    Matplotlib menampilkannya tanpa penghalusan, jadi pikselnya sama dengan aslinya.
                    Probabilitasnya dari teks notebook (dibulatkan ke 1% atau 0,1%).
                    Patch dataset: Acne Detection v6, Roboflow (CC BY 4.0).
"""

import io
import json
import unittest
from pathlib import Path

import numpy as np
from PIL import Image

from acnelens import KELAS, prediksi, probabilitas
from app import analisis

FOLDER = Path(__file__).parent
TOLERANSI = 0.01


def baca_contoh(nama_folder):
    """[(nama file, array RGB, data notebook)]. Kosong bila foldernya belum ada."""
    berkas = FOLDER / nama_folder / "hasil_notebook.json"
    if not berkas.exists():
        return []
    data = json.loads(berkas.read_text(encoding="utf-8"))
    return [(nama, np.array(Image.open(berkas.parent / nama).convert("RGB")), d) for nama, d in data.items()]


def ke_png(rgb, **opsi):
    buf = io.BytesIO()
    Image.fromarray(rgb).save(buf, "PNG", **opsi)
    return buf.getvalue()


class TesKecocokan(unittest.TestCase):
    def cocokkan(self, nama_folder):
        contoh = baca_contoh(nama_folder)
        if not contoh:
            self.skipTest(f"{nama_folder}/hasil_notebook.json belum ada")
        print(f"\n{nama_folder}\n{'gambar':<20}{'notebook':<20}{'backend':<20}{'selisih maks':>12}")
        for nama, rgb, d in contoh:
            p = probabilitas(rgb)
            kelas, yakin = prediksi(rgb)
            acuan = d["probabilitas"]
            selisih = max(abs(p[k] - v) for k, v in acuan.items())
            harapan = d["prediksi_notebook"]
            print(f"{nama:<20}{f'{harapan} {acuan[harapan]:.4g}':<20}{f'{kelas} {yakin:.4f}':<20}{selisih:>12.4f}")
            with self.subTest(gambar=nama):
                self.assertEqual(kelas, harapan)
                self.assertLessEqual(selisih, TOLERANSI)

    def test_contoh_uji(self):
        self.cocokkan("contoh_uji")

    def test_contoh_notebook(self):
        self.cocokkan("contoh_notebook")


class TesEndpoint(unittest.TestCase):
    """Alur /prediksi (baca file + potong kotak) harus memberi hasil yang sama dengan patch langsung."""

    def setUp(self):
        self.contoh = baca_contoh("contoh_notebook")
        self.assertTrue(self.contoh)

    def assertSama(self, hasil, p):
        self.assertEqual(hasil["kelas"], max(p, key=p.get))
        self.assertEqual(list(hasil["probabilitas"]), KELAS)
        self.assertEqual(hasil.get("yakin", True), max(p.values()) >= 0.5)
        for k in KELAS:
            self.assertAlmostEqual(hasil["probabilitas"][k], p[k], delta=1e-4)

    def test_patch_dikirim_utuh(self):
        for nama, rgb, _ in self.contoh:
            with self.subTest(gambar=nama):
                self.assertSama(analisis(ke_png(rgb), 0, 0, rgb.shape[0]), probabilitas(rgb))

    def test_patch_di_dalam_foto_besar(self):
        foto = np.random.default_rng(0).integers(0, 256, (300, 420, 3), dtype=np.uint8)
        for nama, rgb, _ in self.contoh:
            s = rgb.shape[0]
            kanvas = foto.copy()
            kanvas[70:70 + s, 250:250 + s] = rgb
            with self.subTest(gambar=nama):
                self.assertSama(analisis(ke_png(kanvas), 250, 70, s), probabilitas(rgb))

    def test_foto_miring_exif(self):
        """Foto HP: piksel tersimpan miring + tag EXIF. Koordinat dari browser mengacu ke foto tegak."""
        _, rgb, _ = self.contoh[0]
        s = rgb.shape[0]
        tegak = np.full((300, 200, 3), 128, dtype=np.uint8)
        tegak[180:180 + s, 40:40 + s] = rgb
        exif = Image.Exif()
        exif[0x0112] = 6                                  # tampilkan diputar 90 derajat searah jarum jam
        miring = np.rot90(tegak, 1).copy()
        self.assertSama(analisis(ke_png(miring, exif=exif), 40, 180, s), probabilitas(rgb))


if __name__ == "__main__":
    unittest.main()
