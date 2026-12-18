import { parser, RuleType, type MarkdownToJSX } from 'markdown-to-jsx/react';
import manuscript from './dossier.md?raw';

export type DossierNode = MarkdownToJSX.ASTNode;
export interface GlossaryEntry {
  term: string;
  category: string;
  def: string;
}

export interface DossierSection {
  partLabel: string;
  title: string;
  nodes: DossierNode[];
}

function inlineText(nodes: DossierNode[]): string {
  return nodes
    .map((node) => {
      if ('text' in node) return node.text.replace(/<br\s*\/?>/gi, ' ');
      if ('children' in node) return inlineText(node.children);
      throw new Error('Unexpected non-text content in a dossier heading or glossary cell');
    })
    .join('')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function inferGlossaryCategory(term: string, def: string): string {
  if (/DXM|DXP|COS|Architecture-First|Concierge MVP|Human Firewall/i.test(term)) {
    return 'DXM, Platform & AI';
  }
  if (/Force Four|Immedia|BCCI|CCAC|DAIC|BRIDGE|CDTI|CARIBEquity|Orbtronics|CDFA/i.test(term)) {
    return 'Consortium, Chambers & ESO';
  }
  if (/NEP|Employment Tax Rebate|CARICOM|Employer-Shield|Whitelist|PayFac|Shop DM|PowerTranz|Squads/i.test(term)) {
    return 'Payments, Squads & Tax';
  }
  if (/5Ps|Dynamic Equity|Panel|Audit|Firewall/i.test(term) || /governance/i.test(def)) {
    return 'Governance & Methodology';
  }
  return 'DXM, Platform & AI';
}

// Convert display-math architecture equation into a structured diagram marker,
// then convert inline LaTeX currency labels, percentages, and comparison symbols.
const readable = manuscript
  .replace(/\$\$[\s\S]*?\$\$/g, '\n\n[[DXM_FLOW_DIAGRAM]]\n\n')
  .replace(/\(\+\$25\\text\{k\}\$\)/g, '(+USD 25k)')
  .replace(/\$([^$\n]+)\$/g, (_, math: string) =>
    math
      .replace(/\\text\{([^}]+)\}/g, '$1')
      .replace(/\\%/g, '%')
      .replace(/\\ge\b/g, '≥')
      .replace(/\\approx\b/g, '≈')
      .replace(/\\longrightarrow\b/g, '→')
      .replace(/\\rightarrow\b/g, '→')
      .replace(/\\times\b/g, '×')
      .replace(/ {2,}/g, ' ')
  );

const [heading, ...rest] = parser(readable, {
  disableParsingRawHTML: true,
  disableAutoLink: true,
});
if (heading?.type !== RuleType.heading || heading.level !== 1) {
  throw new Error('Expected the dossier to start with its level-1 title');
}
export const DOSSIER_TITLE = inlineText(heading.children);

let body = rest;
export let DOSSIER_SUBTITLE = '';
if (body[0]?.type === RuleType.heading && body[0].level === 3) {
  DOSSIER_SUBTITLE = inlineText(body[0].children);
  body = body.slice(1);
}

export const sections: DossierSection[] = [];
const execNodes: DossierNode[] = [];
sections.push({
  partLabel: 'Executive Summary',
  title: DOSSIER_TITLE,
  nodes: execNodes,
});

let currentNodes = execNodes;
let inAppendices = false;

for (const node of body) {
  if (node.type === RuleType.breakThematic) continue;

  if (node.type === RuleType.heading && node.level === 1) {
    const raw = inlineText(node.children);
    const partMatch = /^PART\s+(\d+):\s*(.+)$/i.exec(raw);
    if (partMatch) {
      currentNodes = [];
      sections.push({
        partLabel: `Part ${partMatch[1]}`,
        title: partMatch[2],
        nodes: currentNodes,
      });
      continue;
    }
    if (/^APPENDICES:/i.test(raw)) {
      inAppendices = true;
      currentNodes = [];
      sections.push({
        partLabel: 'Appendices A–C',
        title:
          'Underwriting Drill-Down: Unit Economics, NEP Sensitivity, Demand Pipeline & 2027 Tax Advantage',
        nodes: currentNodes,
      });
      continue;
    }
  }

  if (inAppendices && node.type === RuleType.heading && node.level === 2) {
    const raw = inlineText(node.children);
    if (/^Appendix\s+D:/i.test(raw)) {
      currentNodes = [];
      sections.push({
        partLabel: 'Appendix D',
        title: raw.replace(/^Appendix\s+D:\s*/i, ''),
        nodes: currentNodes,
      });
      continue;
    }
  }

  currentNodes.push(node);
}

const glossaryTable = sections.at(-1)?.nodes.find((node) => node.type === RuleType.table);
if (glossaryTable?.type !== RuleType.table || !glossaryTable.cells.length) {
  throw new Error('Expected a glossary table in Appendix D');
}

export const GLOSSARY_ITEMS: GlossaryEntry[] = glossaryTable.cells.map((row) => {
  if (row.length === 2) {
    const [term, def] = row.map(inlineText);
    if (!term || !def) throw new Error(`Incomplete dossier glossary row: ${term}`);
    return { term, category: inferGlossaryCategory(term, def), def };
  }
  if (row.length === 3) {
    const [term, category, def] = row.map(inlineText);
    if (!term || !category || !def) throw new Error(`Incomplete dossier glossary row: ${term}`);
    return { term, category, def };
  }
  throw new Error('Unexpected glossary table column count');
});

export const GLOSSARY_CATEGORIES = [
  'ALL',
  ...new Set(GLOSSARY_ITEMS.map((item) => item.category)),
];
