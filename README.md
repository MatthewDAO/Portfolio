# matthew / notebook

Personal site and public progress log. Next.js (App Router) + Tailwind v4 + MDX, deployed on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # also checks every content link
npm run lint && npm run typecheck
```

## Adding content (no component changes needed)

| What | Where |
| --- | --- |
| Log entry | Copy `content/log/_TEMPLATE.mdx` to `content/log/YYYY-MM-DD-short-title.mdx`, fill in the frontmatter, remove `draft: true` |
| Venture page | `content/work/<slug>.mdx` |
| Now page | `content/now.json` |
| Skills and their evidence | `content/skills.json` (each skill points at a log entry or venture) |
| About timeline | `content/timeline.json` |
| Site name, description, socials | `content/site.json` |

Rules the build enforces: frontmatter must match `lib/schema.ts`, and every venture, skill or evidence link must exist. Entries with `placeholder: true` show a "sample" badge and are left out of the sitemap and RSS. `draft: true` hides an entry in production.

## Design tokens

All colours live as CSS variables in `app/globals.css` (light on `:root`, dark on `.dark`) and are exposed to Tailwind as `bg-bg`, `text-ink`, `text-body`, `text-muted`, `bg-card`, `text-link`, `text-win`, `text-lesson`, `text-failure`, `bg-hl` and so on. Motion utilities: `rise`, `lift`, `hl`, `card`, `card-shadow`. All motion turns off under `prefers-reduced-motion`.

## Contact form

`/contact` posts through a server action to [Resend](https://resend.com). Copy `.env.example` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in Vercel. Your email address lives only in that environment variable, so it never appears in the page. Until both are set, the form shows a friendly "not connected yet" message.

## Deploy

Import the repo in Vercel (framework preset Next.js, no build settings to change). Set `NEXT_PUBLIC_SITE_URL` to the final domain once you have one; until then the Vercel production URL is used for canonical links, the sitemap and RSS.
