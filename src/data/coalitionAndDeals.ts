export const CEDA_GAPS_DATA = [
  { metric: 'No Digital Strategy', pct: 81.4, fix: '5Ps + CDTI Check-Up Clinic' },
  { metric: 'No Digital Payments', pct: 80.0, fix: 'Shop DM Pay + Card Checkout' },
  { metric: 'No Business Bank Acct', pct: 75.0, fix: 'Cashflow & Banking Hygiene' },
  { metric: 'Manual Sales/Inventory', pct: 70.0, fix: 'Wave / Odoo Cloud Setup' },
  { metric: 'No Accounting Software', pct: 65.0, fix: 'Automated Reconciliation' },
  { metric: 'Zero E-Commerce Sales', pct: 55.3, fix: 'Direct-Booking / Anti-OTA Kit' }
];

export const ORBTRONICS_TRACKS = [
  {
    stage: 'Track 1 • Idea & Foundations',
    name: 'Orbtronics LaunchPad',
    url: 'orbtronics.co/innovation-hub/launchpad',
    duration: '6-Week Hybrid Incubator (100% Free via IDB Lab / EU CARIBEquity)',
    curriculum:
      'Week 1 Problem Validation • Week 2 Business Model & Value Prop • Week 3 MVP Testing • Week 4 Finance & Pitching • Weeks 5–6 Live Pitch Days & Founder Labs.',
    forBuilders:
      'Helps first-time Mahaut youth builders validate repeatable software templates discovered during local SME sprints into owned micro-SaaS concepts.',
    forClients:
      'Helps early-stage Mahaut/Dominica micro-entrepreneurs, agro-processors, and GEMS Artisan Market vendors validate digital revenue models before spending capital.'
  },
  {
    stage: 'Track 2 • MVP Velocity',
    name: 'Orbtronics RocketShip',
    url: 'orbtronics.co/innovation-hub/rocketship',
    duration: '4-Week Execution Accelerator + 2-Week Follow-Through (CARIBEquity + Draper Startup House)',
    curriculum:
      '8 Execution Modules: Founder Mode & Traction Metrics • Retention & Sales • Branding, Financial Modeling & Ops • Ecosystem Partnerships & Demo Day.',
    forBuilders:
      'Supports graduating Cohort 1 builder pods spinning out specialized service squads or vertical products (e.g., direct-booking or KYT triage kits) in Phase 2.',
    forClients:
      'Accelerates growth-ready Dominican SMEs and diaspora founders whose MVPs were built by Mahaut pods—driving customer acquisition, pricing, and retention.'
  },
  {
    stage: 'Track 3 • Institutional Scale',
    name: 'Orbtronics MoonShot',
    url: 'orbtronics.co/innovation-hub/moonshot',
    duration: '4-Week Elite Scale Readiness (8 Advanced Modules + 3 Founder Labs + 8-Week Execution)',
    curriculum:
      'Requires live MVP & 3+ mos operating data: Investor Psychology & Deal Mechanics • Diligence Financial Architecture • Governance & Cap Table • VC & Strategic Distribution.',
    forBuilders:
      'Equips The Ansanm Movement itself (already an active Orbtronics ESO client) and top Dominican export IP spin-outs for seed capital and international partnerships in Phase 3.',
    forClients:
      'Prepares established Dominican export enterprises and regional fintech clients for cross-border expansion, corporate partnerships, and institutional financing.'
  }
];

