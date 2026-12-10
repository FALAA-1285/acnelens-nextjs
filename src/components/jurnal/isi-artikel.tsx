import Image from "next/image";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { idBagian, type Blok } from "@/lib/jurnal";

type Subjudul = Extract<Blok, { t: "h2" }>;

function judulBagian(b: Subjudul) {
  return `${b.teks} ${b.miring}`.trim();
}

/** Daftar isi dari semua subjudul h2. Tidak ditampilkan bila subjudulnya sedikit. */
export function DaftarIsi({ isi }: { isi: Blok[] }) {
  const bagian = isi.filter((b): b is Subjudul => b.t === "h2");
  if (bagian.length < 4) return null;
  return (
    <Reveal as="nav" aria-labelledby="judul-daftar-isi" className="mb-16 border-y border-ink/10 py-8">
      <h2 id="judul-daftar-isi" className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
        Daftar isi
      </h2>
      <ol className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
        {bagian.map((b, i) => (
          <li key={i} className="grid grid-cols-[32px_minmax(0,1fr)] items-baseline text-[15px] leading-snug">
            <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            <a href={`#${idBagian(i)}`} className="link-garis justify-self-start text-ink">
              {judulBagian(b)}
            </a>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/** Merender blok isi artikel dengan tipografi bergaya editorial. */
export function IsiArtikel({ isi }: { isi: Blok[] }) {
  let nomorParagraf = 0;
  let nomorBagian = 0;
  return (
    <>
      {isi.map((b, i) => {
        switch (b.t) {
          case "p": {
            const pertama = nomorParagraf++ === 0;
            return (
              <Reveal
                key={i}
                as="p"
                className={`mb-7 text-[18px] leading-[1.75] text-body ${
                  pertama
                    ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-[72px] first-letter:leading-[0.8] first-letter:text-ink first-letter:italic"
                    : ""
                }`}
              >
                {b.teks}
              </Reveal>
            );
          }
          case "h2":
            return (
              <Reveal
                key={i}
                as="h2"
                id={idBagian(nomorBagian++)}
                className="mt-24 mb-14 scroll-mt-28 text-[clamp(40px,5.2vw,68px)] leading-[0.95] font-normal tracking-[-0.03em] text-ink"
              >
                {b.teks} {b.miring && <em className="serif-em">{b.miring}</em>}
              </Reveal>
            );
          case "h3":
            return (
              <Reveal
                key={i}
                as="h3"
                className="mt-12 mb-5 text-[26px] leading-tight font-normal tracking-[-0.02em] text-ink"
              >
                {b.teks}
              </Reveal>
            );
          case "gambar":
            return (
              <figure key={i} className="my-20 -mx-5 sm:-mx-10 lg:-mx-28">
                <Reveal varian="buka" className="relative aspect-[16/10] overflow-hidden bg-[#f0ebe5]">
                  <Parallax speed={0.08} className="absolute -inset-y-[10%] inset-x-0">
                    <Image src={b.src} alt="" fill sizes="(max-width: 1024px) 100vw, 1100px" decoding="async" className="object-cover" />
                  </Parallax>
                </Reveal>
                {b.keterangan && (
                  <figcaption className="mt-4 px-5 text-sm text-muted sm:px-10 lg:px-28">{b.keterangan}</figcaption>
                )}
              </figure>
            );
          case "kutipan":
            return (
              <Reveal key={i} as="blockquote" className="my-16 border-l border-ink/20 pl-7 sm:pl-10">
                <p className="serif-em text-[clamp(28px,3.4vw,40px)] leading-[1.15] text-ink">“{b.teks}”</p>
              </Reveal>
            );
          case "daftar":
            return (
              <Reveal key={i} as="ol" className="mb-8 flex flex-col border-t border-ink/10">
                {b.isi.map((item, j) => (
                  <li
                    key={j}
                    className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 border-b border-ink/10 py-5 text-[17px] leading-relaxed text-ink"
                  >
                    <span className="font-mono text-xs text-muted">{String(j + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </Reveal>
            );
          case "tabel":
            return (
              <Reveal key={i} as="figure" className="my-12">
                {b.judul && <figcaption className="mb-4 text-sm font-medium text-ink">{b.judul}</figcaption>}
                {/* tabel lebar bisa digeser ke samping di layar kecil */}
                <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label={b.judul ?? "Tabel"}>
                  <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-snug">
                    <thead>
                      <tr className="border-y border-ink/20">
                        {b.kolom.map((k, j) => (
                          <th key={j} scope="col" className="px-3 py-3 align-bottom text-xs font-semibold tracking-[0.04em] text-muted first:pl-0">
                            {k}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.baris.map((baris, j) => (
                        <tr key={j} className="border-b border-ink/10">
                          {baris.map((sel, k) =>
                            k === 0 ? (
                              <th key={k} scope="row" className="px-3 py-3 align-top font-medium text-ink first:pl-0">
                                {sel}
                              </th>
                            ) : (
                              <td key={k} className="px-3 py-3 align-top text-body">
                                {sel}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.keterangan && <p className="mt-3 text-sm leading-relaxed text-muted">{b.keterangan}</p>}
              </Reveal>
            );
        }
      })}
    </>
  );
}
