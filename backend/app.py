"""
Backend AcneLens: POST /predict (multipart, field "file").

Respons:
  { "label": "pustula", "probabilities": { "blackhead": .., "papula": .., "pustula": .. } }
  { "label": null, "reason": "no_keypoint" }      jika SURF tidak menemukan keypoint

Jalankan lokal:
  uvicorn app:app --port 8000
"""

import io
import logging
import os
import warnings
from pathlib import Path

import joblib
import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.concurrency import run_in_threadpool
from PIL import Image, ImageOps, UnidentifiedImageError

from pipeline import INTERPOLASI, KELAS as KELAS_LAMA, ekstrak_fitur

log = logging.getLogger("acnelens")
logging.basicConfig(level=logging.INFO)

MODEL_PATH = Path(os.environ.get("MODEL_PATH", Path(__file__).parent / "models" / "svm_terbaik.joblib"))
UKURAN_MAKS = 8 * 1024 * 1024          # sedikit di atas batas di sisi Next.js
PIKSEL_MAKS = 40_000_000               # tolak gambar raksasa (decompression bomb)
Image.MAX_IMAGE_PIXELS = PIKSEL_MAKS


def muat_model():
    """
    joblib berisi dict TERBAIK dari notebook: model, metode, cell, kernel, latih, uji,
    dan (opsional) kelas = urutan nama kelas sesuai label 0, 1, 2, ...
    Tanpa 'kelas', dianggap model lama 3 kelas (blackhead, papula, pustula).
    """
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter("always")
        terbaik = joblib.load(MODEL_PATH)
    for peringatan in w:
        # InconsistentVersionWarning = versi scikit-learn beda dengan saat training di Colab
        log.warning("Saat memuat model: %s", peringatan.message)

    model, metode, cell = terbaik["model"], terbaik["metode"], int(terbaik["cell"])
    kelas = list(terbaik.get("kelas", KELAS_LAMA))
    if metode not in INTERPOLASI:
        raise ValueError(f"Metode interpolasi tidak dikenal: {metode}")
    if list(model.classes_) != list(range(len(kelas))):
        raise ValueError(f"Kelas model {model.classes_} tidak cocok dengan {kelas}")
    log.info("Model dimuat: %s, cell %d, kernel %s, kelas %s, akurasi uji %.2f%%",
             metode, cell, terbaik.get("kernel"), kelas, terbaik.get("uji", 0) * 100)
    return model, metode, cell, kelas


MODEL, METODE, CELL, KELAS = muat_model()
app = FastAPI(title="AcneLens API", docs_url=None, redoc_url=None)


def skor_ke_probabilitas(model, fitur):
    """
    Jika SVC dilatih dengan probability=True, pakai predict_proba (Platt scaling).
    Jika tidak, skor keputusan one-vs-rest (decision_function) diubah ke 0..1
    dengan softmax: itu skor keyakinan relatif, bukan probabilitas terkalibrasi.
    Label selalu = argmax probabilitas, supaya konsisten dengan yang ditampilkan.
    """
    if getattr(model[-1], "probability", False):
        p = model.predict_proba([fitur])[0]
        return int(np.argmax(p)), p

    skor = model.decision_function([fitur])[0]
    e = np.exp(skor - skor.max())
    p = e / e.sum()
    return int(np.argmax(p)), p


def analisis(isi: bytes):
    try:
        citra = Image.open(io.BytesIO(isi))
        citra.load()
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError):
        return None, "bad_image"
    # foto dari HP sering disimpan miring dengan tag EXIF; luruskan dulu
    citra = ImageOps.exif_transpose(citra)

    fitur = ekstrak_fitur(citra, METODE, CELL)
    if fitur is None:
        return None, "no_keypoint"
    label, p = skor_ke_probabilitas(MODEL, fitur)
    return {
        "label": KELAS[label],
        "probabilities": {k: round(float(v), 4) for k, v in zip(KELAS, p)},
    }, None


@app.get("/health")
def health():
    return {"status": "ok", "metode": METODE, "cell": CELL, "kelas": KELAS}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    isi = await file.read(UKURAN_MAKS + 1)
    if not isi or len(isi) > UKURAN_MAKS:
        raise HTTPException(413, "Ukuran file tidak valid")

    # ekstraksi fitur memakan CPU; jangan blokir event loop
    hasil, alasan = await run_in_threadpool(analisis, isi)
    if alasan == "bad_image":
        raise HTTPException(415, "File bukan gambar yang valid")
    if alasan == "no_keypoint":
        return {"label": None, "reason": "no_keypoint"}
    return hasil
