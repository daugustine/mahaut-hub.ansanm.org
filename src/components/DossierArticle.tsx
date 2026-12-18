import { Fragment, memo, type ReactNode } from 'react';
import { astToJSX, RuleType, type MarkdownToJSX } from 'markdown-to-jsx/react';
import type { DossierNode } from '../data/dossier';
import { withGlossaryTerms } from './GlossaryText';

const ACCENT_VARIANTS = ['indigo', 'coral', 'emerald', 'magenta'] as const;

const BADGE_TONES: Record<(typeof ACCENT_VARIANTS)[number], string> = {
  indigo: 'bg-[#5B4BCC]/12 text-[#4338CA] dark:text-[#A59BFF]',
  coral: 'bg-[#EA580C]/12 text-[#C2410C] dark:text-[#FF8E72]',
  emerald: 'bg-[#0D9488]/12 text-[#0F766E] dark:text-[#34D399]',
  magenta: 'bg-[#C955A5]/12 text-[#9D174D] dark:text-[#E879C0]',
};

function plainText(nodes: DossierNode[] | undefined): string {
  if (!nodes) return '';
  return nodes
    .map((n) => {
      if ('text' in n && typeof n.text === 'string') return n.text;
      if ('children' in n && Array.isArray(n.children)) return plainText(n.children);
      return '';
    })
    .join('');
}

function renderInline(nodes: DossierNode[]): ReactNode {
  return withGlossaryTerms(astToJSX(nodes, { wrapper: Fragment }));
}

function trimLeadingSeparator(nodes: DossierNode[]): DossierNode[] {
  if (!nodes.length) return nodes;
  const first = nodes[0];
  if ('text' in first && typeof first.text === 'string') {
    const cleaned = first.text.replace(/^(\s*:\s*|\s*[—–-]\s*|\s+)/, '');
    if (!cleaned) return nodes.slice(1);
    return [{ ...first, text: cleaned }, ...nodes.slice(1)];
  }
  return nodes;
}

function stripTrailingColonFromNodes(nodes: DossierNode[]): DossierNode[] {
  if (!nodes.length) return nodes;
  const last = nodes[nodes.length - 1];
  if ('text' in last && typeof last.text === 'string') {
    return [...nodes.slice(0, -1), { ...last, text: last.text.replace(/:\s*$/, '') }];
  }
  if ('children' in last && Array.isArray(last.children)) {
    return [
      ...nodes.slice(0, -1),
      { ...last, children: stripTrailingColonFromNodes(last.children) } as DossierNode,
    ];
  }
  return nodes;
}

function extractMetadataPairs(
  node: DossierNode
): { label: string; valueNodes: DossierNode[] }[] | null {
  if (node.type !== RuleType.paragraph || !('children' in node)) return null;
  const lines: DossierNode[][] = [[]];
  for (const child of node.children) {
    if (child.type === RuleType.breakLine) {
      lines.push([]);
    } else {
      lines[lines.length - 1].push(child);
    }
  }
  if (lines.length < 3) return null;

  const pairs: { label: string; valueNodes: DossierNode[] }[] = [];
  for (const line of lines) {
    const first = line[0];
    if (
      !first ||
      first.type !== RuleType.textFormatted ||
      first.tag !== 'strong' ||
      !plainText(first.children).trim().endsWith(':')
    ) {
      return null;
    }
    const label = plainText(first.children).replace(/:\s*$/, '').trim();
    pairs.push({ label, valueNodes: trimLeadingSeparator(line.slice(1)) });
  }
  return pairs;
}

function splitSixtySecondPitch(children: DossierNode[]): [DossierNode[], DossierNode[]] | null {
  const splitIdx = children.findIndex(
    (c, idx) =>
      idx > 4 &&
      c.type === RuleType.textFormatted &&
      c.tag === 'strong' &&
      plainText(c.children).includes('The Ansanm Movement')
  );
  if (splitIdx === -1) return null;
  return [children.slice(0, splitIdx), children.slice(splitIdx)];
}

