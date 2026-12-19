# From Mahaut, With Love: Ansanm DXM & The Mahaut Experience (`website/`)

The interactive website presents the December 18, 2026 Multi-Stakeholder [Ansanm Mahaut Hub Dossier](<../docs/Ansanm Mahaut Hub Dossier.md>)—covering the **Executive Summary** (with embedded **Overview Video** `Ansanm Mahaut - MVP - Video.mp4` and interactive **24-Slide Strategic Roadmap Deck** `Ansanm Mahaut - MVP - Presentation.pdf`), **Parts 1–5** (*Strategic Context*, *Ansanm DXM [Destination Experience Management] & Progressive DXP [Destination Experience Platform] Architecture atop Sovereign Ansanm COS*, *The Four-Pillar Consortium with Force Four Management & Immedia PR*, *Phase 0 USD 16,500 Fixed-Fee Discovery Proposal*, and *120-Day Delivery, Parallel Communications Cadence & Ring-Fenced Phase 1 Hub Budget*), and **Appendices A–D** (*Phase 2 Unit Economics & NEP Productive-Sector Sensitivity*, *5-Circle Demand Pipeline*, *2027 10% Flat-Tax & 1:3 Understudy Advantage*, and the *21-Entry Curated Executive Glossary*). Interactive calculators and explorers sit alongside each section.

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

### Downloadable Dossier PDF, Overview Video & Slide Deck (`src/data/mediaAssets.ts`)

Persistent **Download Dossier** buttons in the sticky top bar and left chapter sidebar download `Ansanm Mahaut - MVP - Dossier.pdf` from Vercel Blob Storage (`src/data/mediaAssets.ts`), while the Executive Summary view switcher also provides the embedded **Overview Video** (`Ansanm Mahaut - MVP - Video.mp4`) and interactive **Slide Deck** (`Ansanm Mahaut - MVP - Presentation.pdf`).

In addition, an authenticated `/api/dossier-pdf` route in `middleware.js` remains available to stream a Master White Paper PDF from a private or public Vercel Blob store (with local `../docs/*.pdf` fallback in dev):

