import { memo } from 'react';
import { astToJSX, RuleType, type MarkdownToJSX } from 'markdown-to-jsx/react';
import type { DossierNode } from '../data/dossier';
import { withGlossaryTerms } from './GlossaryText';

const options: MarkdownToJSX.Options = {
  renderRule(next, node, _children, state) {
    return node.type === RuleType.table ? <div key={state.key} className="dossier-table">{next()}</div> : next();
  },
};

export const DossierArticle = memo(function DossierArticle({ nodes, surface }: { nodes: DossierNode[]; surface: string }) {
  return <article className={`dossier-prose rounded-3xl border p-5 sm:p-8 ${surface}`}>{withGlossaryTerms(astToJSX(nodes, options))}</article>;
});
