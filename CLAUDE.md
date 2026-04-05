# strapi-cms — Project Briefing for Claude

> Load this file at session start. Do NOT re-explore the codebase to rediscover architecture — read this file instead.

---

## Architecture Overview

**Monorepo** at `/Users/chenrobert/Documents/code_life/strapi-cms`

```
strapi-cms/
├── ecommerce-backend/   # Strapi v5 (Node 20, TypeScript)
└── merchant-frontend/   # Next.js 15 App Router (TypeScript, Tailwind)
```

**Strapi runs on** `http://localhost:1337`
**Next.js runs on** `http://localhost:3000`

---

## Strapi Backend (`ecommerce-backend/`)

### Content Types (`src/api/`)
| API slug | Purpose |
|---|---|
| `material` | Section templates (Navbar, Hero, Features, …) — seeded on bootstrap |
| `merchant` | Merchant accounts |
| `merchant-site` | Each merchant's website (has `blocks[]` → sections) |
| `merchant-page` | Additional pages per site (multi-page support) |
| `page` | Static CMS pages |
| `article`, `author`, `category`, `about`, `global` | Blog/CMS content |

### Key Files
- `src/index.ts` — bootstrap seeds 14 default `material` records (Navbar → Footer)
- `src/api/merchant/controllers/merchant.ts` — all merchant CRUD including page management
- `src/api/merchant/routes/provision.ts` — custom routes with `auth: false` + manual JWT via `getUserFromJwt()`

### Auth Pattern
Merchant routes use `auth: false` in route config + manual JWT verification:
```ts
async function getUserFromJwt(ctx) { ... } // extracts Bearer token, verifies via strapi.service('plugin::users-permissions.jwt')
```
Do NOT use Strapi's permission panel for these routes.

---

## Next.js Frontend (`merchant-frontend/`)

### Key Directories
```
src/
├── app/                    # App Router pages
├── actions/                # Server Actions (auth.ts, site.ts, upload.ts)
├── components/
│   ├── sections/           # Section renderers (one per template category)
│   ├── forms/              # Section editor forms (one per template category)
│   └── merchant/           # SiteEditor, dashboard UI
└── lib/
    ├── strapi.ts           # API client + types (BlockData, MerchantData, etc.)
    ├── templateRegistry.ts # Template metadata (label, color, defaultContent, section, group)
    └── auth.ts             # JWT helpers
```

### Adding a New Section Template — Checklist
When adding a new template (e.g. `Foo`):
1. **Backend** `ecommerce-backend/src/index.ts` — add to `DEFAULT_MATERIALS`
2. **Registry** `merchant-frontend/src/lib/templateRegistry.ts` — add metadata + `defaultContent`
3. **Form** `merchant-frontend/src/components/forms/FooForm.tsx` — edit form
4. **Form index** `merchant-frontend/src/components/forms/index.ts` — register in `templateFormMap`
5. **Renderer** `merchant-frontend/src/components/sections/FooRenderer.tsx` — display component
6. **SectionRenderer** `merchant-frontend/src/components/sections/SectionRenderer.tsx` — register in `rendererMap`

### Template Categories (16 total)
`Navbar` · `Hero` · `HeroVideo` · `Features` · `ProductGrid` · `Gallery` · `Testimonials` · `CTA` · `Contact` · `Banner` · `Footer` · `LogoWall` · `NumberStats` · `ImageText` · `SlideShow` · `PartnerBrand`

`ProductGrid` reuses `FeaturesForm` / `FeaturesRenderer`.

### Section Registry Groups
- **header**: Navbar (unique)
- **body**: Hero, Features, ProductGrid, Gallery, Testimonials, CTA, Contact, Banner, LogoWall, NumberStats, ImageText, SlideShow
- **footer**: Footer (unique)

### Server Actions Config
`next.config.ts` has `serverActions.bodySizeLimit: '20mb'` (needed for image uploads).

### Image / Video Uploads
- `shared.tsx` exports `ImageUploader` component with `acceptVideo` prop
- `isVideo()` helper in `shared.tsx`, `isVideoUrl()` in `strapi.ts`
- Images/videos stored in Strapi media library at `http://localhost:1337`
- `next.config.ts` allows `remotePatterns` for `localhost:1337`

---

## Common Patterns

### Strapi Document API (v5)
```ts
// find
strapi.documents('api::material.material').findFirst({ filters: {...}, status: 'published' })
// create + publish
const doc = await strapi.documents(...).create({ data: {...} })
await strapi.documents(...).publish({ documentId: doc.documentId })
```

### Fetching from Frontend
All Strapi calls go through `src/lib/strapi.ts` helpers (not raw fetch in components).

### CSS Grid vs Flexbox
Use CSS Grid for multi-column card layouts (avoids wrap bugs with `flex basis`).

---

## What NOT to Re-explore Each Session

- Do NOT re-read all form files to understand the pattern — they all follow the same shape
- Do NOT re-read `templateRegistry.ts` to find categories — the table above is authoritative
- Do NOT re-read `SectionRenderer.tsx` or `forms/index.ts` to know the registration pattern — checklist above covers it
- Do NOT re-examine Strapi content type schemas unless making schema changes

---

## Cost-Efficient Workflow

### Use Gemini CLI for Read-Heavy Tasks
```bash
# Install once
npm install -g @google/gemini-cli

# Good candidates for Gemini:
gemini "read merchant-frontend/src/components/forms/HeroForm.tsx and explain the field structure"
gemini "search for all usages of isVideoUrl in merchant-frontend/src"
gemini "what props does ImageUploader accept? read shared.tsx"
gemini "check if there are TypeScript errors in SlideShowForm.tsx"
```

**Route to Gemini when:**
- Reading files to understand existing code
- Searching for where something is used
- Explaining what a component does
- Checking TypeScript types without changing anything
- Formatting / linting questions

**Keep in Claude when:**
- Writing or editing code
- Debugging runtime errors
- Architectural decisions
- Multi-file coordinated changes

### Use Subagents Strategically
```
# Codebase exploration (protects main context)
subagent_type: Explore  →  "find all files that import ImageUploader"

# Architecture planning (before big features)
subagent_type: Plan  →  "design multi-tenant page routing for merchant-frontend"

# General research (parallel tasks)
subagent_type: general-purpose  →  isolated research tasks
```

**Do NOT spawn subagents for:** simple single-file edits, reading 1-2 known files, grep searches you can do with Grep tool directly.

---

## Environment & Run Commands
```bash
# Backend
cd ecommerce-backend && npm run develop

# Frontend  
cd merchant-frontend && npm run dev

# Type-check frontend
cd merchant-frontend && npx tsc --noEmit
```
