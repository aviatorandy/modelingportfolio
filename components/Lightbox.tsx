"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { Photo } from "@/lib/content";

type Props = { photos: Photo[]; index: number | null; onChange: (i: number | null) => void };

export default function Lightbox({ photos, index, onChange }: Props) {
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const count = photos.length;

  const go = useCallback(
    (step: number) => index !== null && onChange((index + step + count) % count),
    [index, count, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go, onChange]);

  if (index === null) return null;
  const p = photos[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={p.caption}
      className="fixed inset-0 z-50 flex flex-col bg-white"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-xs uppercase tracking-[0.2em] text-muted">
        <span>
          {index + 1} / {count}
        </span>
        <button onClick={() => onChange(null)} className="p-2 -m-2 text-ink" aria-label="Close">
          Close
        </button>
      </div>

      <div className="relative flex-1" onClick={() => onChange(null)}>
        {p.video ? (
          <video
            key={p.video}
            src={p.video}
            poster={p.src}
            controls
            autoPlay
            playsInline
            aria-label={p.alt}
            className="absolute inset-0 h-full w-full object-contain px-2 md:px-20"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            fill
            sizes="100vw"
            priority
            className="object-contain px-2 md:px-20"
            onClick={(e) => e.stopPropagation()}
          />
        )}
        {count > 1 && (
          <>
            <button
              aria-label="Previous"
              onClick={(e) => (e.stopPropagation(), go(-1))}
              className="absolute left-0 top-0 hidden h-full w-20 items-center justify-center text-2xl text-muted hover:text-ink md:flex"
            >
              ‹
            </button>
            <button
              aria-label="Next"
              onClick={(e) => (e.stopPropagation(), go(1))}
              className="absolute right-0 top-0 hidden h-full w-20 items-center justify-center text-2xl text-muted hover:text-ink md:flex"
            >
              ›
            </button>
          </>
        )}
      </div>

      <p className="px-5 py-4 text-center text-sm">
        {p.link ? (
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {p.caption}
          </a>
        ) : (
          p.caption
        )}
      </p>
    </div>
  );
}
