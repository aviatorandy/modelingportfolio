"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "./Lightbox";
import { groupByShoot, type Photo } from "@/lib/content";

type Props = { photos: Photo[]; layout: "masonry" | "shoots" | "grid"; showCaptions?: boolean };

function Thumb({ p, onOpen, sizes, caption }: { p: Photo; onOpen: () => void; sizes: string; caption: boolean }) {
  return (
    <figure className="break-inside-avoid">
      <button onClick={onOpen} className="block w-full overflow-hidden bg-line/40" aria-label={`Open ${p.caption}`}>
        {p.video ? (
          <span className="relative block">
            <video
              src={p.video}
              poster={p.src}
              width={p.width}
              height={p.height}
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
              aria-label={p.alt}
              className="h-auto w-full"
            />
            <span className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-ink">
              Video
            </span>
          </span>
        ) : (
          <Image
            src={p.src}
            alt={p.alt}
            width={p.width}
            height={p.height}
            sizes={sizes}
            className="h-auto w-full transition-opacity duration-300 hover:opacity-90"
          />
        )}
      </button>
      {caption && (
        <figcaption className="mt-2 text-xs tracking-wide text-muted">
          {p.link ? (
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ink hover:underline">
              {p.caption}
            </a>
          ) : (
            p.caption
          )}
        </figcaption>
      )}
    </figure>
  );
}

export default function Gallery({ photos, layout, showCaptions = false }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const open = (p: Photo) => setIndex(photos.indexOf(p));

  let body: React.ReactNode;
  if (layout === "masonry") {
    body = (
      <div className="columns-2 gap-3 space-y-6 md:columns-3 md:gap-5">
        {photos.map((p) => (
          <Thumb key={p.src} p={p} onOpen={() => open(p)} sizes="(min-width: 768px) 33vw, 50vw" caption={showCaptions} />
        ))}
      </div>
    );
  } else if (layout === "shoots") {
    body = (
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {groupByShoot(photos).map((g) => (
          <div key={g.shoot}>
            <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">
              {g.link ? (
                <a href={g.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ink hover:underline">
                  {g.shoot} ↗
                </a>
              ) : (
                g.shoot
              )}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {g.photos.map((p) => (
                <Thumb key={p.src} p={p} onOpen={() => open(p)} sizes="(min-width: 768px) 25vw, 50vw" caption={false} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  } else {
    body = (
      <div className={`grid grid-cols-2 gap-3 md:gap-5 ${gridCols(photos.length)}`}>
        {photos.map((p, i) => (
          // Odd count on a 2-column phone grid: let the first photo span the row so none is orphaned.
          <div key={p.src} className={photos.length % 2 === 1 && i === 0 ? "col-span-2 md:col-span-1" : undefined}>
            <Thumb p={p} onOpen={() => open(p)} sizes="(min-width: 768px) 25vw, 50vw" caption={showCaptions} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      {body}
      <Lightbox photos={photos} index={index} onChange={setIndex} />
    </>
  );
}

// Desktop columns that divide the count evenly, so no row is left with a single photo.
function gridCols(n: number) {
  if (n === 5) return "md:grid-cols-5";
  if (n === 3 || n === 6) return "md:grid-cols-3";
  return "md:grid-cols-4";
}
