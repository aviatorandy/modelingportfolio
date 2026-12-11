import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import { bySection, filledStats, hero, model } from "@/lib/content";

const nav = [
  ["Campaigns", "#campaigns"],
  ["Editorial", "#editorial"],
  ["Digitals", "#digitals"],
  ["Contact", "#contact"],
];

function SectionTitle({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div id={id} className="mb-8 flex scroll-mt-20 items-baseline justify-between border-t border-line pt-6 md:mb-10">
      <h2 className="font-serif text-3xl md:text-4xl">{title}</h2>
      {note && <p className="text-xs uppercase tracking-[0.2em] text-muted">{note}</p>}
    </div>
  );
}

export default function Home() {
  const campaigns = bySection("campaign");
  // Brand = caption text before the first comma, in campaign order.
  const brandList = [...new Set(campaigns.map((p) => p.caption.split(",")[0].trim()))];
  const brands = brandList.length;

  return (
    <main className="mx-auto max-w-6xl px-5 md:px-10">
      <header className="sticky top-0 z-40 -mx-5 flex items-center justify-between bg-white/95 px-5 py-4 backdrop-blur md:-mx-10 md:px-10">
        <a href="#top" className="font-serif text-xl">
          {model.name}
        </a>
        <nav className="hidden gap-6 text-xs uppercase tracking-[0.2em] md:flex">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="text-muted hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="text-xs uppercase tracking-[0.2em] md:hidden">
          Contact
        </a>
      </header>

      <section id="top" className="pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="font-serif text-5xl leading-none md:text-8xl">{model.name}</h1>
        <p className="mt-4 text-sm uppercase tracking-[0.25em] text-muted">{model.tagline}</p>
        <p className="mt-2 text-sm text-muted">
          {filledStats.slice(0, 2).map((s) => s.value).join(" · ")}
        </p>
        <a href="#campaigns" className="mt-6 block max-w-3xl text-sm leading-relaxed text-ink md:text-base">
          <span className="mr-2 text-xs uppercase tracking-[0.2em] text-muted">Campaigns</span>
          {brandList.join(" · ")}
        </a>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {hero.map((p, i) => (
            <div key={p.src} className="relative aspect-[3/4] overflow-hidden bg-line/40">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority={i < 2}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
                style={{ objectPosition: p.position }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <SectionTitle id="campaigns" title="Campaigns" note={`${brands} brands`} />
        <Gallery photos={campaigns} layout="masonry" showCaptions />
      </section>

      <section className="pb-20 md:pb-28">
        <SectionTitle id="editorial" title="Editorial" />
        <Gallery photos={bySection("editorial")} layout="shoots" />
      </section>

      <section className="pb-20 md:pb-28">
        <SectionTitle id="digitals" title="Digitals" note="Unretouched" />
        <Gallery photos={bySection("digitals")} layout="grid" showCaptions />
      </section>

      <section className="pb-16">
        <SectionTitle id="contact" title="About & Contact" />
        <div className="grid gap-12 md:grid-cols-2">
          <div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm sm:grid-cols-3">
            {filledStats.map((s) => (
              <div key={s.label} className="border-b border-line pb-2">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">{s.label}</dt>
                <dd className="mt-1">{s.value}</dd>
              </div>
            ))}
            <div className="border-b border-line pb-2">
              <dt className="text-xs uppercase tracking-[0.2em] text-muted">Based in</dt>
              <dd className="mt-1">{model.location}</dd>
            </div>
          </dl>

          {model.skills && model.skills.length > 0 && (
            <dl className="mt-10 space-y-4 text-sm">
              {model.skills.map((g) => (
                <div key={g.label}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted">{g.label}</dt>
                  <dd className="mt-1 leading-relaxed">{g.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          )}
          </div>

          <div className="space-y-5 text-sm">
            {model.agency && (
              <p>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted">Agency</span>
                {model.agencyUrl ? (
                  <a href={model.agencyUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {model.agency} ↗
                  </a>
                ) : (
                  model.agency
                )}
              </p>
            )}
            <p>
              <span className="block text-xs uppercase tracking-[0.2em] text-muted">Bookings</span>
              <a href={`mailto:${model.email}`} className="font-serif text-2xl underline-offset-4 hover:underline md:text-3xl">
                {model.email}
              </a>
            </p>
            <p className="flex gap-6">
              <a href={`https://instagram.com/${model.instagram}`} className="hover:underline">
                Instagram @{model.instagram}
              </a>
              <a href={`https://www.tiktok.com/@${model.tiktok}`} className="hover:underline">
                TikTok @{model.tiktok}
              </a>
            </p>
            <Link
              href="/comp-card"
              className="inline-block border border-ink px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-ink hover:text-white"
            >
              Download comp card
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-8 text-xs text-muted">
        © {new Date().getFullYear()} {model.name}
      </footer>
    </main>
  );
}
