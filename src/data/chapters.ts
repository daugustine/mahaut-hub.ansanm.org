import {
  Compass,
  MapPin,
  Layers,
  Handshake,
  SearchCheck,
  Calendar,
  TrendingUp,
  BookOpen,
} from 'lucide-react';
import { DOSSIER_SUBTITLE, DOSSIER_TITLE, GLOSSARY_ITEMS, sections } from './dossier';

const navigation = [
  {
    id: 'exec-summary',
    shortTitle: 'Executive Summary',
    icon: Compass,
    tool: '120-Day Launch Snapshot',
  },
  {
    id: 'strategic-context',
    shortTitle: 'Part 1: Strategic Context & Mahaut',
    icon: MapPin,
    tool: 'Demand & Mahaut Asset Explorer',
  },
  {
    id: 'ansanm-dxm-architecture',
    shortTitle: 'Part 2: Ansanm DXM & DXP Product',
    icon: Layers,
    tool: 'DXM & 3-Tier Readiness Explorer',
  },
  {
    id: 'strategic-alliance',
    shortTitle: 'Part 3: Four-Pillar Consortium',
    icon: Handshake,
    tool: 'Consortium Bench & Firewalls',
  },
  {
    id: 'phase-0-discovery',
    shortTitle: 'Part 4: Phase 0 Discovery (USD 16.5k)',
    icon: SearchCheck,
    tool: 'Phase 0 Fee & Tranche Modeler',
  },
  {
    id: 'phases-budget-roadmap',
    shortTitle: 'Part 5: 120-Day Delivery & Hub Budget',
    icon: Calendar,
    tool: 'Compare Phase 1 Hub Budgets',
  },
  {
    id: 'appendices-underwriting',
    shortTitle: 'Appendices A–C: Economics, NEP & Tax',
    icon: TrendingUp,
    tool: 'Unit Economics & NEP Lab',
  },
  {
    id: 'executive-glossary',
    shortTitle: `Appendix D: Glossary (${GLOSSARY_ITEMS.length})`,
    icon: BookOpen,
  },
];

if (sections.length !== navigation.length) {
  throw new Error(
    `Dossier sections (${sections.length}) and chapter navigation (${navigation.length}) do not match`
  );
}

export { DOSSIER_SUBTITLE, DOSSIER_TITLE };

export const CHAPTERS = navigation.map((chapter, i) => ({
  ...chapter,
  num: String(i).padStart(2, '0'),
  partLabel: sections[i].partLabel,
  title: i === 0 ? DOSSIER_TITLE : sections[i].title,
  subtitle: i === 0 ? DOSSIER_SUBTITLE : undefined,
  nodes: sections[i].nodes,
}));
