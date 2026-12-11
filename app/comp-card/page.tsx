import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrintButton from "./PrintButton";
import { compCard, filledStats, model } from "@/lib/content";

export const metadata: Metadata = { title: `${model.name} | Comp Card` };

export default function CompCard() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-8 print:max-w-none print:p-0">
      <div className="no-print mb-6 flex items-center justify-between">
        <Link href="/" className="text-xs uppercase tracking-[0.2em] text-muted hover:text-ink">
          ← Portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="grid gap-4 border border-line p-4 md:grid-cols-[1fr_1.4fr] print:grid-cols-[1fr_1.4fr] print:border-0 print:p-0">
        <div className="flex flex-col">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <Image src={compCard.headshot.src} alt={compCard.headshot.alt} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <h1 className="mt-4 font-serif text-4xl leading-none">{model.name}</h1>
          <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted">{model.tagline}</p>
        </div>

        <div className="flex flex-col">
          <div className="grid flex-1 grid-cols-2 gap-4">
            {compCard.images.map((p) => (
              <div key={p.src} className="relative aspect-[3/4] overflow-hidden">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-x-4 gap-y-2 text-xs sm:grid-cols-5">
            {filledStats.map((s) => (
              <div key={s.label}>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs">
            {model.agency ? `${model.agency} · ` : ""}
            {model.email} · @{model.instagram}
          </p>
        </div>
      </article>
    </main>
  );
}
