# From Mahaut, With Love — Ansanm Interactive Proposal Dossier (`website/`)

The website presents the December 2026 plain-English [Ansanm Mahaut Hub Dossier](<../docs/Ansanm Mahaut Hub Dossier.md>). It opens with the elevator pitch and executive summary, followed by sections 1–7. The budget, partner explorer, and other interactive tools are available alongside the relevant chapters.

### Updating the dossier

The website deploys as a standalone repository. When the editorial Markdown changes, copy it into the website from this directory:

```powershell
Copy-Item -LiteralPath '..\docs\Ansanm Mahaut Hub Dossier.md' -Destination '.\src\data\dossier.md'
```

The [reading view](./src/components/DossierArticle.tsx), glossary search, and inline definitions use that same [manuscript](./src/data/dossier.md). Underlined terms reveal their definitions on hover, keyboard focus, or tap; Escape dismisses them. If a new compound term has a short form used in the text, add the alias in [glossary.ts](./src/data/glossary.ts). The downloadable master white paper is a separate PDF.

## Run Locally & Deploy

```sh
cd website
npm install
cp users.example.json users.json  # First-time setup: configure partner usernames & passwords
npm run dev                       # Starts Vite dev server
npm test                          # Checks dossier rendering, glossary matching and site access
npm run build                     # Builds production bundle into dist/
```

In Vercel, set the project root directory to `website` (or deploy directly from the `website` Git repository). Vite is detected automatically and the build output is `dist`.

### Modal Login & JSON User Credentials

Visiting the site opens an Ansanm-branded **Modal Login Page** (no browser Basic Auth popup). Usernames and passwords are stored in the gitignored `website/users.json` file (see `website/users.example.json` for the schema):

```json
{
  "users": [
    {
      "username": "viewer",
      "password": "replace-with-strong-password",
      "displayName": "Partner Reviewer"
    }
  ]
}
```

- **Local Development & Preview (`npm run dev` / `npm run preview`):** Edit `website/users.json` directly—changes take effect immediately on the next login without restarting Vite. An empty, missing, or invalid credentials configuration keeps the site locked (`503`).
- **Vercel / Cloud Deployment:** Either include `users.json` in your deployment bundle or set `SITE_USERS_JSON` (a JSON string matching `users.example.json`) as a sensitive environment variable for **Production and Preview** (`SITE_PASSWORD` is also supported as a single-account `viewer` fallback). Authenticated sessions use a signed `HttpOnly` cookie, and the routing middleware protects both HTML routes and direct links to compiled JavaScript and dossier assets.

### Uploading the Master White Paper PDF to Vercel Blob Storage

Persistent **Download PDF** buttons in the sticky top bar and left chapter sidebar stream the PDF from `/api/dossier-pdf` (gated behind partner modal login). Once a Vercel Blob store is connected to your remote Vercel project (`BLOB_READ_WRITE_TOKEN` is injected automatically on Vercel), upload `docs/From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf` using **either** method:

