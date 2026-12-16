"""
Backend AcneLens: POST /prediksi (multipart).

Field:
  foto        file gambar ASLI (tidak di-crop atau di-resize)
  x, y, sisi  kotak crop persegi dalam piksel foto asli (pojok kiri atas dan panjang sisi)

Respons:
  { "kelas": "papula", "keyakinan": 0.7473,
    "probabilitas": { "normal": .., "blackhead": .., "papula": .., "pustula": .. } }
  Bila keyakinan < 0,5 ditambah  "yakin": false

Galat: { "detail": "pesan" } dengan status 400 (kotak salah), 413 (terlalu besar),
415 (bukan gambar), atau 422 (field tidak lengkap).

Jalankan lokal dari folder backend:
  uvicorn app:app --port 8000
"""

import io
import logging
import math
import os

import numpy as np
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.concurrency import run_in_threadpool
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from PIL import Image, ImageOps, UnidentifiedImageError

from acnelens import CELL, KELAS, METODE, MODEL_PATH, UKURAN_PATCH, potong, probabilitas

log = logging.getLogger("acnelens")
logging.basicConfig(level=logging.INFO)

UKURAN_MAKS = 8 * 1024 * 1024          # sedikit di atas batas di sisi Next.js
PIKSEL_MAKS = 50_000_000               # tolak gambar raksasa (decompression bomb)
BATAS_YAKIN = 0.5

# Asal (origin) frontend yang boleh memanggil langsung dari browser, dipisah koma.
CORS_ORIGINS = [
    o.strip().rstrip("/")
    for o in os.environ.get("CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000").split(",")
    if o.strip()
]

app = FastAPI(title="AcneLens API", docs_url=None, redoc_url=None)
app.add_middleware(CORSMiddleware, allow_origins=CORS_ORIGINS, allow_methods=["GET", "POST"], allow_headers=["*"])
log.info("Model %s: interpolasi %s, cell %d, patch %d px, kelas %s", MODEL_PATH.name, METODE, CELL, UKURAN_PATCH, KELAS)


@app.exception_handler(RequestValidationError)
async def field_tidak_valid(_: Request, exc: RequestValidationError):
    field = sorted({str(e["loc"][-1]) for e in exc.errors()})
    return JSONResponse(
        {"detail": f"Field tidak lengkap atau salah: {', '.join(field)}. Kirim foto (file), x, y, dan sisi (angka)."},
        status_code=422,
    )


def baca_foto(isi: bytes) -> np.ndarray:
    """File gambar -> array RGB. Dibaca dengan PIL, bukan cv2.imread, supaya urutan kanalnya RGB."""
    try:
        citra = Image.open(io.BytesIO(isi))
        if citra.width * citra.height > PIKSEL_MAKS:
            raise HTTPException(413, "Resolusi foto terlalu besar (maksimal 50 megapiksel).")
        # Foto HP sering disimpan miring dengan tag EXIF. Browser menampilkannya sudah tegak, jadi
        # x dan y mengacu ke foto tegak. Tanpa tag EXIF, baris ini tidak mengubah apa pun.
        return np.array(ImageOps.exif_transpose(citra).convert("RGB"))
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError, SyntaxError, ValueError):
        raise HTTPException(415, "File bukan gambar yang valid atau filenya rusak.") from None


def analisis(isi: bytes, x: float, y: float, sisi: float) -> dict:
    if not all(math.isfinite(n) for n in (x, y, sisi)):
        raise HTTPException(400, "Nilai x, y, dan sisi harus berupa angka.")
    if sisi < 2:                        # int(sisi / 2) = 0 menghasilkan patch kosong
        raise HTTPException(400, "Ukuran kotak crop harus lebih dari 0 (minimal 2 piksel).")

    rgb = baca_foto(isi)
    tinggi, lebar = rgb.shape[:2]
    cx, cy = x + sisi / 2, y + sisi / 2
    if sisi > max(tinggi, lebar) or not (0 <= cx < lebar and 0 <= cy < tinggi):
        raise HTTPException(400, f"Kotak crop berada di luar foto ({lebar} x {tinggi} piksel).")

    p = probabilitas(potong(rgb, cx, cy, sisi))
    kelas = max(p, key=p.get)
    hasil = {
        "kelas": kelas,
        "keyakinan": round(p[kelas], 4),
        "probabilitas": {k: round(p[k], 4) for k in KELAS},
    }
    if p[kelas] < BATAS_YAKIN:
        hasil["yakin"] = False
    return hasil


@app.get("/health")
def health():
    return {"status": "ok", "model": MODEL_PATH.name, "metode": METODE, "cell": CELL, "kelas": KELAS}


@app.post("/prediksi")
async def prediksi_foto(
    foto: UploadFile = File(...),
    x: float = Form(...),
    y: float = Form(...),
    sisi: float = Form(...),
):
    isi = await foto.read(UKURAN_MAKS + 1)
    if not isi:
        raise HTTPException(415, "File foto kosong.")
    if len(isi) > UKURAN_MAKS:
        raise HTTPException(413, "Ukuran file foto terlalu besar (maksimal 8 MB).")
    # ekstraksi fitur memakan CPU; jangan blokir event loop
    return await run_in_threadpool(analisis, isi, x, y, sisi)
