import { GLOSSARY_ITEMS, type GlossaryEntry } from './dossier';
export { GLOSSARY_ITEMS, GLOSSARY_CATEGORIES } from './dossier';

// Compound glossary labels in Appendix D are often written as individual names or acronyms in prose.
const aliases: Record<string, string[]> = {
  '5Ps & Lean "5 Whys"': ['5Ps Methodology', '5Ps', 'Lean "5 Whys"', '5 Whys'],
  'Ansanm COS': [
    'Community Operating System',
    'COS',
    'Ansanm Chat',
    'Matrix',
  ],
  'Ansanm DXM & DXP': [
    'Ansanm DXM',
    'Destination Experience Management',
    'DXM',
    'Destination Experience Platform',
    'DXP',
  ],
  'Architecture-First AI': [
    'Architecture-First AI-Assisted Custom Code',
    'vibe coding',
  ],
  'BCCI, CCAC, DAIC & DRA': [
    'BCCI',
    'Barbados Chamber of Commerce & Industry',
    'CCAC',
    'Council of Caribbean Associations – Canada',
    'DAIC',
    'Dominica Association of Industry & Commerce',
    'Dominica Chamber',
    'DRA',
    'Dominica Returnees Association',
  ],
  'BRIDGE Grant & CDTI': [
    'BRIDGE Grant',
    'BRIDGE grants',
    'BRIDGE',
    'CDTI',
    'Caribbean Digital Transformation Institute',
    'CEDA',
    'Caribbean Export Development Agency',
    'Caribbean Export',
    'IDB',
    'IDB Lab',
    'Inter-American Development Bank',
  ],
  'CARIBEquity & Orbtronics': [
    'CARIBEquity',
    'Orbtronics',
    'LaunchPad',
    'RocketShip',
    'MoonShot',
    'Draper Startup House Caribbean',
  ],
  'CARICOM Full Free Movement': ['CARICOM', 'Full Free Movement'],
  CDFA: ['Caribbean Digital Finance Alliance', 'FiX27'],
  'Concierge MVP': ['Lean Concierge', 'The Lean Startup'],
  'Dynamic Equity': ['Slicing Pie'],
  'Employer-Shield B2B Contract': [
    'Employer-Shield',
    'EOR',
    'Employer-of-Record',
    'Employer of Record',
    'Permanent Establishment',
  ],
  'EU Cooperative Tax Whitelist': ['EU tax-whitelist', 'EU tax whitelist'],
  'Force Four Management & Immedia PR': [
    'Force Four Management',
    'Force Four',
    'Immedia PR',
    'Heather Kirk',
    'Greg Albrecht',
    'BTMI',
    'Barbados Tourism Marketing Inc.',
    'Carib Padel',
  ],
  'Human Firewall': ['MFA', 'multi-factor authentication'],
  'Independent 3-Person Panel & Day-120 Audit': [
    'Independent 3-Person Selection Panel',
    'Independent 3-Person Panel',
    'Independent Day-120 Audit',
    'Day-120 Audit',
  ],
  'NEP & 2026–2028 Employment Tax Rebate': [
    'National Employment Programme',
    'NEP',
    '2026–2028 Employment Tax Rebate',
    'Employment Tax Rebate',
  ],
  PayFac: ['Payment Facilitator', 'Payment Facilitation'],
  'Shop DM Pay & PowerTranz': ['Shop DM Pay', 'Shop DM', 'PowerTranz', 'IIPS', 'BimPay'],
  'Squads-as-a-Service': [
    'Ansanm Export Squads',
    'Export Squads',
    'Ansanm Squads',
    'Squads',
    'Squad',
  ],
  'Universal Sponsor Conflict Firewall': [
    'Universal Sponsor & Partner Conflict Firewall',
    'Conflict Firewall',
  ],
};

const byName = new Map<string, GlossaryEntry>();
for (const item of GLOSSARY_ITEMS) {
  const base = item.term.split(' (')[0].trim();
  const expansion = /^[\w.\s&-]+ \(([^()]+)\)$/.exec(item.term)?.[1];
  for (const name of [item.term, base, expansion, ...(aliases[base] ?? []), ...(aliases[item.term] ?? [])]) {
    if (name) byName.set(name.toLowerCase(), item);
  }
}

const names = [...byName.keys()]
  .sort((a, b) => b.length - a.length)
  .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const termPattern = new RegExp(
  `(?<![\\p{L}\\p{N}_])(?:${names.join('|')})(?![\\p{L}\\p{N}_])`,
  'giu'
);

export function* glossaryMatches(text: string) {
  for (const match of text.matchAll(termPattern)) {
    const word = match[0];
    if (/^(cos|mfa|eor|nep)$/i.test(word) && word !== word.toUpperCase()) continue;
    yield { index: match.index, word, entry: byName.get(word.toLowerCase())! };
  }
}
