import {
  Compass,
  Scale,
  Handshake,
  GraduationCap,
  Calendar,
  TrendingUp,
  Calculator,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { GLOSSARY_ITEMS } from './glossary';

// ============================================================================
// Structured Data: 9 Rational Chapters Aligned with Master Dossier (00 -> 08)
// ============================================================================
export const CHAPTERS = [
  {
    id: 'exec-summary',
    num: '00',
    shortTitle: 'Executive Summary',
    title: 'From Mahaut, With Love: Creating Opportunities for Mahaut Youth & Growing Businesses Across Dominica and Our Diaspora',
    subtitle:
      'Prepared for Prospective Strategic, Philanthropic, Private-Sector, Institutional & Constituency Partners • Prepared by Dennis Augustine (Founder, The Ansanm Movement & Co-Founder, CDFA) • December 2026 Multi-Partner Edition.',
    icon: Compass
  },
  {
    id: 'msme-remote-balance',
    num: '01',
    shortTitle: 'Local vs. Global Balance',
    title: 'Balancing High-Paying Remote Work with Mahaut & Dominica MSME Needs',
    subtitle:
      'How CEDA research across 759 Caribbean MSMEs shapes a cross-subsidized engine where global export earnings make local digitization affordable.',
    icon: Scale
  },
  {
    id: 'coalition-eso-deals',
    num: '02',
    shortTitle: 'Partners, ESO & Deal Flow',
    title: 'Launch Coalition, Orbtronics ESO Tracks & Concentric Deal Pipeline',
    subtitle:
      'Uniting CEDA, IDB, CTU, Cloud Carib, UWI, Orbtronics (LaunchPad, RocketShip, MoonShot), CDFA, DAIC, BCCI, and CCAC from hyper-local wins outward.',
    icon: Handshake
  },
  {
    id: 'dual-curriculum',
    num: '03',
    shortTitle: 'Builder & Client Curricula',
    title: 'Dual-Sided Curriculum: Empowering Both Youth Builders & MSME Clients',
    subtitle:
      'Synchronized 12-week applied tracks so Mahaut youth ship enterprise-grade work while local business owners turn digital tools into sustained cashflow.',
    icon: GraduationCap
  },
  {
    id: 'phases-dates-budget',
    num: '04',
    shortTitle: 'Phases, Dates & Budget',
    title: 'Reconciled 2027–2028 Phases, Calendar & Two-Tier Catalytic Budget',
    subtitle:
      'Achievable proof gates starting with a USD 28k gross / USD 20k net Lean Core Mahaut pilot—plus an optional +USD 25k Founder, Curriculum & Contingency module (USD 45k net full package).',
    icon: Calendar
  },
  {
    id: 'fintech-tax-mentors',
    num: '05',
    shortTitle: 'Fintech, RegTech & 10% Tax',
    title: 'Fintech Payment-Ops, RegTech Arbitrage & Phase 2 Skills-Transfer Tax Magnet',
    subtitle:
      'Capturing North American and European payment-ops & RegTech demand while pairing Dominica’s 2027 10% flat PIT with a mandatory 1:3 Dominican youth understudy ratio.',
    icon: TrendingUp
  },
  {
    id: 'unit-economics',
    num: '06',
    shortTitle: 'Unit Economics Lab',
    title: 'Interactive Unit Economics, Utilization & Cross-Subsidy Stress-Tester',
    subtitle:
      'Test export Squad utilization, local MSME retainers, lean hub break-even (~USD 21,940/mo [XCD 59,238/mo] at 68% utilization across 2 export pods), and self-funded Phase 2 youth credentials.',
    icon: Calculator
  },
  {
    id: 'team-governance',
    num: '07',
    shortTitle: 'Team & Governance',
    title: 'Core Team, Strict Conflict-of-Interest Hygiene & The Mahaut Covenant',
    subtitle:
      'Seasoned Dominican and diaspora builders, independent selection and Day-90 audit guardrails, and an intentional 24-month succession plan.',
    icon: ShieldCheck
  },
  {
    id: 'executive-glossary',
    num: '08',
    shortTitle: `Full Glossary (${GLOSSARY_ITEMS.length})`,
    title: 'Comprehensive Executive Glossary of Terms, Partners & Acronyms',
    subtitle:
      `Single-source-of-truth plain-English definitions covering all ${GLOSSARY_ITEMS.length} commercial, technical, regulatory, tax, ESO, and BSO terms across the proposal.`,
    icon: BookOpen
  }
];
