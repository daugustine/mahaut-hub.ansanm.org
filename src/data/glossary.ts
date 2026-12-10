import { GLOSSARY_ITEMS, type GlossaryEntry } from './dossier';
export { GLOSSARY_ITEMS, GLOSSARY_CATEGORIES } from './dossier';

// Compound glossary labels are often written as individual names in the prose.
const aliases: Record<string, string[]> = {
  '5Ps Methodology': ['5Ps Framework', '5Ps'],
  ACAMS: ['CAMS', 'CCAS', 'CASS'],
  'AML, KYC, KYT & Travel Rule': ['AML', 'KYC', 'KYT', 'Travel Rule'],
  'Architecture-First AI': ['Vibe Coding'],
  'Blue Team / Red Team': ['Blue Team', 'Red Team'],
  'BRIDGE Grant': ['BRIDGE grants', 'BRIDGE'],
  BSO: ['BSOs'],
  'BYOD & Community Loaner Pool': ['BYOD', 'Community Loaner Pool', 'Bring Your Own Device', 'Bring-Your-Own-Device'],
  'CARICOM Full Free Movement': ['CARICOM', 'Full Free Movement'],
  'Dominica 10% Flat Personal Income Tax': ['PIT', '10% flat income tax', '10% flat PIT'],
  'DSC & UWI': ['DSC', 'Dominica State College', 'UWI', 'University of the West Indies'],
  'Dynamic Equity': ['Slicing Pie'],
  'ECCB & ECPCGC': ['ECCB', 'ECPCGC', 'Eastern Caribbean Central Bank', 'Eastern Caribbean Partial Credit Guarantee Corporation'],
  'Employer-Shield B2B Contract': ['Employer-Shield', 'EOR', 'Employer-of-Record', 'Permanent Establishment'],
  ESO: ['ESOs'],
  'EU Cooperative Tax Whitelist': ['EU tax whitelist', 'EU tax-whitelist'],
  FEIE: ['Foreign Earned Income Exclusion'],
  'FiX27 & CDFA–Ansanm Lounge': ['FiX27', 'FiX27 Lounge', 'CDFA–Ansanm Headshot & Interview Lounge', 'FinTech Islands'],
  'Force Four Management & Future Caribbean': ['Force Four Management', 'Future Caribbean'],
  'GEMS Foundation & Supply Chain': ['GEMS Foundation', 'GEMS Foundation / Supply Chain'],
  'GENIUS Act': ['MiCA'],
  '"Give-to-Get" Launch Campaign': ['Give-to-Get'],
  'IFRS 17 RegTech IP': ['IFRS 17'],
  'Independent 3-Person Panel & Day-90 Audit': ['Independent 3-Person Selection Panel', 'Independent 3-Person Panel', 'Day-90 Audit', 'Independent Day-90 Financial & Impact Audit'],
  'Lean "5 Whys"': ['5 Whys'],
  'Matrix / Synapse': ['Matrix', 'Synapse', 'Ansanm Chat'],
  'Orbtronics LaunchPad, RocketShip & MoonShot': ['Orbtronics', 'LaunchPad', 'RocketShip', 'MoonShot'],
  OTA: ['OTAs', 'Online Travel Agencies'],
  'PCI-DSS ISA / QSA': ['PCI-DSS', 'ISA', 'QSA'],
  'Post-CBI Fiscal Transition': ['Post-CBI', 'CBI', 'Citizenship by Investment'],
  'SAFE & 12%–15% Youth/Builder Carve-Out': ['SAFE', 'Secretariat & Youth Builder Ownership Pool'],
  'Shop DM / Shop DM Pay': ['Shop DM', 'Shop DM Pay'],
  'Specialist Work Permit vs. Work in Nature': ['Specialist Work Permit', 'Work in Nature', 'WIN Visa', 'WIN'],
  'Squads-as-a-Service': ['Squad', 'Squads'],
  'Statutory Residence Test': ['SRT', 'Factual Non-Residency'],
  VABA: ['VASP', 'CASP', 'WDG', 'World Digital Governance'],
  'XCD / USD Fixed Peg': ['XCD', 'USD', 'Eastern Caribbean Dollar'],
};

const byName = new Map<string, GlossaryEntry>();
for (const item of GLOSSARY_ITEMS) {
  const base = item.term.split(' (')[0];
  const expansion = /^[\w.]+ \(([^()]+)\)$/.exec(item.term)?.[1];
  for (const name of [item.term, base, expansion, ...(aliases[base] ?? [])]) {
    if (name) byName.set(name.toLowerCase(), item);
  }
}

const names = [...byName.keys()].sort((a, b) => b.length - a.length)
  .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const termPattern = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${names.join('|')})(?![\\p{L}\\p{N}_])`, 'giu');

export function* glossaryMatches(text: string) {
  for (const match of text.matchAll(termPattern)) {
    const word = match[0];
    if (/^(safe|win)$/i.test(word) && word !== word.toUpperCase()) continue;
    yield { index: match.index, word, entry: byName.get(word.toLowerCase())! };
  }
}