function splitLeadIn(inlineNodes: DossierNode[]): {
  leadNodes: DossierNode[] | null;
  restNodes: DossierNode[];
} {
  const first = inlineNodes[0];
  if (
    first &&
    first.type === RuleType.textFormatted &&
    (first.tag === 'strong' || first.tag === 'em')
  ) {
    const rawLead = plainText(first.children).trim();
    const secondText =
      inlineNodes[1] && 'text' in inlineNodes[1] && typeof inlineNodes[1].text === 'string'
        ? inlineNodes[1].text
        : '';

    // Case 1: Explicit colon inside or right after the opening bold/italic label, or em-dash separator
    if (rawLead.endsWith(':') || /^\s*(:|[—–])\s*/.test(secondText)) {
      return {
        leadNodes: stripTrailingColonFromNodes(first.children),
        restNodes: trimLeadingSeparator(inlineNodes.slice(1)),
      };
    }

    // Case 2: "**Option A ...** *(parenthetical)* — Body..."
    const third = inlineNodes[2];
    const fourthText =
      inlineNodes[3] && 'text' in inlineNodes[3] && typeof inlineNodes[3].text === 'string'
        ? inlineNodes[3].text
        : '';
    if (
      /^\s*$/.test(secondText) &&
      third &&
      third.type === RuleType.textFormatted &&
      third.tag === 'em' &&
      /^\s*(:|[—–])\s*/.test(fourthText)
    ) {
      return {
        leadNodes: [first, inlineNodes[1], third],
        restNodes: trimLeadingSeparator(inlineNodes.slice(3)),
      };
    }
  }
  return { leadNodes: null, restNodes: inlineNodes };
}

