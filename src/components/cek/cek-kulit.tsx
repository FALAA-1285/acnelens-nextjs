"use client";

import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { Baris, Reveal } from "@/components/motion/reveal";
import { FooterSitus } from "@/components/footer-situs";
import type { AturanCrop } from "@/lib/crop";
import { GalatPrediksi, kirimFoto, type HasilPrediksi, type Kotak } from "@/lib/predict";
import { LangkahUnggah } from "./langkah-unggah";
import { LangkahPotong, SISI_MIN } from "./langkah-potong";
import { LangkahAnalisis } from "./langkah-analisis";
import { LangkahHasil } from "./langkah-hasil";
import { AlurSingkat, KelasSingkat, TipsFoto } from "./info-cek";

/** lebar & tinggi: ukuran foto asli dalam piksel, seperti yang ditampilkan browser (sudah tegak). */
export type Foto = { file: File; url: string; lebar: number; tinggi: number };

type Tahap = "unggah" | "potong" | "analisis" | "hasil";

const ATURAN_AWAL: AturanCrop = { crop: { x: 0, y: 0 }, zoom: 1 };

const LANGKAH: { id: Tahap; label: string }[] = [
  { id: "unggah", label: "Unggah foto" },
  { id: "potong", label: "Atur kotak" },
  { id: "analisis", label: "Analisis" },
  { id: "hasil", label: "Hasil" },
];

