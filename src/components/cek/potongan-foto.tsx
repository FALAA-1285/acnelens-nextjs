import Image from "next/image";
import type { Kotak } from "@/lib/predict";
import type { Foto } from "./cek-kulit";

/**
 * Menampilkan hanya bagian foto di dalam kotak crop. Fotonya tidak dipotong di
 * browser: gambar utuh digeser dan diperbesar dengan CSS di dalam bingkai persegi.
 */
export function PotonganFoto({ foto, kotak, alt, className = "" }: { foto: Foto; kotak: Kotak; alt: string; className?: string }) {
  const persen = (n: number) => `${(n / kotak.sisi) * 100}%`;
  return (
    <div className={`relative aspect-square overflow-hidden bg-blush ${className}`}>
      <div
        className="absolute"
        style={{ width: persen(foto.lebar), height: persen(foto.tinggi), left: persen(-kotak.x), top: persen(-kotak.y) }}
      >
        <Image src={foto.url} alt={alt} fill unoptimized />
      </div>
    </div>
  );
}