function renderSubList(listNode: DossierNode, keyPrefix: string): ReactNode {
  if (
    (listNode.type !== RuleType.unorderedList && listNode.type !== RuleType.orderedList) ||
    !('items' in listNode)
  ) {
    return null;
  }
  const ordered = listNode.type === RuleType.orderedList;
  return (
    <div key={keyPrefix} className="mt-4 space-y-3">
      {listNode.items.map((subItem: DossierNode[], subIdx: number) => {
        const { leadNodes, restNodes } = splitLeadIn(subItem);
        return (
          <div key={subIdx} className="dossier-subcard">
            {leadNodes ? (
              <>
                <div className="ansanm-heading text-[0.95rem] font-extrabold leading-snug">
                  {ordered ? `${subIdx + 1}. ` : ''}
                  {renderInline(leadNodes)}
                </div>
                {restNodes.length > 0 && (
                  <div className="mt-1.5 text-[0.94rem] leading-[1.72] opacity-95">
                    {renderInline(restNodes)}
                  </div>
                )}
              </>
            ) : (
              <div className="text-[0.94rem] leading-[1.72]">{renderInline(subItem)}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function renderStructuredList(
  listNode: DossierNode & { items: DossierNode[][] },
  key: string | number
): ReactNode {
  const ordered = listNode.type === RuleType.orderedList;
  const items = listNode.items;

  // Use a balanced 2-column grid only when items are concise and lack nested sub-lists
  const hasNested = items.some((item) =>
    item.some((n) => n.type === RuleType.unorderedList || n.type === RuleType.orderedList)
  );
  const maxChars = Math.max(...items.map((item) => plainText(item).length));
  const useTwoColGrid = !hasNested && items.length === 4 && maxChars < 290;

  return (
    <div
      key={key}
      className={useTwoColGrid ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-4'}
    >
      {items.map((item, idx) => {
        const nestedLists = item.filter(
          (n) => n.type === RuleType.unorderedList || n.type === RuleType.orderedList
        );
        const inlinePart = item.filter(
          (n) => n.type !== RuleType.unorderedList && n.type !== RuleType.orderedList
        );
        const { leadNodes, restNodes } = splitLeadIn(inlinePart);
        const variant = ACCENT_VARIANTS[idx % ACCENT_VARIANTS.length];

        return (
          <div key={idx} className={`dossier-item-card dossier-item-card--${variant}`}>
            {leadNodes ? (
              <div className="flex items-start gap-3">
                {ordered && (
                  <span
                    className={`mt-0.5 inline-flex h-6 min-w-6 px-1.5 items-center justify-center rounded-lg text-xs font-extrabold shrink-0 ${BADGE_TONES[variant]}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <h4 className="ansanm-heading text-[1.02rem] sm:text-[1.06rem] font-extrabold leading-snug">
                    {renderInline(leadNodes)}
                  </h4>
                  {restNodes.length > 0 && (
                    <div className="mt-2 text-[0.965rem] leading-[1.76] opacity-95">
                      {renderInline(restNodes)}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                {ordered && (
                  <span
                    className={`mt-0.5 inline-flex h-6 min-w-6 px-1.5 items-center justify-center rounded-lg text-xs font-extrabold shrink-0 ${BADGE_TONES[variant]}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                )}
                <div className="min-w-0 flex-1 text-[0.965rem] leading-[1.76]">
                  {renderInline(inlinePart)}
                </div>
              </div>
            )}

            {nestedLists.map((nl, nlIdx) => renderSubList(nl, `${idx}-sub-${nlIdx}`))}
          </div>
        );
      })}
    </div>
  );
}

const tableOptions: MarkdownToJSX.Options = {
  renderRule(next, node, _children, state) {
    if (node.type === RuleType.table) {
      const headerText = plainText(node.header?.flat?.() ?? []);
      const isPhase1Budget = /Phase 1 Hub Budget Category|Lean Core Ceiling/i.test(headerText);
      const isSummaryTable =
        /1\.5-Week Engagement|Monthly Gross Billing/i.test(headerText);
      return (
        <div
          key={state.key}
          className={`dossier-table ${
            isPhase1Budget
              ? 'dossier-table--budget'
              : isSummaryTable
              ? 'dossier-table--summary'
              : ''
          }`}
        >
          {next()}
        </div>
      );
    }
    return next();
  },
};

function parseHeadingEyebrow(rawTitle: string): { eyebrow?: string; cleanTitle: string } {
  const subsectionMatch = /^(\d+\.\d+)\s+(.+)$/.exec(rawTitle);
  if (subsectionMatch) {
    return {
      eyebrow: `Section ${subsectionMatch[1]}`,
      cleanTitle: subsectionMatch[2],
    };
  }
  const appendixSubMatch = /^([A-Z]\.\d+)\s+(.+)$/.exec(rawTitle);
  if (appendixSubMatch) {
    return {
      eyebrow: `Appendix ${appendixSubMatch[1]}`,
      cleanTitle: appendixSubMatch[2],
    };
  }
  const appendixMatch = /^(Appendix\s+[A-Z]):\s+(.+)$/i.exec(rawTitle);
  if (appendixMatch) {
    return {
      eyebrow: `${appendixMatch[1]} • Underwriting Drill-Down`,
      cleanTitle: `${appendixMatch[1]}: ${appendixMatch[2]}`,
    };
  }
  if (/^Executive Summary$/i.test(rawTitle)) {
    return {
      eyebrow: 'Strategic Overview • 120-Day Launch Blueprint',
      cleanTitle: rawTitle,
    };
  }
  return { cleanTitle: rawTitle };
}

const EXEC_KPI_HIGHLIGHTS = [
  {
    tone: 'coral',
    value: 'USD 16,500',
    label: 'Phase 0 Discovery Ceiling (USD 12k Fixed Fee + USD 4.5k Capped Expenses)',
  },
  {
    tone: 'indigo',
    value: '120 Days',
    label: 'Launch Window: 3-Audience Comms, Concierge MVP, ≥50 Operators & DXP v1',
  },
  {
    tone: 'emerald',
    value: 'USD 20,000',
    label: 'Phase 1 Hub Lean Core Net Ask (XCD 54,000 • Optional USD 45k Turnkey)',
  },
  {
    tone: 'magenta',
    value: '53.3%–62.5%',
    label: 'Export Squad Gross Margin (@ USD 75/hr; NEP Upside) + 3 Day-120 Gates',
  },
] as const;

function DxmArchitectureFlowCard() {
  return (
    <div
      className="dossier-twilight-card relative overflow-hidden"
      data-dxm-flow-diagram="true"
    >
      <div className="ansanm-top-rule absolute inset-x-0 top-0 h-1" aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#FF8E72]">
          Integrated Operating &amp; Product Architecture
        </span>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-slate-200 border border-white/15">
          Visitors + Travel Trade + Diaspora + 365-Day Residents
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:p-5 flex flex-col justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#0F1326]/90 border border-white/12 p-3.5">
              <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#FF8E72]">
                Step 01 • Force Four
              </div>
              <div className="ansanm-heading text-sm font-extrabold text-white mt-1 leading-snug">
                Destination Strategy &amp; Capacity Building
              </div>
            </div>
            <div className="rounded-xl bg-[#0F1326]/90 border border-white/12 p-3.5">
              <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#E879C0]">
                Step 02 • Immedia PR + Ayo
              </div>
              <div className="ansanm-heading text-sm font-extrabold text-white mt-1 leading-snug">
                Travel-Trade &amp; Local Storytelling
              </div>
            </div>
            <div className="rounded-xl bg-[#0F1326]/90 border border-white/12 p-3.5">
              <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#34D399]">
                Step 03 • Mahaut Hub
              </div>
              <div className="ansanm-heading text-sm font-extrabold text-white mt-1 leading-snug">
                Lean Concierge Operations
              </div>
            </div>
          </div>
          <div className="mt-3.5 pt-3 border-t border-white/12 text-center text-xs font-extrabold tracking-wide text-[#CBD5E1]">
            Ansanm DXM — Human Strategy, Narrative &amp; Service Engine (Visitors + Locals)
          </div>
        </div>

        <div className="xl:col-span-4 rounded-2xl border border-[#8B7FFF]/50 bg-[#5B4BCC]/28 p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#C4B5FD]">
              Step 04 • Scalable Tech Enabler
            </div>
            <div className="ansanm-heading text-base sm:text-lg font-extrabold text-white mt-1.5 leading-snug">
              Progressive Proprietary DXP Platform
            </div>
            <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
              First live iterations shipped by Day 120; full booking &amp; modification engine in
              Phase 2.
            </p>
          </div>
          <div className="mt-3.5 pt-3 border-t border-white/15 text-xs font-extrabold tracking-wide text-[#A7F3D0]">
            Built Atop Sovereign Ansanm COS (Enabler)
          </div>
        </div>
      </div>
    </div>
  );
}

export const DossierArticle = memo(function DossierArticle({
  nodes,
  surface,
}: {
  nodes: DossierNode[];
  surface: string;
}) {
  // Group flat AST nodes into breathable print-style editorial blocks & sheets
  const standaloneTopBlocks: ReactNode[] = [];
  const sheets: ReactNode[][] = [];
  let currentSheet: ReactNode[] = [];

  const flushSheet = () => {
    if (currentSheet.length > 0) {
      sheets.push(currentSheet);
      currentSheet = [];
    }
  };

  let inExecSummarySection = false;
  let renderedExecKpis = false;

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];

    // 1. Cover Metadata Block (Operating Vehicle / Prepared For / Date / Launchpad / etc.)
    if (i === 0) {
      const metaPairs = extractMetadataPairs(node);
      if (metaPairs) {
        const oddCount = metaPairs.length % 2 === 1;
        standaloneTopBlocks.push(
          <section key="dossier-meta" className="dossier-meta-card">
            <div className="ansanm-top-rule absolute inset-x-0 top-0 h-1" aria-hidden="true" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {metaPairs.map((pair, pIdx) => (
                <div
                  key={pIdx}
                  className={`dossier-meta-item ${
                    oddCount && pIdx === 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-[#C2410C] dark:text-[#FF8E72] mb-1">
                    {pair.label}
                  </div>
                  <div className="text-[0.92rem] leading-[1.68] text-[#1E293B] dark:text-[#E2E8F0]">
                    {renderInline(pair.valueNodes)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
        continue;
      }
    }

    // 2. Display Architecture Flow Diagram Marker
    if (
      node.type === RuleType.paragraph &&
      'children' in node &&
      plainText(node.children).trim() === '[[DXM_FLOW_DIAGRAM]]'
    ) {
      currentSheet.push(<DxmArchitectureFlowCard key={`dxm-flow-${i}`} />);
      continue;
    }

    // 3. Headings & Section Sheet Breaks
    if (node.type === RuleType.heading) {
      const rawTitle = plainText(node.children).trim();

      const isMajorBreak =
        node.level === 2 ||
        ((/^\d+\.\d+\s/.test(rawTitle) || /^[A-Z]\.\d+\s/.test(rawTitle)) &&
          currentSheet.length > 1);
      if (isMajorBreak) {
        flushSheet();
      }

      if (node.level === 2 && /^Executive Summary$/i.test(rawTitle)) {
        inExecSummarySection = true;
      }

      const { eyebrow, cleanTitle } = parseHeadingEyebrow(rawTitle);

      if (node.level === 2) {
        currentSheet.push(
          <header
            key={`h2-${i}`}
            className="pb-4 border-b border-slate-200/90 dark:border-[#2A2E4D]"
          >
            {eyebrow && (
              <div className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#5B4BCC] dark:text-[#A59BFF] mb-1.5">
                {eyebrow}
              </div>
            )}
            <h2>{cleanTitle}</h2>
          </header>
        );
      } else {
        currentSheet.push(
          <div
            key={`h3-${i}`}
            className={
              currentSheet.length === 0
                ? 'pb-3.5 border-b border-slate-200/80 dark:border-[#2A2E4D]'
                : 'pt-3 pb-1'
            }
          >
            {eyebrow && (
              <div className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#5B4BCC] dark:text-[#A59BFF] mb-1">
                {eyebrow}
              </div>
            )}
            <h3>{astToJSX(node.children, { wrapper: Fragment })}</h3>
          </div>
        );
      }
      continue;
    }

    // 4. Highlight Callout Paragraphs (Clean Ownership & Local Alignment Notes)
    if (
      node.type === RuleType.paragraph &&
      'children' in node &&
      plainText(node.children).startsWith('Clean Ownership & Zero Speculative Hype:')
    ) {
      const { leadNodes, restNodes } = splitLeadIn(node.children);
      currentSheet.push(
        <div key={`ownership-${i}`} className="dossier-pitch-card">
          {leadNodes && (
            <div className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#4338CA] dark:text-[#A59BFF] mb-2">
              {renderInline(leadNodes)}
            </div>
          )}
          <p className="text-[0.975rem] leading-[1.78] max-w-none">
            {renderInline(leadNodes ? restNodes : node.children)}
          </p>
        </div>
      );
      continue;
    }

    // 5. Structured Ordered & Unordered Lists -> Print-PDF Left-Accented Cards
    if (
      (node.type === RuleType.orderedList || node.type === RuleType.unorderedList) &&
      'items' in node
    ) {
      currentSheet.push(
        renderStructuredList(node as DossierNode & { items: DossierNode[][] }, `list-${i}`)
      );
      continue;
    }

    // 6. Paragraphs & KPI Highlight Strip right after Executive Summary Lead Paragraph
    if (node.type === RuleType.paragraph && 'children' in node) {
      const isSectionLead = currentSheet.length <= 1;
      currentSheet.push(
        <p
          key={`p-${i}`}
          className={
            isSectionLead
              ? 'text-[1.04rem] sm:text-[1.075rem] leading-[1.8] opacity-95'
              : 'text-[1rem] leading-[1.78] opacity-95'
          }
        >
          {renderInline(node.children)}
        </p>
      );

      if (inExecSummarySection && !renderedExecKpis) {
        renderedExecKpis = true;
        currentSheet.push(
          <div
            key="exec-kpi-strip"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 pt-1"
          >
            {EXEC_KPI_HIGHLIGHTS.map((kpi) => (
              <div key={kpi.value} className={`dossier-kpi-card dossier-kpi-card--${kpi.tone}`}>
                <div className="ansanm-heading text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
                  {kpi.value}
                </div>
                <div className="mt-1 text-[0.82rem] font-medium leading-snug text-[#475569] dark:text-[#CBD5E1]">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        );
      }
      continue;
    }

    // 6. Tables & Any Remaining Nodes
    currentSheet.push(
      <div key={`node-${i}`}>{withGlossaryTerms(astToJSX([node], tableOptions))}</div>
    );
  }

  flushSheet();

  return (
    <article className="dossier-prose space-y-6 sm:space-y-7">
      {standaloneTopBlocks}
      {sheets.map((sheetChildren, sIdx) => {
        // If a sheet is solely the standalone twilight covenant banner, render it directly without double-framing
        if (
          sheetChildren.length === 1 &&
          typeof sheetChildren[0] === 'object' &&
          sheetChildren[0] !== null &&
          'key' in sheetChildren[0] &&
          String(sheetChildren[0].key).startsWith('covenant-')
        ) {
          return sheetChildren[0];
        }
        return (
          <section
            key={sIdx}
            className={`dossier-sheet space-y-5 ${surface}`}
          >
            {sheetChildren}
          </section>
        );
      })}
    </article>
  );
});