function Stepper({ tahap }: { tahap: Tahap }) {
  const aktif = LANGKAH.findIndex((l) => l.id === tahap);
  return (
    <ol className="flex items-center gap-2 sm:gap-3" aria-label="Langkah">
      {LANGKAH.map((l, i) => {
        const status = i < aktif ? "selesai" : i === aktif ? "aktif" : "nanti";
        return (
          <li key={l.id} className="flex items-center gap-2 sm:gap-3">
            <span
              aria-current={status === "aktif" ? "step" : undefined}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase transition-all duration-700 ease-halus sm:px-4 sm:py-2 ${
                status === "aktif"
                  ? "border-ink bg-ink text-white"
                  : status === "selesai"
                    ? "border-ink/40 text-ink"
                    : "border-ink/15 text-muted"
              }`}
            >
              <span className="font-mono">0{i + 1}</span>
              <span className={status === "aktif" ? "" : "hidden sm:inline"}>{l.label}</span>
            </span>
            {i < LANGKAH.length - 1 && (
              <span
                aria-hidden="true"
                className={`h-px w-2 transition-colors duration-700 sm:w-10 ${i < aktif ? "bg-ink" : "bg-ink/15"}`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

// [kata serif, kata kapital, deskripsi] — gaya judul sama dengan halaman Jurnal & Tentang
const JUDUL: Record<Tahap, [string, string, string]> = {
  unggah: [
    "cek",
    "kulitmu",
    "Unggah foto kulit wajah, lalu pilih satu jerawat. AcneLens akan memperkirakan apakah itu blackhead, papula, pustula, atau kulit normal.",
  ],
  potong: [
    "atur",
    "kotaknya",
    "Sistem hanya membaca bagian di dalam kotak, jadi letak dan ukurannya sangat memengaruhi hasil.",
  ],
  analisis: [
    "sedang",
    "diperiksa",
    "Bagian yang kamu pilih sedang dibaca tahap demi tahap. Biasanya hanya butuh beberapa detik.",
  ],
  hasil: [
    "hasil",
    "pengecekan",
    "Ini perkiraan AcneLens untuk bagian yang kamu pilih, lengkap dengan saran yang bisa kamu lakukan.",
  ],
};

/** `demo` ditentukan di server (lib/backend.ts): true = backend belum diatur, hasil acak. */
export function CekKulit({ demo }: { demo: boolean }) {
  const [tahap, setTahap] = useState<Tahap>("unggah");
  const [foto, setFoto] = useState<Foto | null>(null);
  const [aturan, setAturan] = useState<AturanCrop>(ATURAN_AWAL);
  const [kotak, setKotak] = useState<Kotak | null>(null);
  const [hasil, setHasil] = useState<HasilPrediksi | null>(null);
  const [selesai, setSelesai] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);

  const kontrol = useRef<AbortController | null>(null);
  const urlFoto = useRef<string | null>(null);
  const pilihanKe = useRef(0);
  const konten = useRef<HTMLDivElement>(null);
  const timerHasil = useRef<ReturnType<typeof setTimeout> | null>(null);

  // hapus object URL foto saat halaman ditinggalkan
  useEffect(() => {
    return () => {
      kontrol.current?.abort();
      if (timerHasil.current) clearTimeout(timerHasil.current);
      if (urlFoto.current) URL.revokeObjectURL(urlFoto.current);
    };
  }, []);

  function pindah(t: Tahap) {
    setTahap(t);
    // gulir ke awal konten (di bawah banner), bukan ke paling atas
    const el = konten.current;
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > y || t !== "unggah") window.scrollTo({ top: y, behavior: "smooth" });
    }
  }

  async function pilihFoto(file: File) {
    const ke = ++pilihanKe.current;
    setGalat(null);

    // buka dulu fotonya: memastikan isinya memang gambar, sekaligus membaca ukuran aslinya
    const url = URL.createObjectURL(file);
    const gambar = new window.Image();
    gambar.src = url;
    const terbuka = await gambar.decode().then(
      () => true,
      () => false,
    );
    // pengguna sudah memilih file lain selagi foto ini dibuka
    if (ke !== pilihanKe.current) {
      URL.revokeObjectURL(url);
      return;
    }

    const { naturalWidth: lebar, naturalHeight: tinggi } = gambar;
    if (!terbuka || Math.min(lebar, tinggi) < SISI_MIN) {
      URL.revokeObjectURL(url);
      setGalat(
        terbuka
          ? `Foto terlalu kecil. Ukuran minimalnya ${SISI_MIN} × ${SISI_MIN} piksel.`
          : "File ini tidak bisa dibuka sebagai gambar. Coba foto lain.",
      );
      return;
    }

    if (urlFoto.current) URL.revokeObjectURL(urlFoto.current);
    urlFoto.current = url;
    setFoto({ file, url, lebar, tinggi });
    setAturan(ATURAN_AWAL);
    setKotak(null);
    pindah("potong");
  }

  function hapusFoto() {
    if (urlFoto.current) URL.revokeObjectURL(urlFoto.current);
    urlFoto.current = null;
    setFoto(null);
  }

  async function analisis() {
    if (!foto || !kotak) return;

    const ctrl = new AbortController();
    kontrol.current = ctrl;
    setSelesai(false);
    setGalat(null);
    pindah("analisis");

    try {
      const res = await kirimFoto(foto.file, kotak, { demo, signal: ctrl.signal });
      setHasil(res);
      setSelesai(true);
      // beri jeda sebentar supaya semua tahap terlihat selesai
      timerHasil.current = setTimeout(() => pindah("hasil"), 700);
    } catch (err) {
      if (ctrl.signal.aborted) return;
      console.error(err);
      // GalatPrediksi membawa pesan dari server yang aman ditampilkan;
      // fetch melempar TypeError bila jaringan gagal
      setGalat(
        err instanceof GalatPrediksi
          ? err.message
          : err instanceof TypeError
            ? "Gagal menghubungi server. Periksa koneksi lalu coba lagi."
            : "Terjadi kesalahan yang tidak terduga. Coba lagi beberapa saat lagi.",
      );
      pindah("potong");
    }
  }

  function batal() {
    kontrol.current?.abort();
    if (timerHasil.current) clearTimeout(timerHasil.current);
    pindah("potong");
  }

  /** Kembali ke kotak dengan foto, letak, dan zoom yang sama. */
  function aturUlang() {
    setHasil(null);
    setGalat(null);
    pindah("potong");
  }

  function ulang() {
    hapusFoto();
    setHasil(null);
    setGalat(null);
    pindah("unggah");
  }

  const [serif, kapital, deskripsi] = JUDUL[tahap];

  return (
    <>
      <SiteHeader aktif="cek" />

      <main className="overflow-x-clip">
        {/* ---------- Pembuka: judul besar di tengah ---------- */}
        <section className="relative mx-auto max-w-[1280px] px-5 pt-24 text-center sm:px-6 sm:pt-32">
          {/* key = tahap, supaya animasi judul diputar ulang setiap ganti langkah */}
          <Reveal
            key={tahap}
            as="h1"
            varian="lines"
            className="text-[clamp(52px,9vw,128px)] leading-[0.82] font-normal tracking-[-0.04em] text-ink"
          >
            <Baris>
              <span className="serif-em text-[1.25em]">{serif}</span>
            </Baris>
            <Baris>
              <span className="uppercase">{kapital}</span>
            </Baris>
          </Reveal>
          <Reveal key={`d-${tahap}`} delay={250} className="mx-auto mt-8 max-w-[520px]">
            <p className="leading-relaxed text-muted">{deskripsi}</p>
          </Reveal>
          <Reveal delay={350} className="mt-10 flex justify-center">
            <Stepper tahap={tahap} />
          </Reveal>

          {/* Garis lengkung dekoratif, sama seperti halaman Jurnal */}
          <Reveal varian="fade" className="pointer-events-none absolute top-[14%] -right-[6%] hidden w-[38%] lg:block">
            <svg viewBox="0 0 600 300" fill="none" className="garis-anim h-auto w-full text-ink/60" aria-hidden="true">
              <path
                pathLength={1}
                d="M10 40 C 180 -10, 420 10, 520 120 C 600 210, 560 290, 470 296"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </Reveal>
        </section>

        <div ref={konten} className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-16 pb-8 sm:px-6 sm:pt-24">
          {tahap === "unggah" && (
            <LangkahUnggah
              demo={demo}
              galat={galat}
              onPilih={pilihFoto}
              onGalat={setGalat}
            />
          )}

          {tahap === "potong" && foto && (
            <LangkahPotong
              demo={demo}
              foto={foto}
              aturan={aturan}
              kotak={kotak}
              galat={galat}
              onAturan={(ubah) => setAturan((a) => ({ ...a, ...ubah }))}
              onKotak={setKotak}
              onGanti={ulang}
              onAnalisis={analisis}
            />
          )}

          {tahap === "analisis" && foto && kotak && (
            <LangkahAnalisis foto={foto} kotak={kotak} selesai={selesai} onBatal={batal} />
          )}

          {tahap === "hasil" && foto && kotak && hasil && (
            <LangkahHasil
              demo={demo}
              foto={foto}
              kotak={kotak}
              hasil={hasil}
              onAturUlang={aturUlang}
              onUlang={ulang}
            />
          )}
        </div>

        {/* Bacaan pendukung hanya di langkah pertama */}
        {tahap === "unggah" && (
          <>
            <TipsFoto />
            <AlurSingkat />
            <KelasSingkat />
          </>
        )}
        {tahap !== "unggah" && <div className="h-24 sm:h-32" />}
      </main>

      <FooterSitus tanpaAjakan />
    </>
  );
}
