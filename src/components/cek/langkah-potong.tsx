"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Cropper from "react-easy-crop";
import { Eyebrow } from "@/components/bagian";
import { IconInfo, IconRefresh } from "@/components/icons";
import { Reveal } from "@/components/motion/reveal";
import { PillButton } from "@/components/ui";
import { pusatkan, ubahZoom, type AturanCrop, type Ukuran } from "@/lib/crop";
import type { Kotak } from "@/lib/predict";
import type { Foto } from "./cek-kulit";

/** Sisi kotak terkecil (piksel foto asli). Patch latih juga dibatasi minimal 16 piksel. */
export const SISI_MIN = 16;
const ZOOM_MAKS = 40;

/** Ketukan pertama memperbesar sampai sisi kotak = 15% sisi pendek foto. Sesudahnya pengguna menyesuaikan. */
const PORSI_AWAL = 0.15;
const DURASI_HALUS = 500;
/** Foto sekecil ini biasanya sudah berupa potongan satu jerawat, jadi boleh dipakai utuh. */
const SISI_POTONGAN = 300;

/**
 * Panduan ukuran di dalam kotak, dari data latih: kotak = 1,5x kotak anotasi, jadi benjolan mengisi
 * sekitar 2/3 sisi. Anotasi blackhead lebih longgar; titik hitamnya hanya sekitar 1/5 sisi.
 */
const PORSI_BENJOLAN = 2 / 3;
const PORSI_KOMEDO = 1 / 5;

/**
 * Batas zoom mengikuti resolusi foto. Bawaan react-easy-crop (3x) terlalu kecil: di foto
 * 3000 piksel kotaknya masih 1000 piksel, jauh lebih besar dari satu jerawat.
 */
function zoomMaks(foto: Foto) {
  return Math.max(1, Math.min(ZOOM_MAKS, Math.min(foto.lebar, foto.tinggi) / SISI_MIN));
}

/* ---------- Contoh letak kotak (gambar SVG, bukan foto) ---------- */

const CONTOH = [
  { judul: "Pas", ket: "Satu jerawat di tengah, ada sedikit kulit", benar: true, titik: [{ x: 50, y: 50, r: 20 }] },
  { judul: "Terlalu jauh", ket: "Jerawat terlalu kecil di dalam kotak", benar: false, titik: [{ x: 50, y: 50, r: 6 }] },
  {
    judul: "Lebih dari satu",
    ket: "Ada beberapa jerawat, tidak di tengah",
    benar: false,
    titik: [
      { x: 34, y: 36, r: 13 },
      { x: 67, y: 62, r: 13 },
    ],
  },
];

