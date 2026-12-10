import { parser, RuleType, type MarkdownToJSX } from 'markdown-to-jsx/react';
import manuscript from './dossier.md?raw';

export type DossierNode = MarkdownToJSX.ASTNode;
export interface GlossaryEntry {
  term: string;
  category: string;
  def: string;
}

function inlineText(nodes: DossierNode[]): string {
  return nodes.map((node) => {
    if ('text' in node) return node.text;
    if ('children' in node) return inlineText(node.children);
    throw new Error('Unexpected non-text content in a dossier heading or glossary cell');
  }).join('');
}

// The manuscript uses inline LaTeX for currency labels, percentages and comparisons.
const readable = manuscript.replace(/\$([^$\n]+)\$/g, (_, math: string) => math
  .replace(/\\text\{([^}]+)\}/g, '$1')
  .replace(/\\%/g, '%')
  .replace(/\\ge\b/g, '≥')
  .replace(/\\approx\b/g, '≈')
  .replace(/\\rightarrow\b/g, '→')
  .replace(/\\times\b/g, '×')
  .replace(/ {2,}/g, ' '));

const [heading, ...body] = parser(readable, { disableParsingRawHTML: true, disableAutoLink: true });
if (heading?.type !== RuleType.heading || heading.level !== 1) {
  throw new Error('Expected the dossier to start with its title');
}
export const DOSSIER_TITLE = inlineText(heading.children);

const introduction: DossierNode[] = [];
export const sections: { title: string; nodes: DossierNode[] }[] = [];
let current = introduction;
for (const node of body) {
  if (node.type === RuleType.breakThematic) continue;
  if (node.type === RuleType.heading && node.level === 2) {
    const numbered = /^(\d+)\. (.+)$/.exec(inlineText(node.children));
    if (numbered) {
      if (Number(numbered[1]) !== sections.length) throw new Error(`Unexpected dossier section: ${numbered[0]}`);
      current = sections.length ? [] : [...introduction, node];
      sections.push({ title: numbered[2], nodes: current });
      continue;
    }
  }
  current.push(node);
}

const glossary = sections.at(-1)?.nodes.find((node) => node.type === RuleType.table);
if (glossary?.type !== RuleType.table || !glossary.cells.length) {
  throw new Error('Expected a glossary table in the final dossier section');
}
export const GLOSSARY_ITEMS: GlossaryEntry[] = glossary.cells.map((row) => {
  const [term, category, def] = row.map(inlineText);
  if (row.length !== 3 || !term || !category || !def) throw new Error(`Incomplete dossier glossary row: ${term}`);
  return { term, category, def };
});

export const GLOSSARY_CATEGORIES = ['ALL', ...new Set(GLOSSARY_ITEMS.map((item) => item.category))];
