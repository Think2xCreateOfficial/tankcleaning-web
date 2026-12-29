# R.K Water Tank Cleaning — Business Website

Production-ready responsive single-page business website for **R.K Water Tank Cleaning** (Woraiyur, Trichy), engineered by **Think2xCreate**.

## Technology Stack

- **Framework:** Next.js (App Router, static export via `output: "export"`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + self-hosted `@fontsource-variable/manrope` & `@fontsource-variable/inter`
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers`)
- **Icons:** Lucide React

## Project Structure

- `src/config/business.ts` — Centralized business details, Google Maps search link, and environment-backed contact channels
- `src/data/` — Data-driven content (`services.ts`, `cleaning-process.ts`, `gallery.ts`, `faqs.ts`)
- `src/lib/` — Validation schemas (`validation.ts`), WhatsApp enquiry formatter (`whatsapp.ts`), SEO/JSON-LD (`seo.ts`)
- `src/components/sections/` — Single-page sections (`01` through `09`) + `Footer` (`10`)
- `src/components/forms/` — Validated `QuickEnquiryForm` and `ServiceEnquiryForm`
- `src/components/gallery/` — `BeforeAfterSlider` and `GalleryLightbox`
- `public/images/` — Organized WebP/PNG/JPG assets (`brand/`, `hero/`, `about/`, `process/`, `why-us/`, `areas/`, `works/`, `seo/`)

## Local Development

```bash
pnpm install
pnpm dev
```

## Verification & Production Build

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Static production files are generated in `out/`.

## Production settings

The default origin is https://rkwatertankcleaning.think2xcreate.com. Set NEXT_PUBLIC_SITE_URL in .env.local or the hosting environment to override it before building. The export includes robots.txt, sitemap.xml, the canonical URL, social metadata and local business data. Only the homepage is indexed because each section is part of the same page.

Calls use +91 9894523666. Both forms open WhatsApp at +91 98424 76591, then clear their fields and offer a link to reopen the draft. Visitors tap Send in WhatsApp. See .env.example for contact overrides.

## Cloudflare Pages Static Deployment

1. Connect the repository to Cloudflare Pages.
2. **Build command:** `pnpm build`
3. **Build output directory:** `out`
4. **Node.js version:** `22` (or `20+`)
5. **Package manager:** `pnpm`
6. Add confirmed `NEXT_PUBLIC_*` environment variables before triggering production build.
7. Configure custom domain, HTTPS, and canonical `www` / apex redirect in Cloudflare Pages custom domain settings.
