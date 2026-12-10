import { memo, type ReactNode } from 'react';
import { ExternalLink, FileDown, PlayCircle, Presentation } from 'lucide-react';
import { astToJSX, RuleType, type MarkdownToJSX } from 'markdown-to-jsx/react';
import type { DossierNode } from '../data/dossier';
import {
  PITCH_VIDEO_DOWNLOAD_URL,
  PITCH_VIDEO_FILENAME,
  PITCH_VIDEO_URL,
  PRESENTATION_PDF_DOWNLOAD_URL,
  PRESENTATION_PDF_FILENAME,
  PRESENTATION_PDF_URL,
} from '../data/mediaAssets';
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
  return withGlossaryTerms(astToJSX(nodes));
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
      const isBudget = /Budget Category|Lean Core Ceiling/i.test(headerText);
      return (
        <div
          key={state.key}
          className={`dossier-table ${isBudget ? 'dossier-table--budget' : ''}`}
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
  const majorMatch = /^(\d+)\.\s+(.+)$/.exec(rawTitle);
  if (majorMatch) {
    return {
      eyebrow: `Section 0${majorMatch[1]} • Executive Overview`,
      cleanTitle: `${majorMatch[1]}. ${majorMatch[2]}`,
    };
  }
  return { cleanTitle: rawTitle };
}

