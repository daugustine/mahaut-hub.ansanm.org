# From Mahaut, With Love — Ansanm Interactive Proposal Dossier (`website/`)

This folder houses the modular, Master-Dossier-aligned Vite + React + TypeScript + Tailwind CSS v4 + Recharts application unpacked from the Gemini Canvas interactive proposal dossier (`docs/ansanm_interactive_proposal_dossier.tsx`) and aligned 100% with `docs/gregor_nassief_the_ansanm_movement_master_dossier.md`.

## Run Locally & Deploy

```sh
cd website
npm install
npm run dev      # Starts Vite dev server
npm run build    # Type-checks and builds production bundle into dist/
```

In Vercel, set the project root directory to `website` (or deploy directly from the `website` Git repository). Vite is detected automatically and the build output is `dist`.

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
│       ├── TopExecutiveBar.tsx                # Sticky backdrop-blur header, USD+XCD/USD/XCD toggle, Glossary & Theme buttons
│       ├── ChapterSidebar.tsx                 # Sticky 9-chapter "Rational Walkthrough" nav + live Phase 1 Budget snapshot
│       ├── ChapterHeroHeader.tsx              # Section pill, Nunito display title, and subtitle card
│       ├── ChapterStepper.tsx                 # Bottom Previous / Next pill navigation
│       └── GlossaryDrawer.tsx                 # Slide-over modal drawer for searching/filtering 57 glossary terms
├── data/
│   ├── chapters.ts                            # Chapters 00–08 metadata & Lucide icons
│   ├── coalitionAndDeals.ts                   # CEDA empirical chart data, Orbtronics tracks, 5 Deal Circles & 34-org directory
│   ├── curricula.ts                           # 12-week Builder & MSME Client curricula
│   ├── phasesAndTax.ts                        # Reconciled 2027–2028 phases & 5-jurisdiction tax rules
│   └── glossary.ts                            # 57 categorized executive glossary entries
└── chapters/
    ├── Chapter00ExecSummary.tsx               # KPI cards, partner strip, 4-phase strip & 6-pillar interactive jump map
    ├── Chapter01MsmeRemoteBalance.tsx         # CEDA Recharts horizontal bar chart + Export/Local cross-subsidy slider
    ├── Chapter02CoalitionEsoDeals.tsx         # Coalition cards, Orbtronics ESO tracks, 5 Deal Circles & 34-org search/filter
    ├── Chapter03DualCurriculum.tsx            # Side-by-Side / Builders Only / MSME Clients Only curriculum switcher
    ├── Chapter04PhasesDatesBudget.tsx         # Optional FiX27 (+USD 5k) toggle, reconciled budget table & calendar
    ├── Chapter05FintechTaxMentors.tsx         # Work Permit vs. WIN Visa switch + 10% Flat-Tax Recharts simulator
    ├── Chapter06UnitEconomics.tsx             # 3-slider export pod, utilization & SME retainer stress-tester
    ├── Chapter07TeamGovernance.tsx            # Core team grid, governance guardrails, Day-90 KPIs & Mahaut Covenant banner
    └── Chapter08ExecutiveGlossary.tsx         # Full-page two-column searchable & filterable glossary
```

---

## How It Was Styled

1. **Tailwind CSS Utility-First Bento Cards + Frosted Glass ("Keynote Dark" & "Reading Light")**
   - **Keynote Dark (default):** `#0F0F1A` canvas (`bgMain`), `#1E1E36`/80 translucent cards with `backdrop-blur-xl` and `#2D2D4A` borders (`cardSurface`), and `#1A1A2E` nested bento tiles with `#373755` borders (`elevatedSurface`).
   - **Reading Light:** `#FAFAFA` canvas, crisp `#FFFFFF` cards (`#E2E8F0` borders), and `#F1F5F9` nested tiles (`#CBD5E1` borders).