1. **Method 1 — Upload in Browser via Vercel Dashboard (No CLI Needed):**
   - Open your project in the [Vercel Dashboard](https://vercel.com/dashboard) → **Storage** → click your connected **Blob** store.
   - Click **Upload** (top-right) and select your PDF.

2. **Method 2 — Upload from Terminal (`npm run upload:pdf`):**
   - Copy `BLOB_READ_WRITE_TOKEN=...` from **Vercel Dashboard → Storage → your Blob store → `.env.local` snippet** into `website/.env.local` *(or run `npx vercel login`, `npx vercel link`, and `npx vercel env pull .env.local` inside `website/`)*.
   - Run:
     ```sh
     cd website
     npm run upload:pdf
     ```

---

## Folder Map

```text
src/
├── App.tsx                                    # Global state, memoized calculators & chapter/view switcher
├── styles/
│   ├── theme.css                              # Tailwind v4 + Nunito/Inter + Sunset gradients + editorial dossier styling
│   └── surfaceTokens.ts                       # Keynote Dark vs. Reading Light Tailwind surface classes
├── utils/
│   ├── currency.ts                            # XCD_PEG = 2.70 & formatMoney('DUAL' | 'USD' | 'XCD')
│   └── simulators.ts                          # 4 interactive math engines (Budget, Balance, 10% Tax, Unit Economics)
├── components/
│   ├── DossierArticle.tsx                     # Print-inspired editorial renderer for parsed Markdown AST
│   ├── GlossaryText.tsx                       # Inline Floating UI glossary term matcher & accessible tooltips
│   ├── OverviewVideoSection.tsx               # Executive Overview Video briefing card & download controls
│   ├── PresentationDeckViewer.tsx             # Interactive PDF.js slide deck viewer with keyboard/fullscreen support
│   ├── logos/
│   │   ├── AnsanmLogo.tsx                     # Official SVG Ansanm logo (horizontal, stacked, stacked-org)
│   │   ├── CdfaLogo.tsx                       # Official SVG CDFA emblem
│   │   └── PartnerMarks.tsx                   # Official partner logos + WCAG AA PartnerPill & PartnerCard
│   └── layout/
│       ├── AmbientBackdrop.tsx                # Fixed blurred floating purple & coral/blue radial orbs
│       ├── TopExecutiveBar.tsx                # Sticky backdrop-blur header, USD+XCD/USD/XCD toggle, Glossary, Theme & Sign-Out
│       ├── LoginModal.tsx                     # Ansanm-styled modal login dialog for partner sign-in & session switching
│       ├── ChapterSidebar.tsx                 # Chapter navigation + Phase 0 (USD 16.5k) & Phase 1 (USD 20k/45k) snapshot
│       ├── ChapterHeroHeader.tsx              # Section pill, Nunito display title, and subtitle card
│       ├── ChapterStepper.tsx                 # Bottom Previous / Next pill navigation
│       └── GlossaryDrawer.tsx                 # Slide-over modal drawer for searching/filtering 21 glossary terms
├── data/
│   ├── dossier.md / dossier.ts                # Manuscript and parsed sections, tables and glossary
│   ├── chapters.ts                            # Sections 00–07, navigation labels & Lucide icons
│   ├── mediaAssets.ts                         # Protected media endpoints for Overview Video, 24-Slide Deck & PDF
│   ├── coalitionAndDeals.ts                   # CEDA empirical chart data, Mahaut 120-day assets, 4-Pillar Consortium & 5 Deal Circles
│   ├── curricula.ts                           # Structured Track A (Youth Builders) & Track B (MSME Owners) reference data
│   ├── phasesAndTax.ts                        # Phase 0 deliverables, 120-day comms cadence, 4-phase roadmap & tax rules
│   └── glossary.ts                            # Glossary aliases and whole-term matching
└── chapters/
    ├── Chapter00ExecSummary.tsx               # 120-Day Launch Snapshot, 4 DXM pillars & consortium backbone
    ├── Chapter01MsmeRemoteBalance.tsx         # Dual demand engines, 15-community Mahaut assets, CEDA chart & cross-subsidy slider
    ├── Chapter02CoalitionEsoDeals.tsx         # DXM vs. ChatGPT moat, 3-tier readiness explorer & 5-Circle Deal Pipeline
    ├── Chapter03DualCurriculum.tsx            # Phase 0 Fee & Tranche Modeler (USD 16,500 ceiling) + 6 Day-15 deliverables
    ├── Chapter04PhasesDatesBudget.tsx         # Phase 1 Hub budget comparator, 120-day parallel comms cadence & Day-120 gates
    ├── Chapter05FintechTaxMentors.tsx         # Work Permit vs. WIN Visa switch + 10% Flat-Tax Recharts simulator
    ├── Chapter06UnitEconomics.tsx             # Phase 2 Unit Economics & 3-mode NEP Productive-Sector Sensitivity Lab
    ├── Chapter07TeamGovernance.tsx            # Four-Pillar Consortium filter (Force Four, Immedia PR, Ayo, Ansanm) & firewalls
    └── Chapter08ExecutiveGlossary.tsx         # Full-page searchable & filterable 21-term glossary ledger
```

---

## How It Was Styled

1. **Tailwind CSS Utility-First Bento Cards + Frosted Glass ("Keynote Dark" & "Reading Light")**
   - **Reading Light (default):** `#F4F6FB` canvas, crisp `#FFFFFF` cards (`#E2E8F0` borders), and `#F8FAFC` nested tiles (`#E2E8F0` borders).
   - **Keynote Dark:** `#0C0E1A` canvas (`bgMain`), `#15182C`/92 translucent cards with `backdrop-blur-xl` and `#2A2E4D` borders (`cardSurface`), and `#101324` nested bento tiles with `#2A2E4D` borders (`elevatedSurface`).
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
- **Executive Summary Media & Views (`Overview Video` | `Slide Deck` | `Read Dossier` | `120-Day Launch Snapshot`):** Streams `Ansanm Mahaut - MVP - Video.mp4` (`/api/overview-video` with HTTP `Range` support) and renders all 24 slides of `Ansanm Mahaut - MVP - Presentation.pdf` (`/api/presentation-pdf`) behind the partner modal login gate (from Vercel Blob in cloud or `../docs/interactive-dossier-digital-assets/` locally).
- **Phase 0 Discovery Modeler (`USD 16,500` Ceiling) & Ring-Fenced Phase 1 Hub Budget (`USD 20k` Lean Core / `USD 45k` Turnkey):** Models the `USD 12,000` fixed consulting fee (`USD 6,000` Greg Albrecht + `USD 6,000` Dennis Augustine, with optional Dynamic Equity conversion) + up to `USD 4,500` capped receipted expenses (`USD 1,500` travel + `USD 1,500` per diem + `USD 1,500` 4WD) alongside the ring-fenced Phase 1 Hub budget and 4-stage parallel 120-day communications cadence.
- **Interactive Simulators & Controls:**
  - *Part 1 Demand & Cross-Subsidy Explorer:* Models the two reinforcing demand engines (stay-over visitors + 365-day local residents), all 15 Mahaut communities, the 759-MSME CEDA baseline, and export-to-local pod allocation.
  - *Part 2 DXM Explorer:* Contrasts live sovereign `Ansanm COS`, the 4-point moat over static AI chatbots (*"Why Not Just Use ChatGPT?"*), and the 3-tier participation readiness model.
  - *Part 3 Four-Pillar Consortium Filter:* Filters across Force Four Management (Greg Albrecht), Immedia PR (Heather Kirk), Ayodele "Ayo" Andrew, and the Sovereign Tech & CDFA Fintech bench alongside both non-partisan and conflict firewalls.
  - *Appendices A–C Underwriting Labs:* Interactive `Unit Economics & NEP Lab` (testing `Baseline: Zero NEP Subsidy` at `68.0%` break-even utilization vs. `Recommended 50/50 Top-Up + Margin Boost` at `56.2%` break-even utilization and `Max Margin Buffer` at `44.5%`), `5-Circle Deal Pipeline`, and `2027 10% Tax Simulator`.
- **Glossary access:** Appendix D, the top-bar drawer, and inline tooltips share all 21 curated definitions from the manuscript.