const EXEC_KPI_HIGHLIGHTS = [
  {
    tone: 'coral',
    value: 'USD 20,000',
    label: 'Lean Core Net Catalytic Ask (XCD 54,000)',
  },
  {
    tone: 'indigo',
    value: '8–10 Youth',
    label: 'Mahaut Builders (Ages 18–30) in 90-Day Pilot',
  },
  {
    tone: 'magenta',
    value: '53.3%',
    label: 'Export Squad Gross Profit Margin (@ USD 75/hr)',
  },
  {
    tone: 'emerald',
    value: '3 KPIs',
    label: 'Independently Audited Day-90 Unlock Gates',
  },
] as const;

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

    // 1. Cover Metadata Block (Prepared For / Prepared By / Edition / Currency Note)
    if (i === 0) {
      const metaPairs = extractMetadataPairs(node);
      if (metaPairs) {
        standaloneTopBlocks.push(
          <section key="dossier-meta" className="dossier-meta-card">
            <div className="ansanm-top-rule absolute inset-x-0 top-0 h-1" aria-hidden="true" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {metaPairs.map((pair, pIdx) => (
                <div key={pIdx} className="dossier-meta-item">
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

    // 2. Headings & Special Pitch Callouts
    if (node.type === RuleType.heading) {
      const rawTitle = plainText(node.children).trim();

      if (node.level === 3 && rawTitle === 'One-Line Pitch' && nodes[i + 1]?.type === RuleType.paragraph) {
        const nextPara = nodes[i + 1] as DossierNode & { children: DossierNode[] };
        currentSheet.push(
          <div key={`one-line-${i}`} className="dossier-twilight-card">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#FF8E72]">
                One-Line Pitch
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-slate-200 border border-white/15">
                Core Thesis
              </span>
            </div>
            <p className="ansanm-heading text-lg sm:text-[1.22rem] font-bold leading-[1.6] text-white max-w-none">
              {renderInline(nextPara.children)}
            </p>
          </div>
        );
        i++;
        continue;
      }

      if (
        node.level === 3 &&
        rawTitle === 'The 60-Second Business Pitch' &&
        nodes[i + 1]?.type === RuleType.paragraph
      ) {
        const nextPara = nodes[i + 1] as DossierNode & { children: DossierNode[] };
        const split = splitSixtySecondPitch(nextPara.children);
        currentSheet.push(
          <div key={`sixty-sec-${i}`} className="dossier-pitch-card">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#4338CA] dark:text-[#A59BFF]">
                The 60-Second Business Pitch
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#5B4BCC]/12 text-[#4338CA] dark:text-[#C4B5FD]">
                How It Works
              </span>
            </div>
            {split ? (
              <div className="space-y-4 text-[0.985rem] leading-[1.8]">
                <p className="max-w-none">{renderInline(split[0])}</p>
                <p className="max-w-none">{renderInline(split[1])}</p>
              </div>
            ) : (
              <p className="text-[0.985rem] leading-[1.8] max-w-none">
                {renderInline(nextPara.children)}
              </p>
            )}
          </div>
        );

        // Close the Elevator Pitch sheet and immediately render the Embedded Briefing Video
        flushSheet();
        sheets.push([
          <div key="elevator-pitch-video" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-200/80 dark:border-[#2A2E4D]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#C2410C] dark:text-[#FF8E72]">
                  <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Executive Video Briefing</span>
                </div>
                <h3 className="mt-1">Watch the Mahaut Hub Overview</h3>
              </div>
              <a
                href={PITCH_VIDEO_DOWNLOAD_URL}
                download={PITCH_VIDEO_FILENAME}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-[#2A2E4D] bg-[#F8FAFC] dark:bg-[#101324] text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#5B4BCC] transition-all self-start sm:self-auto shrink-0"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Video</span>
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-[#2A2E4D] bg-[#0B0E1E] shadow-md">
              <video
                controls
                preload="metadata"
                playsInline
                aria-label="Ansanm Mahaut Executive Overview Video"
                className="w-full aspect-video block bg-[#0B0E1E]"
              >
                <source src={PITCH_VIDEO_URL} type="video/mp4" />
                Your browser does not support embedded MP4 playback.{' '}
                <a href={PITCH_VIDEO_URL} target="_blank" rel="noopener noreferrer">
                  Open video directly
                </a>
                .
              </video>
            </div>
          </div>,
        ]);

        i++;
        continue;
      }

      // Start a fresh visual sheet on h2, or on numbered top-level h3 subsections (1.1, 2.2, 4.2, etc.)
      const isMajorBreak = node.level === 2 || /^\d+\.\d+\s/.test(rawTitle);
      if (isMajorBreak) {
        flushSheet();
      }

      if (node.level === 2 && /^0\.\s/.test(rawTitle)) {
        inExecSummarySection = true;
      }

      const { eyebrow, cleanTitle } = parseHeadingEyebrow(rawTitle);

      if (node.level === 2) {
        currentSheet.push(
          <header
            key={`h2-${i}`}
            className="pb-4 border-b border-slate-200/90 dark:border-[#2A2E4D]"
          >
            <div className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#5B4BCC] dark:text-[#A59BFF] mb-1.5">
              {eyebrow ?? 'Executive Snapshot • The Elevator Pitch'}
            </div>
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
            <h3>{astToJSX(node.children)}</h3>
          </div>
        );
      }
      continue;
    }

    // 3. Closing Mahaut Covenant Banner (Amos 3:3)
    if (
      node.type === RuleType.paragraph &&
      'children' in node &&
      plainText(node.children).includes('Amos 3:3')
    ) {
      flushSheet();
      sheets.push([
        <div key={`covenant-${i}`} className="dossier-twilight-card relative overflow-hidden">
          <div className="ansanm-top-rule absolute inset-x-0 top-0 h-1" aria-hidden="true" />
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#FF8E72]">
              The Mahaut Covenant
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-slate-200 border border-white/15">
              Shared Commitment
            </span>
          </div>
          <p className="ansanm-heading text-lg sm:text-xl font-bold leading-[1.65] text-white max-w-none">
            {renderInline(node.children)}
          </p>
        </div>,
      ]);
      continue;
    }

    // 4. Structured Ordered & Unordered Lists -> Print-PDF Left-Accented Cards
    if (
      (node.type === RuleType.orderedList || node.type === RuleType.unorderedList) &&
      'items' in node
    ) {
      currentSheet.push(renderStructuredList(node as DossierNode & { items: DossierNode[][] }, `list-${i}`));
      continue;
    }

    // 5. Paragraphs & Print-PDF KPI Highlight Strip right after Section 0 Intro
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

  // Append Embedded Presentation Deck + Download right after the Executive Summary
  if (inExecSummarySection) {
    sheets.push([
      <div key="exec-summary-presentation" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#5B4BCC] dark:text-[#A59BFF]">
              <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Executive Presentation Deck</span>
            </div>
            <h3 className="mt-1">Partner Slide Deck — Read Inline or Download</h3>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1">
              Full visual presentation companion to the Executive Summary ({PRESENTATION_PDF_FILENAME}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={PRESENTATION_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-[#2A2E4D] bg-[#F8FAFC] dark:bg-[#101324] text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#5B4BCC] transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open Fullscreen</span>
            </a>
            <a
              href={PRESENTATION_PDF_DOWNLOAD_URL}
              download={PRESENTATION_PDF_FILENAME}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-[#5B4BCC] hover:bg-[#4B3CB8] border border-[#5B4BCC] shadow-sm transition-all"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download Presentation</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-[#2A2E4D] bg-[#0F172A] shadow-sm">
          <iframe
            src={`${PRESENTATION_PDF_URL}#view=FitH`}
            title="Ansanm Mahaut — Partner Presentation Deck"
            className="w-full h-[460px] sm:h-[580px] lg:h-[640px] border-0 block bg-[#0F172A]"
            loading="lazy"
          />
        </div>
      </div>,
    ]);
  }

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

