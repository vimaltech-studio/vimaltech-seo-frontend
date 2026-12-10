# Vimal Tech SEO Services — Frontend

Official frontend application for **Vimal Tech SEO Services** ([https://seo.vimaltech.dev/](https://seo.vimaltech.dev/)), the dedicated Search Engine Optimization division of **Vimal Tech** ([https://vimaltech.dev/](https://vimaltech.dev/)).

> **Tagline:** *Search Visibility. Technical Excellence. Organic Growth.*

---

## Project Architecture & Status

This repository (`vimaltech-studio/vimaltech-seo-frontend`) is **Part 1 (Frontend)** of a three-part system:

- **Part 1: Frontend (Next.js / TypeScript / Tailwind CSS)** — **Stage A & Stage B Completed**
  - **Stage A:** Brand identity, hybrid light/dark design system, static page architecture, service/industry/case-study/resource content, legal pages, and static SEO foundation.
  - **Stage B:** Responsive desktop dropdowns, animated mobile navigation drawer, single-open accessible FAQ accordions, client-side form validation, dark mode toggle, and accessibility/scroll refinements.
- **Part 2: Backend (Java Spring Boot)** — *Pending*
- **Part 3: Database (PostgreSQL)** — *Pending*

---

## Technology Stack

- **Framework:** Next.js `16.5.0` (App Router + Turbopack)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + CSS custom properties
- **Icons:** Lucide React `^1.87.0`
- **Utilities:** `clsx`, `tailwind-merge`
- **Fonts (`next/font/google`):** `Geist`, `Geist_Mono`, and `Montserrat` (italic wordmark)
- **Linting:** ESLint `^10` (`eslint-config-next`)

---

## Key Features Implemented

### Branding & Theme System
- **Default Light Mode + Optional Dark Mode:** Light mode is the default; users can toggle dark mode via the Sun/Moon button in the header (`localStorage` persistence with a pre-paint script in `src/app/layout.tsx` to prevent flash).
- **Theme-Aware Transparent Logos:** Automatic light (`public/images/vimaltech-logo.png`) and dark (`public/images/vimaltech-logo-dark.png`) logo switching in `SiteHeader`, plus the white/orange logo in the navy `SiteFooter`.
- **Brand Wordmark & Favicons:** Italic uppercase `Montserrat` wordmark and generated `src/app/favicon.ico` (16/32/48px) and `src/app/icon.png` (192px) from the Vimal Tech logo.

### Responsive Navigation & Interactivity
- **Desktop Navigation (`SiteHeader.tsx`):** Accessible dropdown menus for **Services**, **Industries**, and **Resources** with `aria-expanded`, `aria-controls`, outside-click and `Escape` dismissal, and active-route highlighting.
- **Mobile & Tablet Drawer (`< lg`):** Animated 3-bar morphing hamburger button, `300ms` slide-over drawer (`role="dialog"`, `aria-modal="true"`), expandable submenus, backdrop click and `Escape` dismissal, `Tab`/`Shift+Tab` focus trap, and background scroll locking.
- **Accessible FAQ Accordions (`FaqAccordion.tsx`):** Single-column, single-open, initially collapsed accordion layout used on the homepage and all service detail pages while preserving `FAQPage` JSON-LD.

### Client-Side Form Validation (Frontend Demonstration)
- Implemented in `ContactForm.tsx`, `FreeSeoAuditForm.tsx`, and `GetAQuoteForm.tsx` using shared helpers in `src/lib/form-validation.ts`:
  - Required fields, email format, `http://`/`https://` URL validation, required dropdowns, minimum message length, and required service selection on `/get-a-quote`.
  - Accessible inline field errors (`aria-invalid`, `aria-describedby`), error summary banner (`role="alert"`), live revalidation while editing, and an honest Stage B validation confirmation banner (`role="status"`).
  - *Note:* Backend API submission is reserved for Part 2 (Java Spring Boot).

### Static SEO Foundation
- Per-route Metadata API (`buildPageMetadata` in `src/lib/seo.ts`) with unique titles, descriptions, canonical URLs, and Open Graph tags.
- Schema.org JSON-LD (`ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage`) via `src/components/ui/JsonLd.tsx`.
- Dynamic `src/app/sitemap.ts` (`/sitemap.xml`) and `src/app/robots.ts` (`/robots.txt`).

---

## Implemented Routes (40 Static / SSG Endpoints)

- **Core & Company:** `/`, `/about`, `/contact`, `/free-seo-audit`, `/get-a-quote`
- **Services:** `/services`, `/services/technical-seo`, `/services/on-page-seo`, `/services/local-seo`, `/services/ecommerce-seo`, `/services/keyword-research`, `/services/content-seo`, `/services/seo-audit`
- **Industries:** `/industries`, `/industries/healthcare`, `/industries/restaurants`, `/industries/retail`, `/industries/fitness`, `/industries/ecommerce`
- **Case Studies & Demonstrations:** `/case-studies`, `/case-studies/demo-audits`
- **Resources:** `/resources`, `/resources/blog`, `/resources/blog/[slug]` (6 SSG articles), `/resources/glossary`, `/resources/checklists`
- **Legal:** `/privacy-policy`, `/terms-and-conditions`, `/disclaimer`
- **SEO & App Icons:** `/sitemap.xml`, `/robots.txt`, `/icon.png`, `/_not-found`

---

## Project Structure

```text
public/
  images/
    vimaltech-logo.png          # Transparent light-mode logo
    vimaltech-logo-dark.png     # Transparent dark-mode / footer logo
src/
  app/
    about/                      # About page
    case-studies/               # Case studies & demo audits
    contact/                    # Contact page
    disclaimer/                 # Disclaimer page
    free-seo-audit/             # Preliminary Free SEO Audit page
    get-a-quote/                # Get a Quote page
    industries/                 # Industries overview + 5 sector pages
    privacy-policy/             # Privacy Policy page
    resources/                  # Knowledge Hub, Blog ([slug]), Glossary, Checklists
    services/                   # Services overview + 7 service pages
    terms-and-conditions/       # Terms & Conditions page
    favicon.ico                 # Multi-size transparent ICO
    globals.css                 # Design tokens, dark mode overrides, reduced-motion
    icon.png                    # 192x192 app icon
    layout.tsx                  # Root layout, fonts, theme script, header/footer
    page.tsx                    # Homepage (10 sections)
    robots.ts                   # Dynamic robots.txt
    sitemap.ts                  # Dynamic sitemap.xml
  components/
    forms/                      # ContactForm, FreeSeoAuditForm, GetAQuoteForm
    industries/                 # IndustryPageTemplate
    layout/                     # SiteHeader, SiteFooter
    services/                   # ServicePageTemplate
    ui/                         # Breadcrumb, CtaBanner, FaqAccordion, JsonLd, SectionHeading
    visuals/                    # HeroAuditVisual
  data/                         # Static structured data (services, industries, case-studies, resources, faq)
  lib/                          # cn, form-validation, seo metadata & JSON-LD helpers
```

---

## Getting Started & Verification

```bash
# Start development server
npm run dev

# TypeScript type check
npx tsc --noEmit

# ESLint check
npm run lint

# Production build
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser after starting the server.

---

## Business & Legal Details

- **Legal Entity:** Vimal Tech (MSME Registered Micro Enterprise, Government of India — Udyam: `UDYAM-GJ-25-0089795`)
- **Parent Website:** [https://vimaltech.dev/](https://vimaltech.dev/)
- **SEO Subdomain:** [https://seo.vimaltech.dev/](https://seo.vimaltech.dev/)
- **Email:** `seo@vimaltech.dev`
- **Mobile / WhatsApp:** `+91 9638 474047`
- **Address:** Virtual Office · Valsad, Gujarat - India - 396001
