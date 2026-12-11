import data from "@/content/portfolio.json";

export type Section = "campaign" | "editorial" | "digitals";

export type Photo = {
  src: string;
  width: number;
  height: number;
  section: Section;
  caption: string;
  alt: string;
  order: number;
  shoot?: string;
  /** Optional video path. `src` is then the cover frame. */
  video?: string;
  /** Optional credit link (brand or photographer page). */
  link?: string;
};

export type Stat = { label: string; value: string | null };

export const model = data.model as {
  name: string;
  tagline: string;
  location: string;
  email: string;
  instagram: string;
  tiktok: string;
  agency: string | null;
  agencyUrl?: string;
  stats: Stat[];
  skills?: { label: string; items: string[] }[];
};

export const photos = (data.images as Photo[]).slice().sort((a, b) => a.order - b.order);

export const bySection = (section: Section) => photos.filter((p) => p.section === section);

export const photo = (src: string) => {
  const p = photos.find((x) => x.src === src);
  if (!p) throw new Error(`portfolio.json: ${src} is not listed under "images"`);
  return p;
};

export const hero = (data.hero as { src: string; position?: string }[]).map((h) => ({
  ...photo(h.src),
  position: h.position ?? "50% 50%",
}));

export const compCard = {
  headshot: photo(data.compCard.headshot),
  images: data.compCard.images.map(photo),
};

/** Stats with a value, so empty placeholders never show on the site. */
export const filledStats = model.stats.filter((s): s is { label: string; value: string } => !!s.value);

/** Group photos by `shoot`, keeping the order they appear in. */
export function groupByShoot(list: Photo[]) {
  const groups: { shoot: string; link?: string; photos: Photo[] }[] = [];
  for (const p of list) {
    const name = p.shoot ?? p.caption;
    const g = groups.find((x) => x.shoot === name);
    g ? g.photos.push(p) : groups.push({ shoot: name, link: p.link, photos: [p] });
  }
  return groups;
}