export const DEAL_CIRCLES = [
  {
    shortTab: '1. Mahaut & Shop DM',
    ring: 'Circle 1 • Hyper-Local (Immediate Phase 1)',
    geography: 'Mahaut Constituency Corridor (15 Communities: Canefield, Massacre, Mahaut, Belfast, Warner, Jimmit, Campbell, Tarreau)',
    partners:
      'Mahaut Listening Clinics • Canefield Industrial/Commercial Park MSMEs • Shop DM / Shop DM Pay (Tony Edwards) • Dominica State College (DSC) Talent',
    logoKeys: ['DSC'],
    textPartners: ['Mahaut Corridor MSMEs', 'Canefield Park', 'Shop DM Pay'],
    status: '3 Independent Local SMEs Locked via 2-Step Charter Co-Pay',
    dealSize: '2-Step XCD 2,700 (USD 1,000) Charter Co-Pay (XCD 700 clinic deposit + XCD 2,000 post-Week-2 ROI sign-off)',
    opportunities: [
      '2-Step Charter Co-Pay (Honoring "No Imposed Plan"): Each SME commits XCD 700 upfront to enter the Weeks 1–2 Listening & 5Ps Diagnostic Clinic, with the remaining XCD 2,000 released only upon owner sign-off on the Week-2 ROI blueprint (otherwise refunded).',
      'Merchant Cash-to-Digital Kit (Playbook 1) & Anti-OTA Direct Booking Kit (Playbook 2): Shop DM Pay + Wave/Odoo automated invoicing & inventory, or direct booking eliminating 15%–30% foreign OTA commissions.',
      'Funded 60-Day Post-Launch Warranty (backed by a ring-fenced USD 1,500 reserve) + optional XCD 500–1,350/mo local SLA so local businesses are never abandoned in Month 4.'
    ]
  },
  {
    shortTab: '2. Dominica Private Sector',
    ring: 'Circle 2 • National Dominica (Phase 1–2)',
    geography: 'Roseau & Island-Wide Dominican Private Sector',
    partners:
      'Dominica Association of Industry & Commerce (DAIC / Dominica Chamber) • Local Credit Unions • GEMS Holdings & GEMS Foundation • Epic Communications & Jolly’s Pharmacy Allies',
    logoKeys: ['DAIC', 'DSC'],
    textPartners: [
      'Dominica Credit Unions',
      'GEMS Foundation & Supply Chain',
      'Phillip Nassief Challenge Winners',
      'Epic & Jolly’s Allies'
    ],
    status: 'DAIC Outreach Ready • Partner & Sponsor Conflict Firewall Active',
    dealSize: 'XCD 2,700–13,500 (USD 1,000–5,000) sprints + managed retainers',
    opportunities: [
      'DAIC (Dominica Chamber of Commerce) & credit-union packages: cloud accounting/ERP rollouts, member-onboarding workflows, and "Human Firewall" cyber-hygiene setups.',
      'Digital upgrades for independent Phillip Nassief Entrepreneurship Challenge grant winners (XCD 10k–20k recipients), GEMS Artisan Market vendors, and independent supply-chain SMEs.',
      'Arm’s-Length Partner & Sponsor Firewall: Any enterprise owned by or affiliated with a pilot funding partner, sponsor, or major Dominica corporate group (including GEMS Holdings) participates strictly as a full-rate commercial buyer or uncompensated mentor—never occupying subsidized XCD 2,700 Mahaut SME pilot slots, which are reserved 100% for independent businesses cleared by the Independent Panel.'
    ]
  },
  {
    shortTab: '3. Diaspora (CCAC & DRA)',
    ring: 'Circle 3 • Dominican & Caribbean Diaspora (Immediate Phase 1–2)',
    geography: 'Toronto / Canada, UK & U.S. Diaspora Corporate & Association Networks',
    partners:
      'Council of Caribbean Associations – Canada (CCAC, caribbeancouncilcanada.org) • Dominica Returnees Association (DRA, ~100) • iT.NETWORK (~200) • TalentBank Caribbean / BIPOC Jobs • Force Four Management (Sun Peaks) • The DX Alliance',
    logoKeys: ['CCAC', 'DX_ALLIANCE'],
    textPartners: [
      'DRA (~100 Returnees)',
      'iT.NETWORK (~200)',
      'TalentBank Caribbean / BIPOC Jobs',
      'Force Four Management'
    ],
    status: 'Initial CCAC Board & DRA Talks Complete — Ready to Engage Members',
    dealSize: 'USD 2,500 (XCD 6,750) 4-Week Proof Sprints -> USD 6,000–12,000/mo Squads',
    opportunities: [
      'CCAC Member & Corporate Canada Pipeline: Activating CCAC’s ~10 national Caribbean associations (following Feb 2026 Board alignment with Tornelle Griffith, Cassandra Culpepper, Ingrid King & Ross Cadastre) for USD 2,500 "Barrels-to-Backlogs" Proof Sprints.',
      'Diaspora Commercial Anchors: Scaling Destination Experience Management sprints with Force Four Management / Tourism Sun Peaks and corporate Canada placements via TalentBank Caribbean / BIPOC Jobs.',
      'Community Portal & Returnee Bridge: Migrating CCAC associations, DRA (~100), and iT.NETWORK (~200) from noisy WhatsApp threads onto sovereign Ansanm COS portals + linking CCAC student scholarships to paid Mahaut/diaspora internships.'
    ]
  },
  {
    shortTab: '4. Regional (BCCI, CDFA & FiX27)',
    ring: 'Circle 4 • Regional Allyship, BSOs & Fintech Hub (Immediate Phase 1–2)',
    geography: 'Barbados (~60 Fintechs) & Wider CARICOM / OECS',
    partners:
      'Barbados Chamber of Commerce & Industry (BCCI) • CDFA (caribbeandigitalfinance.org) • FiX27 Lounge with 6ix.studio (Jan 27–29, 2027) • CEDA (BRIDGE Grants) • CARICOM Full Free Movement • OECS CARDTP / CDB • Future Caribbean',
    logoKeys: ['BCCI', 'FIX27', 'STUDIO_6IX', 'CEDA', 'OECS', 'CARICOM'],
    includeCdfa: true,
    textPartners: ['CARDTP Tenders', 'Future Caribbean', 'IFRS 17 Export IP'],
    status: 'Initial BCCI & CDFA Talks Complete — Ready to Engage • Self-Funded FiX27 Lounge Locked',
    dealSize: 'USD 2,500 Fintech Proof Sprints -> USD 6k–15k/mo Squads & CARDTP/BRIDGE Projects',
    opportunities: [
      'BCCI Corporate & Fintech Engagement: Activating ready Barbados Chamber of Commerce & Industry conversations—backed by work-permit-free Dominica–Barbados access under CARICOM Full Free Movement (Oct 2025).',
      'FiX27 CDFA–Ansanm Headshot & Interview Lounge (Jan 27–29, 2027, Barbados — USD 0 Mahaut Pilot Grant Cost): Executed independently via CDFA / DX Alliance resources, earning a 6%–10% BD commission strictly on collected export contracts.',
      'Multilateral & RegTech Wedges: Routing CEDA CDTI / EUR 50k BRIDGE grant recipients, Future Caribbean corporate challenge winners, OECS CARDTP payment-oversight subcontracts, and proven IFRS 17 RegTech exports (strictly outside Dominica & Grenada).'
    ]
  },
  {
    shortTab: '5. NA & EU Payment-Ops / RegTech',
    ring: 'Circle 5 • Target North American & European Markets (Phase 2–3 Scale)',
    geography: 'Canada, European Union (MiCA Jurisdictions), UK & Regulated Digital-Asset Firms',
    partners:
      'Canadian & European Fintech Associations / Trade BSOs • EU MiCA CASPs & Payment Processors • Cloud Carib Sovereign Hosting • The DX Alliance',
    logoKeys: ['DX_ALLIANCE', 'CLOUD_CARIB'],
    textPartners: [
      'NA & EU Trade / Fintech BSOs',
      'Payment-Ops & RegTech Buyers',
      'EU MiCA CASPs / VASPs',
      'AI FinCrime Evaluation Vendors'
    ],
    status: 'Phase 2 Scale Engine (Unlocked by Oct 2026 EU Tax Whitelist + Day-90 Audit)',
    dealSize: 'USD 75/hr (XCD 202.50/hr) Managed 3-Person Squads (53.3% Gross Margin)',
    opportunities: [
      'Fintech Payment-Ops & RegTech Compliance Squads: Payment gateway webhooks, SQL multi-currency settlement reconciliation, AI AML/fraud alert validation, and EU MiCA / U.S. GENIUS Act Travel Rule workflows.',
      'Zero-EOR "Employer-Shield" B2B Contracting: Saving North American and European fintechs USD 399–599/mo per head in EOR fees with zero EU tax-haven defensive withholding penalties.',
      'Contract-to-Hire Remote Placement: Allowing vetted global payment and RegTech firms to convert graduates after 6 months for a 10%–12% fee reinvested into Mahaut Cohort 2+.'
    ]
  }
];

