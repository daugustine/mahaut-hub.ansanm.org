export const RECONCILED_PHASES = [
  {
    phase: 'Phase 0 • Readiness, Coalition Launch & FiX27',
    dates: 'January 5 – February 28, 2027 (6 Weeks)',
    headline: 'Lock 5 Paying Clients, Renew UWI MOU & Capture Regional Fintech Leads at FiX27',
    budgetNote: 'USD 0 Core Cash (or Optional USD 5,000 FiX27 On-Site Venue BD Module)',
    milestones: [
      'Jan 5–25, 2027: Finalize Lower Belfast / Mahaut hub venue; initiate UWI MOU renewal; launch coordinated CEDA, IDB, CTU, Cloud Carib & UWI "Give-to-Get" campaign; open DAIC, BCCI & CCAC member deal intake.',
      'Jan 27–29, 2027 (FiX27, Barbados): Host fee-waived CDFA–Ansanm Headshot & Interview Lounge (Dennis Augustine & Galina Chernyshova, 6ix.studio) to close regional fintech sprints and recruit senior compliance mentors.',
      'Feb 1–28, 2027: Sign 5 pre-committed Cohort 1 client contracts (USD 8,000 [XCD 21,600] earned offset) and seat the non-partisan Independent 3-Person Selection Panel.'
    ],
    gate: '5 Signed Paying/Co-Paying Contracts + Seated Independent Selection Panel Before Day 1'
  },
  {
    phase: 'Phase 1 (Ring 1) • The 90-Day Mahaut Pilot',
    dates: 'March 1 – May 31, 2027 + June 1–15 Audit',
    headline: 'Empower 8–10 Mahaut Youth & Ship 5 ROI-Verified Client Deployments',
    budgetNote: 'USD 28,000 Gross / USD 20,000 Net Core Cap (+ Optional USD 5k FiX27)',
    milestones: [
      'Weeks 1–2 (Mar 1–14): Run 2 Mahaut Corridor Listening Clinics (youth + local SMEs); panel selects 8–10 Mahaut youth (BYOD + 4-to-6-laptop Community Loaner Pool); complete SME CDTI Digital Check-Ups.',
      'Weeks 3–5 (Mar 15 – Apr 4): Deliver synchronized Architecture-First AI + Payments/FinCrime Builder Lab alongside weekly 2-hr MSME Owner Clinics and free Orbtronics LaunchPad onboarding.',
      'Weeks 6–12 (Apr 5 – May 31): Build, test, and launch 3 local Dominican MSME upgrades + 2 diaspora/fintech export sprints; host Mahaut Demo Day; begin 60-day local SME support warranty.',
      'June 1–15, 2027: Publish ring-fenced Independent Day-90 Financial & Impact Audit.'
    ],
    gate: 'Independently Audited Day-90 Report Passing >=75% Youth Income, >=80% Client ROI & Clean Books'
  },
  {
    phase: 'Phase 2 (Ring 2) • Dominica National & Diaspora Scale',
    dates: 'June 16 – December 31, 2027 (Months 4–10)',
    headline: 'Island-Wide Expansion, Margin-Funded Fintech Credentials & 10%-Tax Mentor Relocation',
    budgetNote: 'Unlocked Strictly Upon Audited Day-90 KPIs • ~USD 21,940/mo (XCD 59,238/mo) Break-Even',
    milestones: [
      'Expand to Cohort 2 (12–16 youth across Dominica) and submit non-partisan public-private coalition proposal to the Government of Dominica backed by audited Mahaut proof.',
      'Scale deal flow across DAIC, CCAC (~10 Canadian associations), BCCI, CDFA, and EU MiCA / North American nearshore fintechs; advance top teams into Orbtronics RocketShip.',
      'Activate margin- and voucher-funded Credential Pool (CASS, ACAMS CCAS/CAMS, PMP, PCI-DSS ISA/QSA) and relocate first 2–4 NA/EU Team Leads under Dominica’s Jan 1, 2027 10% flat PIT (~USD 21,940/mo [XCD 59,238/mo] lean hub break-even at 68% utilization across 2 export pods + local retainers).'
    ],
    gate: '3 Consecutive Months >= USD 21,940/mo (XCD 59,238/mo) Break-Even Billing + First Credentialed Fintech Cohort'
  },
  {
    phase: 'Phase 3 (Ring 3) • Regional Allyship, Sovereign Comms & Green Compute',
    dates: '2028+ Long-Term Moat',
    headline: 'Managing Director Succession, Sovereign Matrix Rollouts & Incremental Green Compute',
    budgetNote: 'Earned Commercial Cashflow + Institutional / Climate-Aligned Co-Investment',
    milestones: [
      'Graduate flagship Dominican IP spin-outs and Ansanm into Orbtronics MoonShot for institutional investment readiness and international distribution.',
      'Launch conditional Kwéyòl Corridor node (St. Lucia), scale 12–24 month Sovereign Matrix B2G/enterprise communications, and complete WDG / CDAPF treaty certification.',
      'Execute planned 24-month operational succession to a dedicated local/regional Managing Director and scale incrementally from regional green data centers toward geothermal Neurosymbolic AI micro-compute.'
    ],
    gate: 'Dedicated Managing Director Seated + Multi-Island Profitable Export & Sovereign SaaS Recurring Base'
  }
];