2. **Typography Pairing**
   - **Headings (`.ansanm-heading`):** `Nunito` (`font-bold` / `font-extrabold`, tight tracking) for warmth and executive clarity.
   - **Body & Controls:** `Inter` for dense tables, financial KPIs, and filter controls.
3. **"Functional Sunset" Brand Gradients & Semantic Accents**
   - Primary active states, CTAs, and the closing Covenant banner use `.ansanm-grad-bg` (`135deg`: `#FF8E72` Sunset Coral → `#C955A5` Bougainvillea Magenta → `#5B4BCC` Deep Twilight Purple).
   - Semantic highlights: `#FF8E72` (coral callouts/sliders), `#10B981` (emerald verified gates/savings/positive margin), `#8B7FFF` (soft indigo tags/export metrics), `#C955A5` (magenta comparison accents), `#EF4444` / `#F59E0B` (risk/trap callouts).
4. **Ambient Motion & Logo Contrast Hygiene**
   - Two fixed blurred `55vw` radial orbs (`.blob-a`, `.blob-b`) float slowly (`20s`/`25s`) behind the glass cards.
   - Instead of external raster images (which cannot be bundled inside a single-file Gemini Canvas `.tsx` artifact), all 15 brand and partner marks (`Ansanm`, `CDFA`, `CEDA`, `IDB`, `CTU`, `Cloud Carib`, `DX Alliance`, `FiX27`, `BCCI`, `DAIC`, `DSC`, `CARICOM`, `Orbtronics`, `UWI`, `CCAC`) were hand-authored as inline `<svg>` components wrapped in solid white WCAG AA `PartnerPill` containers (`bg-white border-[#E2E8F0] rounded-xl`).

## How It Worked (Interactive Mechanics)

- **Global Tri-Mode Currency (`DUAL` | `USD` | `XCD`):** Controlled from the sticky top bar; `formatMoney()` converts every budget figure, simulator output, and tooltip at the fixed `XCD 2.70 = USD 1.00` peg.
- **Synchronized FiX27 Budget Toggle:** Toggling the optional `+USD 5,000` FiX27 venue module in either the left sidebar snapshot or Chapter 04 updates both the sidebar summary and the full reconciled budget table (`USD 20,000` vs. `USD 25,000` net ask).
- **4 Live Interactive Simulators:**
  - *Chapter 01 Cross-Subsidy Slider:* Allocates 333 monthly Squad hours (~1,000 builder hours across 3 pods; `30%–85%` export at `USD 75/hr` Squad rate vs. local Dominican SMEs) and computes quarterly local MSME upgrades (`~8–10/qtr` at `65%–70%` export) and gross margin against `USD 11,300/mo` lean fixed hub overhead.
  - *Chapter 04 Phase 1 Budget Toggle:* Reconciles gross outlay minus `USD 8,000` pre-committed client contracts.
  - *Chapter 05 2027 10% Flat-Tax & Relocation Simulator:* Compares Specialist Work Permit (`~USD 295/yr`) vs. WIN 18-month visa and charts onshore tax vs. Dominica's Jan 1, 2027 `10%` flat PIT (+ U.S. `$137,300` FEIE cap) across 5 origins (`Canada`, `UK`, `EU`, `US`, `Local Dominican`).
  - *Chapter 06 Unit Economics Stress-Tester:* Varies export pod count (`1–6`, `160` Squad-hrs/mo each at `USD 75/hr`), utilization (`45%–85%`), and local SME retainers (`3–30`) plus `~8` local SME sprints/quarter against `USD 11,300/mo` lean fixed hub overhead—hitting the Master Dossier's exact `~USD 21,940/mo (XCD 59,238/mo)` break-even at `2` export pods, `68%` utilization, and `10` local SLAs.
- **Two-Way Glossary Access:** Accessible both as Chapter 08 and from anywhere via the top-bar slide-over `GlossaryDrawer` (`57` terms across 5 categories, synced verbatim with the Master Dossier).