export const STANDARD_DEAL_PACKAGES = [
  {
    tier: 'Package 1 • Local MSME Upgrade',
    channels: 'Mahaut Corridor • DAIC • GEMS Supply Chain',
    price: 'XCD 2,700 (USD 1,000) Co-Pay',
    detail:
      '4-week Cash-to-Digital (Shop DM Pay + Wave/Odoo) or Anti-OTA Direct Booking deployment + 60-day bug-fix warranty + optional XCD 500–1,350/mo local support SLA.'
  },
  {
    tier: 'Package 2 • "Barrels-to-Backlogs" Proof Sprint',
    channels: 'CCAC • DRA • BCCI • CDFA / FiX27 Lounge',
    price: 'USD 2,500 (XCD 6,750) Fixed Sprint',
    detail:
      'Low-risk 4-week B2B sprint sized within corporate department-head discretionary budgets (payment/ERP webhook, KYT workflow, QA suite, or SQL BI dashboard) signed off by a senior diaspora architect.'
  },
  {
    tier: 'Package 3 • Retained Export Squads & Conversion Track',
    channels: 'Corporate Canada (CCAC) • Barbados Fintechs • EU MiCA / Web3',
    price: 'USD 6,000–12,000/mo (USD 75/hr)',
    detail:
      'Senior-supervised 3-person Mahaut pod (53.3% margin over USD 35/hr delivery cost) under Ansanm’s zero-EOR Employer-Shield B2B contract (saving buyers USD 399–599/mo/head in EOR fees) + 10%–12% contract-to-hire conversion track.'
  }
];