function ContohKotak() {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:gap-5" aria-label="Contoh letak kotak">
      {CONTOH.map((c) => (
        <li key={c.judul} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <svg viewBox="0 0 100 100" className="w-full max-w-[88px] shrink-0 rounded-2xl bg-skin" aria-hidden="true">
            {c.titik.map((t) => (
              <g key={`${t.x}-${t.y}`}>
                <circle cx={t.x} cy={t.y} r={t.r * 1.25} fill="#e0a3a0" opacity="0.55" />
                <circle cx={t.x} cy={t.y} r={t.r} fill="#c9645f" />
                <circle cx={t.x - t.r * 0.25} cy={t.y - t.r * 0.3} r={t.r * 0.3} fill="#f3d9cf" />
              </g>
            ))}
            <rect
              x="19" y="19" width="62" height="62" fill="none" stroke="#252525" strokeWidth="2.5"
              strokeDasharray={c.benar ? undefined : "5 4"}
            />
          </svg>
          <span className="min-w-0">
            <strong className="block text-sm font-medium text-ink">
              {c.benar ? "✓" : "✕"} {c.judul}
            </strong>
            <span className="mt-0.5 block text-xs leading-snug text-muted">{c.ket}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Langkah ---------- */

type Props = {
  demo: boolean;
  foto: Foto;
  aturan: AturanCrop;
  kotak: Kotak | null;
  galat: string | null;
  onAturan: (ubah: Partial<AturanCrop>) => void;
  onKotak: (kotak: Kotak) => void;
  onGanti: () => void;
  onAnalisis: () => void;
};

export function LangkahPotong({ demo, foto, aturan, kotak, galat, onAturan, onKotak, onGanti, onAnalisis }: Props) {
  const maks = zoomMaks(foto);
  // penggeser memakai skala logaritmik: 1x -> 2x terasa sama jauhnya dengan 10x -> 20x
  const geser = maks > 1 ? (Math.log(aturan.zoom) / Math.log(maks)) * 100 : 0;
  const sisiPendek = Math.min(foto.lebar, foto.tinggi);
  const terlaluLebar = kotak !== null && sisiPendek > SISI_POTONGAN && kotak.sisi > sisiPendek / 2;

  const [ukuranKotak, setUkuranKotak] = useState<Ukuran | null>(null);
  const [halus, setHalus] = useState(false); // animasi hanya setelah mengetuk, bukan saat menggeser
  const ukuranFoto = useRef<Ukuran | null>(null);
  const tekan = useRef<{ id: number; x: number; y: number } | null>(null);
  const timerHalus = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timerHalus.current) clearTimeout(timerHalus.current);
    },
    [],
  );

  function saatTekan(e: PointerEvent) {
    // jari kedua = mencubit untuk zoom, bukan mengetuk
    tekan.current = e.isPrimary && e.button === 0 ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
    setHalus(false);
  }

  /** Ketukan (bukan geseran) memindahkan titik itu ke tengah kotak. */
  function saatLepas(e: PointerEvent<HTMLDivElement>) {
    const awal = tekan.current;
    tekan.current = null;
    if (!awal || awal.id !== e.pointerId || !ukuranFoto.current || !ukuranKotak) return;
    if (Math.hypot(e.clientX - awal.x, e.clientY - awal.y) > 6) return;

    const wadah = e.currentTarget.getBoundingClientRect();
    const ketuk = { x: e.clientX - wadah.x - wadah.width / 2, y: e.clientY - wadah.y - wadah.height / 2 };
    const zoom = terlaluLebar ? Math.min(maks, 1 / PORSI_AWAL) : aturan.zoom;
    setHalus(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (timerHalus.current) clearTimeout(timerHalus.current);
    timerHalus.current = setTimeout(() => setHalus(false), DURASI_HALUS + 50);
    onAturan(pusatkan(ketuk, aturan, zoom, ukuranFoto.current, ukuranKotak));
  }

  const simpanKotak = (_: unknown, area: { x: number; y: number; width: number }) =>
    onKotak({ x: area.x, y: area.y, sisi: area.width });

  return (
    <div className="mx-auto max-w-[860px]">
      {/* di paling atas: setelah gagal, halaman digulir ke awal langkah ini */}
      {galat && (
        <p role="alert" className="mb-8 flex items-center gap-2 rounded-2xl bg-rose px-4 py-3 text-sm text-ink">
          <IconInfo className="shrink-0" />
          {galat}
        </p>
      )}
      <Reveal>
        <Eyebrow>Langkah 2 dari 4</Eyebrow>
        <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-ink">
          Letakkan SATU jerawat di tengah kotak. Sisakan sedikit kulit di sekitarnya (kotak kira-kira 1,5x ukuran
          jerawat).
        </p>
        <p className="mt-3 max-w-[640px] leading-relaxed text-muted">
          <strong className="font-medium text-ink">Ketuk jerawatnya</strong> dan kotak langsung berpusat di situ. Ketuk
          sekali lagi setelah diperbesar supaya lebih tepat.
        </p>
      </Reveal>
      <Reveal delay={100} className="mt-7">
        <ContohKotak />
      </Reveal>

      {/* Tanpa Reveal: animasi skala membuat react-easy-crop salah mengukur wadahnya.
          data-lenis-prevent: roda mouse di area ini untuk zoom, bukan menggulir halaman. */}
      <div
        data-lenis-prevent
        onPointerDown={saatTekan}
        onPointerUp={saatLepas}
        onPointerCancel={() => (tekan.current = null)}
        className="relative mt-8 h-[min(64svh,560px)] min-h-[300px] w-full overflow-hidden rounded-[28px] bg-ink"
      >
        <Cropper
          image={foto.url}
          crop={aturan.crop}
          zoom={aturan.zoom}
          aspect={1}
          minZoom={1}
          maxZoom={maks}
          zoomSpeed={aturan.zoom * 0.4}
          showGrid={false}
          roundCropAreaPixels
          keyboardStep={4}
          onCropChange={(crop) => onAturan({ crop })}
          onZoomChange={(zoom) => onAturan({ zoom })}
          onCropComplete={simpanKotak}
          // ketukan mengubah letak tanpa geseran; perubahan itu hanya dilaporkan lewat onCropAreaChange
          onCropAreaChange={simpanKotak}
          setMediaSize={(u) => (ukuranFoto.current = u)}
          onCropSizeChange={setUkuranKotak}
          mediaProps={{ alt: "Foto yang diunggah" }}
          cropperProps={{ "aria-label": "Kotak crop. Geser dengan tombol panah." }}
          // will-change bawaan membuat foto buram saat diperbesar jauh
          style={{
            mediaStyle: {
              willChange: "auto",
              transition: halus ? `transform ${DURASI_HALUS}ms var(--ease-halus)` : undefined,
            },
          }}
        />
        {/* lingkaran panduan ukuran, baru berguna setelah fotonya diperbesar */}
        {ukuranKotak &&
          !terlaluLebar &&
          [PORSI_BENJOLAN, PORSI_KOMEDO].map((porsi) => (
            <div
              key={porsi}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span
                className="shrink-0 rounded-full border-[1.5px] border-dashed border-white"
                style={{ width: ukuranKotak.width * porsi, height: ukuranKotak.width * porsi }}
              />
            </div>
          ))}
      </div>

      <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex flex-1 items-center gap-4 text-sm text-ink sm:max-w-[440px]">
          <span className="shrink-0">Perbesar</span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={geser}
            disabled={maks <= 1}
            onChange={(e) => onAturan(ubahZoom(aturan, maks ** (Number(e.target.value) / 100)))}
            aria-valuetext={`${aturan.zoom.toFixed(1).replace(".", ",")} kali`}
            className="h-8 w-full cursor-pointer accent-ink"
          />
        </label>
        {kotak && (
          <span className="font-mono text-xs text-muted">
            Kotak {Math.round(kotak.sisi)} × {Math.round(kotak.sisi)} piksel
          </span>
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted">
        <IconInfo className="mt-0.5 shrink-0" />
        {terlaluLebar
          ? "Kotaknya masih mencakup sebagian besar foto. Ketuk jerawat yang ingin diperiksa."
          : "Atur “Perbesar” sampai benjolan mengisi lingkaran besar. Untuk komedo, titik hitamnya cukup sebesar lingkaran kecil."}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <PillButton onClick={onAnalisis} disabled={!kotak} className="w-full sm:w-auto sm:min-w-[260px]">
          Cek jerawat
        </PillButton>
        <PillButton varian="terang" onClick={onGanti} icon={<IconRefresh />} className="w-full sm:w-auto">
          Ganti foto
        </PillButton>
      </div>
      {demo && (
        <p className="mt-5 text-xs text-muted">Mode demo: server belum terhubung, jadi hasilnya masih acak.</p>
      )}
    </div>
  );
}
