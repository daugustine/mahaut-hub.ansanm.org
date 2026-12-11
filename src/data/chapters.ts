import { Compass, Scale, Handshake, GraduationCap, Calendar, TrendingUp, ShieldCheck, BookOpen } from 'lucide-react';
import { DOSSIER_TITLE, GLOSSARY_ITEMS, sections } from './dossier';

const navigation = [
  { id: 'exec-summary', shortTitle: 'Pitch & Executive Summary', icon: Compass, tool: 'Pilot at a Glance' },
  { id: 'msme-remote-balance', shortTitle: 'The Business Case', icon: Scale, tool: 'Explore the business model' },
  { id: 'coalition-eso-deals', shortTitle: 'Partners & Customers', icon: Handshake, tool: 'Explore the partner directory' },
  { id: 'dual-curriculum', shortTitle: 'Training Builders & Owners', icon: GraduationCap },
  { id: 'phases-dates-budget', shortTitle: 'Timeline, Budget & Day-90 Gates', icon: Calendar, tool: 'Compare pilot budgets' },
  { id: 'fintech-tax-mentors', shortTitle: 'Fintech, Tax & Mentors', icon: TrendingUp, tool: 'Try the relocation calculator' },
  { id: 'team-governance', shortTitle: 'Leadership & Governance', icon: ShieldCheck, tool: 'Meet the team' },
  { id: 'executive-glossary', shortTitle: `Glossary (${GLOSSARY_ITEMS.length})`, icon: BookOpen },
];

if (sections.length !== navigation.length) throw new Error('Dossier sections and chapter navigation do not match');
export const CHAPTERS = navigation.map((chapter, i) => ({
  ...chapter,
  num: String(i).padStart(2, '0'),
  title: i === 0 ? DOSSIER_TITLE : sections[i].title,
  nodes: sections[i].nodes,
}));