export const MASTER_ORG_DIRECTORY = [
  // 1. Core Venture & Anchor Non-Profits
  {
    name: 'Ansanm Platform (ansanm.org)',
    category: 'CORE',
    categoryLabel: 'Core & Anchors',
    dealRole: 'Core Delivery & COS Hub',
    status: 'Live Sovereign Stack',
    isAnsanm: true,
    secondaryPartnerKey: 'MATRIX',
    summary:
      'Sovereign Community Operating System (Next.js 16, ZITADEL, Matrix/Synapse, LiveKit), CDTI Action Layer marketplace, and Mahaut Squads-as-a-Service delivery engine.'
  },
  {
    name: 'The DX Alliance',
    category: 'CORE',
    categoryLabel: 'Core & Anchors',
    dealRole: 'Institutional Contracting Anchor',
    status: 'Active CEDA & CARIBEquity Client',
    partnerKey: 'DX_ALLIANCE',
    summary:
      'Regional digital professionals alliance founded by Dennis Augustine; executing entity on the CEDA Digital Services Provider Platform and active Orbtronics CARIBEquity ESO client.'
  },
  {
    name: 'Caribbean Digital Finance Alliance (CDFA)',
    category: 'CORE',
    categoryLabel: 'Core & Anchors',
    dealRole: 'Fintech Deal & Mentor Bridge',
    status: 'Active Co-Host (caribbeandigitalfinance.org)',
    isCdfa: true,
    summary:
      'Barbados-incorporated non-profit co-founded by Dennis Augustine; co-hosts the fee-waived FiX27 CDFA–Ansanm Lounge and connects regional fintechs, payment rails, and compliance mentors.'
  },

  // 2. Institutional Launch Campaign & ESO Venture Allies
  {
    name: 'CEDA (Caribbean Export Development Agency)',
    category: 'COALITION',
    categoryLabel: 'Launch Coalition & ESO',
    dealRole: 'Launch Campaign & BRIDGE Grants',
    status: 'Committed Launch Partner',
    partnerKey: 'CEDA',
    summary:
      'Co-leads the 15,000+ MSME "Give-to-Get" launch campaign, anchors the 759-firm CDTI diagnostic baseline, and links assessed MSMEs to EUR 50,000 BRIDGE digitization grants.'
  },
  {
    name: 'IDB & IDB Lab (Inter-American Development Bank)',
    category: 'COALITION',
    categoryLabel: 'Launch Coalition & ESO',
    dealRole: 'CDTI & CARIBEquity Funder',
    status: 'Committed Launch & ESO Catalyst',
    partnerKey: 'IDB',
    summary:
      'Championed evolving CDTI into a dynamic two-sided marketplace (Dr. Sylvia Dohnert), co-funds CARIBEquity ESO support, and expressed interest in internal sovereign Matrix coordination.'
  },
  {
    name: 'CTU (Caribbean Telecommunications Union)',
    category: 'COALITION',
    categoryLabel: 'Launch Coalition & ESO',
    dealRole: 'Policy & Sovereign Comms Ally',
    status: 'Executed LOI & Launch Partner',
    partnerKey: 'CTU',
    summary:
      'CARICOM treaty ICT body with executed DX Alliance LOI; co-championed the Sept 2025 CDAPF ministerial resolution and supports launch outreach and sovereign Matrix evaluation.'
  },
  {
    name: 'Cloud Carib',
    category: 'COALITION',
    categoryLabel: 'Launch Coalition & ESO',
    dealRole: 'Sovereign Cloud & Enterprise Co-Sell',
    status: 'Committed Launch Partner',
    partnerKey: 'CLOUD_CARIB',
    summary:
      'Regional Tier-3 sovereign cloud and hurricane-resilient disaster recovery partner supporting the launch campaign and regulated public/financial hosting.'
  },
  {
    name: 'UWI (The University of the West Indies)',
    category: 'COALITION',
    categoryLabel: 'Launch Coalition & ESO',
    dealRole: 'Graduate Pipeline & Launch Ally',
    status: 'MOU Renewal Slated (Phase 0 / Q1 2027)',
    partnerKey: 'UWI',
    summary:
      'Committed launch campaign ally; inactive prior DX Alliance MOU is scheduled for Q1 2027 renewal around student/graduate internships, pragmatic AI/fintech curriculum, and ESO incubation.'
  },
  {
    name: 'Orbtronics ESO',
    category: 'COALITION',
    categoryLabel: 'Launch Coalition & ESO',
    dealRole: '3 Free ESO Tracks & St. Lucia Ally',
    status: 'Active CARIBEquity ESO Partner',
    partnerKey: 'ORBTRONICS',
    summary:
      'Delivers 100% free LaunchPad (6-wk), RocketShip (4-wk), and MoonShot (8-module) venture tracks for builders and SME clients; conditionally open to serving as Ring 3 Ansanm St. Lucia node.'
  },
  {
    name: 'EU Global Gateway & Draper Startup House Caribbean',
    category: 'COALITION',
    categoryLabel: 'Launch Coalition & ESO',
    dealRole: 'ESO Co-Funding & Accelerator Network',
    status: 'Active via CARIBEquity / RocketShip',
    summary:
      'European Union co-funds CARIBEquity alongside IDB Lab (while EU Council confirmed Dominica’s Oct 9, 2026 green tax-whitelist status); Draper Startup House co-anchors Orbtronics RocketShip.'
  },

  // 3. Demand-Side Deal Flow BSOs, Diaspora & Commercial Pipelines
  {
    name: 'CCAC (Council of Caribbean Associations – Canada)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 3 Diaspora Deal & Corporate Bridge',
    status: 'Initial Talks Complete — Ready to Engage',
    partnerKey: 'CCAC',
    summary:
      'Umbrella federation of ~10 national Caribbean associations in Canada (caribbeancouncilcanada.org; Ross Cadastre past President). Ready to mobilize members for USD 2,500 Proof Sprints, corporate Canada intros, scholarships-to-internships, and COS portals.'
  },
  {
    name: 'BCCI (Barbados Chamber of Commerce & Industry)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 4 Regional Corporate & SME Demand',
    status: 'Initial Talks Complete — Ready to Engage',
    partnerKey: 'BCCI',
    summary:
      'Premier Barbadian private-sector chamber; initial Ansanm Hub discussions completed and ready to connect Barbadian enterprises and fintech-adjacent firms to Ansanm pods.'
  },
  {
    name: 'DAIC (Dominica Association of Industry & Commerce)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 2 National Dominica Demand BSO',
    status: 'Priority Dominica Chamber Partner',
    partnerKey: 'DAIC',
    summary:
      'Dominica’s Chamber of Commerce; primary national demand channel for scaling XCD 2,700–13,500 cloud accounting, payment integration, and cyber-hygiene upgrades across Dominican enterprises.'
  },
  {
    name: 'FiX27 (FinTech Islands) & Studio 6ix (6ix.studio)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 4 Executive Fintech Lead Capture',
    status: 'Sponsor Fees Waived • Self-Funded via CDFA / DX Alliance',
    partnerKey: 'FIX27',
    secondaryPartnerKey: 'STUDIO_6IX',
    summary:
      'Hosting the fee-waived CDFA–Ansanm Headshot & Interview Lounge in Barbados (Dennis Augustine & photographer Galina Chernyshova, 6ix.studio) at USD 0 Mahaut pilot grant cost—reimbursed solely via a 6%–10% BD commission on collected export contracts.'
  },
  {
    name: 'Mahaut Corridor MSMEs & Canefield Industrial Park',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 1 Hyper-Local Pilot Clients',
    status: '3 Co-Paying SMEs Locked Pre-Day 1',
    summary:
      'Agro-processors, manufacturers, retailers, and eco-tour/dive guides across Mahaut’s 15 communities setting Cohort 1 priorities via Weeks 1–2 Listening Clinics.'
  },
  {
    name: 'GEMS Holdings & GEMS Foundation',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 1–2 Local SME & Supply-Chain Synergy',
    status: 'Complementary Non-Duplicative Ally',
    summary:
      'Hospitality School, Phillip Nassief Entrepreneurship Challenge (XCD 10k–20k seed winners), Artisan Market, and Fort Young / Secret Bay supply-chain vendors gaining affordable digital & anti-OTA upgrades.'
  },
  {
    name: 'DRA (Dominica Returnees Association — ~100 Members)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 3 On-Island Diaspora & Mentor Bridge',
    status: 'Warm Early-Adopter Community',
    summary:
      'Active network of ~100 Dominican returnees (Dennis Augustine serves on founding subcommittee) providing local mentorship, diaspora SME referrals, and early Ansanm COS forum adoption.'
  },
  {
    name: 'Shop DM / Shop DM Pay (Tony Edwards)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 1–2 Local Payment Rail & Mentor',
    status: 'Verbal Mentorship Alignment',
    summary:
      'Dominican e-commerce and digital payment platform integrated into local SME Cash-to-Digital kits to cure the 80% regional digital-payment acceptance gap.'
  },
  {
    name: 'Force Four Management / Tourism Sun Peaks',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 3–5 Canadian Export Anchor',
    status: '2027 Implementation Partner',
    summary:
      'Canadian Destination Experience Management (DEM) commercial partner providing export sprint demand and reusable eco-tourism itinerary/direct-booking architecture for Dominica.'
  },
  {
    name: 'TalentBank Caribbean / BIPOC Jobs & Brydon Gama',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 3–5 Canadian Corporate Placement',
    status: 'Led by Co-Leader Ross Cadastre',
    summary:
      'North American recruitment and corporate diversity procurement channel steering Canadian enterprise Squads and contract-to-hire placements to trained Dominican pods.'
  },
  {
    name: 'Future Caribbean (Commission a Challenge)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 4 Corporate Buildathon Feeder',
    status: 'Complementary Regional Ally',
    summary:
      'Lily Dash’s regional corporate challenge engine (400+ builders); post-sprint corporate prototypes route cleanly into Ansanm managed Squads and Orbtronics incubation.'
  },
  {
    name: 'Anonymized Dominican/Grenadian Insurer (IFRS 17 IP)',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 4 Regional RegTech Export Proof',
    status: 'Live Reference IP (Strict Non-Compete Guardrail)',
    summary:
      'Proven IFRS 17 insurance compliance solution built by our team; strictly anonymized locally and evangelized solely to insurers OUTSIDE Dominica and Grenada after a respectful interval.'
  },
  {
    name: 'NA & EU Trade Chambers, Nearshore Fintechs & MiCA Web3 Firms',
    category: 'DEAL_FLOW',
    categoryLabel: 'Deal Flow & BSOs',
    dealRole: 'Circle 5 High-Margin FX Squad Buyers',
    status: 'Phase 2–3 Export Engine (USD 75/hr)',
    summary:
      'Canadian/European nearshore payment processors, EU MiCA CASPs, and borderless crypto exchanges contracting KYT, AML alert-triage, and payment-API pods via Employer-Shield B2B agreements.'
  },

  // 4. Dominica Talent, Academic & Local Infrastructure Ecosystem ("Otherwise")
  {
    name: 'Dominica State College (DSC)',
    category: 'DOMINICA_ECO',
    categoryLabel: 'Dominica & Local Allies',
    dealRole: 'Primary Local Graduate Talent Feeder',
    status: 'Non-Duplicative Apprenticeship Bridge',
    partnerKey: 'DSC',
    summary:
      'Supplies computer science, IT, accounting, and business graduates into Mahaut cohorts—adding last-mile enterprise AI workflows, DevOps, and billed client portfolios without duplicating degrees.'
  },
  {
    name: 'iT.NETWORK (~200 Dominican & Diaspora Technologists)',
    category: 'DOMINICA_ECO',
    categoryLabel: 'Dominica & Local Allies',
    dealRole: 'Peer Tech Community & Early COS Adopter',
    status: 'Warm Community (Ayo Andrew & Jovan Alleyne)',
    summary:
      'Grassroots network of ~200 Dominican and diaspora IT practitioners seeking structured collaboration beyond WhatsApp noise and supporting peer mentorship.'
  },
  {
    name: 'ECCB (Eastern Caribbean Central Bank) & ECPCGC',
    category: 'DOMINICA_ECO',
    categoryLabel: 'Dominica & Local Allies',
    dealRole: 'Youth AI Camp Feeder & OECS Financial Rules',
    status: 'Ecosystem Alignment',
    summary:
      'Ansanm picks up alumni after ECCB Generative AI & Python Summer Camps, aligns with OECS/ECCU VABA & payment standards, and leverages ECPCGC SME credit-guarantee literacy.'
  },
  {
    name: 'Cerca Technology',
    category: 'DOMINICA_ECO',
    categoryLabel: 'Dominica & Local Allies',
    dealRole: 'Enterprise Systems Benchmark & Synergy',
    status: '250+ Implementations Benchmark',
    summary:
      'Exemplifies disciplined Dominican-led enterprise supply-chain execution across 20+ countries and prospective in-kind technical/infrastructure synergy.'
  },
  {
    name: 'Epic Communications & Jolly’s Pharmacy (Charles Grant)',
    category: 'DOMINICA_ECO',
    categoryLabel: 'Dominica & Local Allies',
    dealRole: 'Prospective Local Compute & Sovereign AI Allies',
    status: 'Warm Discussions (Met at UNDP AI Consultation)',
    summary:
      'Local Dominican telecom/compute operator and pioneering domestic sovereign-AI business leader engaged for prospective Ring 2–3 local hosting synergies (commercial terms TBD).'
  },
  {
    name: 'Sam & Lena Augustine Memorial Centre / YMCA Vision',
    category: 'DOMINICA_ECO',
    categoryLabel: 'Dominica & Local Allies',
    dealRole: 'Ancillary Community Asset (Ring-Fenced)',
    status: 'Zero Phase 1 Cash / Strict Governance Separation',
    summary:
      'Long-term community-asset vision in Mahaut honored diplomatically and kept 100% financially and operationally separate from Phase 1 pilot funds.'
  },

  // 5. Regional Mobility, Multilateral, Policy & Sovereign Tech ("Otherwise")
  {
    name: 'CARICOM (Full Free Movement Regime — Oct 2025)',
    category: 'POLICY_TECH',
    categoryLabel: 'Policy, Mobility & Public',
    dealRole: 'Work-Permit-Free Regional Mobility',
    status: 'Active Treaty Right (Dominica <-> Barbados)',
    partnerKey: 'CARICOM',
    summary:
      'Grants Dominican citizens indefinite work-permit-free right to live, work, and serve clients across Barbados (~60 fintechs), Belize, and St. Vincent & the Grenadines.'
  },
  {
    name: 'OECS, World Bank CARDTP & Caribbean Development Bank (CDB)',
    category: 'POLICY_TECH',
    categoryLabel: 'Policy, Mobility & Public',
    dealRole: 'Regional Literacy Complement & DPI Tenders',
    status: 'Aligned with OECS DG Dr. Didacus Jules',
    partnerKey: 'OECS',
    summary:
      'Complements Dominica’s World Bank CARDTP literacy investments at the commercial apprenticeship layer while targeting regional payment-system oversight and DPI consulting tenders.'
  },
  {
    name: 'WDG (World Digital Governance) & UNDP (Laura Hildebrandt)',
    category: 'POLICY_TECH',
    categoryLabel: 'Policy, Mobility & Public',
    dealRole: 'AI Policy Moat & Treaty Certification',
    status: 'CDAPF Resolution Passed (Sept 2025)',
    summary:
      'Positions Ansanm toward becoming the world’s first WDG-certified sovereign platform ahead of a 2027 regional treaty, backed by ongoing UNDP CDAPF evaluation dialogue.'
  },
  {
    name: 'CaribNOG, ICANN Security Context & Credential Bodies (ACAMS / PCI-DSS)',
    category: 'POLICY_TECH',
    categoryLabel: 'Policy, Mobility & Public',
    dealRole: 'Redundant Hosting & Phase 2 Gatekeeper Certs',
    status: 'Guided by Niel Harper, David Mathurin & Tye Bernard',
    summary:
      'CaribNOG network operator ties for regionally redundant green compute, paired with Phase 2 margin-funded CASS, ACAMS (CCAS/CAMS), PMP, and PCI-DSS QSA certifications.'
  },
  {
    name: 'Government of Dominica (Non-Partisan PPP, Labour Division & IRD)',
    category: 'POLICY_TECH',
    categoryLabel: 'Policy, Mobility & Public',
    dealRole: '10% Flat PIT, Work Permits & Phase 2 PPP',
    status: 'PM Invited Proposal ("We Will Await Your Proposal")',
    summary:
      'Enacted Dominica’s flat 10% Personal Income Tax effective Jan 1, 2027 (with Oct 9, 2026 EU tax-whitelist green status), administers USD 295/yr Specialist Work Permits & WIN visas, and invited a non-partisan Phase 2 public-private proposal backed by audited Mahaut pilot results.'
  }
];