1. **Method 1 — Upload in Browser via Vercel Dashboard (No CLI Needed):**
   - Open your project in the [Vercel Dashboard](https://vercel.com/dashboard) → **Storage** → click your connected **Blob** store.
   - Click **Upload** (top-right) and select `docs/From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf`.
   - Done! `/api/dossier-pdf` automatically discovers the PDF in your Blob store (whether your store was created as **Private** or **Public**) and streams it to signed-in partners.

2. **Method 2 — Upload from Terminal (`npm run upload:pdf`):**
   - Copy `BLOB_READ_WRITE_TOKEN=...` from **Vercel Dashboard → Storage → your Blob store → `.env.local` snippet** into `website/.env.local` *(or run `npx vercel login`, `npx vercel link`, and `npx vercel env pull .env.local` inside `website/`)*.
   - Run:
     ```sh
     cd website
     npm run upload:pdf
     ```
   - Locally (`npm run dev` / `npm run preview`), if `BLOB_READ_WRITE_TOKEN` is not set yet, `/api/dossier-pdf` automatically serves `../docs/From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf` from disk.

---

## Folder Map

```text
src/
├── App.tsx                                    # Global state, memoized calculators & chapter switcher
├── styles/
│   ├── theme.css                              # Tailwind v4 + Nunito/Inter + Sunset gradients + ambient blob animations
│   └── surfaceTokens.ts                       # Keynote Dark vs. Reading Light Tailwind surface classes
├── utils/
│   ├── currency.ts                            # XCD_PEG = 2.70 & formatMoney('DUAL' | 'USD' | 'XCD')
│   └── simulators.ts                          # 4 interactive math engines (Budget, Balance, 10% Tax, Unit Economics)
├── components/
│   ├── logos/
│   │   ├── AnsanmLogo.tsx                     # Custom SVG Ansanm logo (horizontal, stacked, stacked-org)
│   │   ├── CdfaLogo.tsx                       # Custom SVG CDFA Sun & Four-Wave emblem
│   │   └── PartnerMarks.tsx                   # 13 custom SVG partner logos + WCAG AA white PartnerPill & PartnerCard
│   └── layout/
│       ├── AmbientBackdrop.tsx                # Fixed blurred floating purple & coral/blue radial orbs
│       ├── TopExecutiveBar.tsx                # Sticky backdrop-blur header, USD+XCD/USD/XCD toggle, Glossary, Theme & Sign-Out
│       ├── LoginModal.tsx                     # Ansanm-styled modal login dialog for partner sign-in & session switching
│       ├── ChapterSidebar.tsx                 # Chapter navigation + live two-tier budget snapshot
│       ├── ChapterHeroHeader.tsx              # Section pill, Nunito display title, and subtitle card
│       ├── ChapterStepper.tsx                 # Bottom Previous / Next pill navigation
│       └── GlossaryDrawer.tsx                 # Slide-over modal drawer for searching/filtering 57 glossary terms
├── data/
│   ├── dossier.md / dossier.ts                # Manuscript and parsed sections, tables and glossary
│   ├── chapters.ts                            # Sections 00–07, navigation labels & Lucide icons
│   ├── coalitionAndDeals.ts                   # CEDA empirical chart data, Orbtronics tracks, 5 Deal Circles & 34-org directory
│   ├── phasesAndTax.ts                        # Reconciled 2027–2028 phases & 5-jurisdiction tax rules
│   └── glossary.ts                            # Glossary aliases and whole-term matching
└── chapters/
    ├── Chapter00ExecSummary.tsx               # Pilot snapshot and partner logos
    ├── Chapter01MsmeRemoteBalance.tsx         # CEDA Recharts horizontal bar chart + Export/Local cross-subsidy slider
    ├── Chapter02CoalitionEsoDeals.tsx         # 5 Deal Circles & 34-org search/filter
    ├── Chapter03DualCurriculum.tsx            # Side-by-Side / Builders Only / MSME Clients Only curriculum switcher
    ├── Chapter04PhasesDatesBudget.tsx         # Optional +USD 25k Ideal Capacity toggle and two-tier budget table
    ├── Chapter05FintechTaxMentors.tsx         # Work Permit vs. WIN Visa switch + 10% Flat-Tax Recharts simulator
    ├── Chapter06UnitEconomics.tsx             # 3-slider export pod, utilization & SME retainer stress-tester
    ├── Chapter07TeamGovernance.tsx            # Supplementary team profiles and portraits
    └── Chapter08ExecutiveGlossary.tsx         # Full-page two-column searchable & filterable glossary
```

---

## How It Was Styled

1. **Tailwind CSS Utility-First Bento Cards + Frosted Glass ("Keynote Dark" & "Reading Light")**
   - **Reading Light (default):** `#FAFAFA` canvas, crisp `#FFFFFF` cards (`#E2E8F0` borders), and `#F1F5F9` nested tiles (`#CBD5E1` borders).
   - **Keynote Dark:** `#0F0F1A` canvas (`bgMain`), `#1E1E36`/80 translucent cards with `backdrop-blur-xl` and `#2D2D4A` borders (`cardSurface`), and `#1A1A2E` nested bento tiles with `#373755` borders (`elevatedSurface`).
2. **Typography Pairing**
   - **Headings (`.ansanm-heading`):** `Nunito` (`font-bold` / `font-extrabold`, tight tracking) for warmth and executive clarity.
   - **Body & Controls:** `Inter` for dense tables, financial KPIs, and filter controls.
3. **"Functional Sunset" Brand Gradients & WCAG 2.1 AA Semantic Accents**
   - Primary navigation, primary conversion CTAs, and the closing Covenant banner use `.ansanm-grad-bg` (`135deg`: `#FF8E72` → `#C955A5` → `#5B4BCC`), while secondary filter/tab pills use crisp Deep Twilight Purple (`#5B4BCC`) for strict gradient restraint.
   - Theme-aware semantic tokens in `surfaceTokens.ts` guarantee WCAG 2.1 AA (`>= 4.8:1`) contrast across both Dark Mode (`#FF8E72`, `#34D399`, `#A59BFF`) and Light Mode (`#B43B1B`, `#047857`, `#4338CA`).
4. **Ambient Motion, Accessibility & Official Logo Hygiene**
   - Two fixed blurred `55vw` radial orbs (`.blob-a`, `.blob-b`) + a subtle `8s` pulsing dot-grid (`.ansanm-dot-grid`) sit behind the frosted cards, automatically pausing under `@media (prefers-reduced-motion: reduce)`.
   - Includes a `.skip-link` (`Skip to main content`), `aria-current="page"`, `aria-pressed`, keyboard `Escape` + backdrop-click modal dismissal, and visible `:focus-visible` outlines.
   - Partner logos use high-contrast pills. The CCAC wordmark is black sans-serif text on white in both themes.

## Interactive Mechanics

- **Currency (`DUAL` | `USD` | `XCD`):** The top-bar control changes calculator and budget displays at the fixed `XCD 2.70 = USD 1.00` peg. Manuscript figures and glossary definitions keep their authored currency labels.
- **Two-Tier On-Island Phase 1 Budget (`USD 20k` Lean Core / `USD 45k` Ideal Full):** Preserves the `USD 28,000` gross minus `USD 8,000` pre-committed client contracts = `USD 20,000 (XCD 54,000)` Lean Core net ask (`USD 0` founder draw, `USD 0` off-island conference hotel grant cost), with an interactive toggle for the optional `+USD 25,000 (XCD 67,500)` Ideal Module (`up to USD 10,000` partial founder support at identical `USD 125/hr` notional FMV parity with Lead Architect Jovan Alleyne—incentivizing maximum unpaid sweat under Slicing Pie Dynamic Equity—plus `USD 9,000` bilingual curriculum/playbook engineering and `USD 6,000` expanded contingency).
- **Interactive Simulators & Controls:**
  - *Chapter 01 Cross-Subsidy Slider:* Allocates 333 monthly Squad hours (~1,000 builder hours across 3 pods; `30%–85%` export at `USD 75/hr` Squad rate vs. local Dominican SMEs) and computes quarterly local MSME upgrades (`~8–10/qtr` at `65%–70%` export) and gross margin against `USD 11,300/mo` lean fixed hub overhead.
  - *Chapter 02 Concentric Deal Filter & Collapsible 34-Org Appendix:* Filters across 5 Deal Circles and expands/searches all 34 ecosystem entities on demand.
  - *Chapter 03 Dual Curriculum Switcher:* Toggles Side-by-Side, Builders Only, or MSME Clients Only tracks.
  - *Chapter 05 2027 10% Flat-Tax & 1:3 Understudy Simulator:* Compares Specialist Work Permit (`~USD 295/yr`, paired with a mandatory `1:3` Dominican Youth Understudy Plan) vs. WIN 18-month visa across 5 origins (`Canada`, `UK`, `EU`, `US`, `Local Dominican`).
  - *Chapter 04 Unit Economics Lab:* Varies export pod count, utilization and local SME retainers to test hub break-even.
- **Glossary access:** Section 07, the top-bar drawer, and inline tooltips share all 57 definitions from the manuscript.
