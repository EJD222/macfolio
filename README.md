# macfolio

EL-J Diaz's portfolio, laid out as a macOS-style desktop. Next.js App Router,
TypeScript, Tailwind v4, shadcn/ui (Base UI), Motion and Zustand. No database.

```bash
npm install
npm run dev
```

## Screens

| URL | Screen |
| --- | --- |
| `/` | Intro folders and lock screen on a first visit, then the desktop |
| `/work`, `/work/ai` | Work, in a Finder window |
| `/work/<slug>` | Project case study |
| `/designs`, `/designs/<category>` | Design archive |
| `/design/<slug>` | Photo viewer, single image or UI/UX case study |
| `/about`, `/about/experience`, `/about/skills` | Notes |
| `/resume` | Résumé in Preview |
| `/contact`, `/messages` | Mail and Messages |

The `ejd` menu locks the screen or replays the intro.

## Filling in placeholders

Text in `[square brackets]` is a placeholder.

- `src/lib/site.ts`: LinkedIn, GitHub and Behance links; résumé path (add `public/resume.pdf`).
- `src/data/projects.ts` and `src/data/designs.ts`: projects, designs and their links.
- `src/app/about/experience/page.tsx`: experience entries.
- `src/app/work/[slug]/page.tsx` and `src/app/design/[slug]/page.tsx`: role, platform, team, contributions.

Screenshots, the demo video, design images, the photo widget, the music player,
the weather and the contribution graph are drawn placeholders.

## Contact form

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` (and `CONTACT_FROM`
once a domain is verified in Resend). Without a key nothing is sent and the form
tells the visitor to use "Open in mail app". The form has no rate limit; add one
before relying on it in public.

## Deploying

See [DEPLOYMENT.md](DEPLOYMENT.md).
