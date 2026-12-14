# MBA My Account wireframes

Greyscale, mobile-first wireframes for the Monterey Bay Aquarium logged-in My Account (MVP launch end of February 2027). Built on the Cogapp wireframe starter (Next.js 16, React 19, TypeScript, Tailwind CSS 4).

## What's here

- `/account-home`, `/account-membership`, `/account-visits`, `/account-events`, `/account-profile`: the logged-in My Account
- `/open-questions`: assumptions taken and inconsistencies between requirement sources
- `/feature-status`: every section with its MVP / post-MVP scope
- `/main-site`: stand-in for the main website, so exits from My Account are visible

Wireframe controls in the top bar:

- **Viewing as**: switches between 7 test accounts (`?persona=`), from non-member ticket buyer to lapsed member and non-member donor. Mock data lives in `src/lib/account.ts`.
- **Nav: bottom tabs / top tabs**: two mobile navigation options (`?variation=`)
- **Scope**: overlays MVP / post-MVP annotations (`src/lib/scope.ts`)

## Deploying to Vercel with a password

1. Push this folder to a new private GitHub repo.
2. In Vercel, import the repo (no build settings needed).
3. In Project Settings > Environment Variables, add:
   - `WIREFRAME_PASSWORD`: the password reviewers will type
   - `WIREFRAME_SECRET`: a random string, for example from `openssl rand -base64 32`
   - `WIREFRAME_ALLOWED_IPS` (optional): IPs that skip the password
4. Redeploy. Every page then asks for the password (this works on the Hobby plan).

---

Template notes follow.

## Quick start

```bash
# Clone and install
git clone https://github.com/CogappLabs/wireframe-starter.git my-wireframes
cd my-wireframes
npm install

# Run locally (no auth required)
npm run dev
```

## Adding a wireframe page

1. Register the page in `src/lib/data.ts`
2. Add scope entries in `src/lib/scope.ts`
3. Create `src/app/(wireframes)/<id>/page.tsx`

The index, top bar, footer, and sitemap all update automatically.

## Features

- **Scope overlay** — toggle MVP/post-MVP annotations with notes and issue tracker links
- **Review status** — WIP, Review, With client, Approved badges per page
- **Variations** — URL-param layout switching for comparing design alternatives
- **String externalisation** — all copy in `strings/en.json`
- **Sitemap** — auto-generated from the navigation tree
- **Password auth** — optional, with IP bypass for office networks
- **Vercel deployment** — zero config

## Components

All exported from `@/components/wireframe`:

| Component | Purpose |
|---|---|
| `Container` | Width-constrained wrapper (xs/sm/md/lg/xl/full) |
| `WireframeSection` | Section wrapper with scope overlay |
| `ScopeMark` | Sub-component scope annotation |
| `ImagePlaceholder` | Grey box placeholder for images |
| `SectionLabel` | Uppercase mono kicker label |
| `LinkCard` | Clickable navigation card |
| `StatCard` | Big number + label |
| `CategoryBadge` | Inline category tag |
| `VariationToggle` | URL-param layout switcher |

## Auth (optional)

Set these environment variables in Vercel:

| Variable | Purpose |
|---|---|
| `WIREFRAME_PASSWORD` | Shared preview password |
| `WIREFRAME_SECRET` | Signs the session cookie |
| `WIREFRAME_ALLOWED_IPS` | Comma-separated IPs that bypass auth |

No env vars = no auth (local dev).

## Commands

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run lint       # Biome check
npm run lint:fix   # Biome auto-fix
npm run typecheck  # TypeScript type check
```

## Tools

- **Linter:** Biome v2
- **Pre-commit:** Lefthook
- **Deployment:** Vercel
