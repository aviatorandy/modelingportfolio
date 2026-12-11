# Andy Chang | Model Portfolio

Live: https://andychang-modelingportfolio.vercel.app

Next.js (App Router) + Tailwind. Every photo, caption and stat lives in `content/portfolio.json`. No component edits are needed to change content.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The printable comp card is at `/comp-card`.

## Add a shoot

1. Resize photos to about 2000px on the long side (JPEG, quality ~85) and drop them in `public/photos/<section>/`, where section is `campaign`, `editorial` or `digitals`.
2. Add one entry per photo to `images` in `content/portfolio.json`:

```json
{
  "src": "/photos/campaign/brand-shot.jpg",
  "width": 1600,
  "height": 2000,
  "section": "campaign",
  "caption": "Brand, campaign name",
  "alt": "Andy in a navy jacket on a city street",
  "order": 130,
  "shoot": "Optional shoot name (editorial groups by this)"
}
```

- `width`/`height`: the file's real pixel size (prevents layout shift).
- `order`: lower shows first within its section.
- Campaigns: the text before the comma in `caption` is counted as the brand.
- Editorial: keep at most 2 photos per `shoot`.
- Credit link: add `"link": "https://instagram.com/handle"` to make the shoot label and caption clickable.
- Video: put the .mp4 in `public/video/`, add `"video": "/video/name.mp4"` to the entry, and set `src` to a still frame used as the cover. Keep clips short (under ~5MB).

To change the hero or comp card images, edit `hero` and `compCard` in the same file. Stats set to `null` are hidden. Skills live under `model.skills`.

3. Commit and push. Vercel redeploys automatically.

## Deploy to Vercel

1. Go to vercel.com/new and import `aviatorandy/modelingportfolio`.
2. Keep the defaults (Framework: Next.js). Click Deploy.
3. Every push to `main` deploys to production. Other branches get preview URLs.

## Connect a custom domain

1. Vercel project > Settings > Domains > Add, then enter the domain (for example `andychang.com`).
2. At your registrar, add the DNS records Vercel shows: usually an `A` record for the root pointing to `76.76.21.21` and a `CNAME` for `www` pointing to `cname.vercel-dns.com`.
3. Wait for the check to turn green (minutes to a few hours). HTTPS is automatic.
4. Optional: set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` under Settings > Environment Variables so share previews use the custom domain, then redeploy.