export const TAX_JURISDICTIONS = {
  CANADA: {
    label: 'Canada Team Lead',
    homeMarginalRate: 0.43,
    canBeDominicaOnly: 'YES — Taxable ONLY in Dominica (Upon Severing Primary Canadian Ties)',
    mechanism:
      'Relocate for 2+ years under a ~USD 295/yr Dominica Specialist Work Permit (183+ days/yr), sever primary Canadian residential ties (arm’s-length lease/sale of home, relocate spouse/dependents, wind down provincial health ties), and clear Canada’s one-time exit deemed disposition (RRSPs & Canadian real estate exempt; Canada–Dominica Social Security Agreement preserves pension pooling).',
    caveat:
      'Because Dominica has no bilateral tax treaty tie-breaker with Canada, keeping an available home or spouse in Canada retains factual Canadian residency.'
  },
  UK: {
    label: 'UK Team Lead',
    homeMarginalRate: 0.41,
    canBeDominicaOnly: 'YES — Taxable ONLY in Dominica (Via UK Statutory Residence Test)',
    mechanism:
      'Work full-time (>=35 hrs/wk) in Dominica under a Specialist Work Permit across a full UK tax year (Apr 6 – Apr 5) while spending <91 days and <31 workdays in the UK under HMRC’s rule-based Statutory Residence Test (SRT).',
    caveat:
      'Verify exact UK SRT "Sufficient Ties" day thresholds during partial split-year departure and return visits.'
  },
  EU: {
    label: 'EU Team Lead (MiCA Markets)',
    homeMarginalRate: 0.42,
    canBeDominicaOnly: 'YES for Most EU States — Aided by Oct 9, 2026 EU Tax Whitelist',
    mechanism:
      'Deregister habitual EU municipal abode (e.g., German Abmeldung), lease out or terminate EU permanent home, move vital economic/family interests to Dominica on a Specialist Work Permit, and file Dominica 10% PIT returns.',
    caveat:
      'Because the EU Council confirmed Dominica’s fully cooperative "green" tax status on Oct 9, 2026, EU tax-haven blacklist quarantine penalties do not apply (screen country-specific exit tax rules for high-equity founders).'
  },
  US: {
    label: 'U.S. Citizen Lead',
    homeMarginalRate: 0.36,
    canBeDominicaOnly: 'NO to "Dominica Only," BUT ~10.7% All-In Rate Up to USD 137,300 (2027 FEIE)',
    mechanism:
      'Employ directly on the Dominican Ansanm Hub’s foreign corporate payroll (legally avoiding 15.3% U.S. 1099 Self-Employment SECA tax), qualify for the 2027 USD 137,300 IRS Section 911 Foreign Earned Income Exclusion (330-day Physical Presence or Bona Fide Residence), and sever high-tax U.S. state domicile.',
    caveat:
      'U.S. citizens still file IRS Form 1040/2555 & FBAR annually; salary above USD 137,300 (or USD 274,600 for married co-leads) incurs U.S. marginal tax partially offset by Form 1116 Foreign Tax Credits for Dominica’s 10% PIT.'
  },
  LOCAL: {
    label: 'Local Dominican Builder / Lead',
    homeMarginalRate: 0.285,
    canBeDominicaOnly: 'YES — Huge Net-Retention Boost Starting January 1, 2027',
    mechanism:
      'Parliament’s Nov 11, 2026 reform replaces Dominica’s old 15% / 25% / 35% brackets with 0% on the first XCD 30,000 (USD 11,111) and a single flat 10% PIT above XCD 30,000, plus 0% capital gains tax.',
    caveat:
      'Allows ambitious Dominican engineers, compliance analysts, and returning diaspora leads to keep ~89%–95% of USD-indexed remote Squad earnings right at home in Dominica.'
  }
};
