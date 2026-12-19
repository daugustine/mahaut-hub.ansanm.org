import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let server,
  glossary,
  chaptersMod,
  article,
  app,
  simulators,
  videoSection,
  deckSection,
  ch00,
  ch01,
  ch02Mod,
  ch03,
  ch04,
  ch05,
  ch06,
  ch07,
  ch08;

before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom',
  });
  chaptersMod = await server.ssrLoadModule('/src/data/chapters.ts');
  glossary = await server.ssrLoadModule('/src/data/glossary.ts');
  simulators = await server.ssrLoadModule('/src/utils/simulators.ts');
  ({ DossierArticle: article } = await server.ssrLoadModule('/src/components/DossierArticle.tsx'));
  ({ OverviewVideoSection: videoSection } = await server.ssrLoadModule('/src/components/OverviewVideoSection.tsx'));
  ({ PresentationDeckViewer: deckSection } = await server.ssrLoadModule('/src/components/PresentationDeckViewer.tsx'));
  ({ Chapter00ExecSummary: ch00 } = await server.ssrLoadModule('/src/chapters/Chapter00ExecSummary.tsx'));
  ({ Chapter01MsmeRemoteBalance: ch01 } = await server.ssrLoadModule('/src/chapters/Chapter01MsmeRemoteBalance.tsx'));
  ch02Mod = await server.ssrLoadModule('/src/chapters/Chapter02CoalitionEsoDeals.tsx');
  ({ Chapter03DualCurriculum: ch03 } = await server.ssrLoadModule('/src/chapters/Chapter03DualCurriculum.tsx'));
  ({ Chapter04PhasesDatesBudget: ch04 } = await server.ssrLoadModule('/src/chapters/Chapter04PhasesDatesBudget.tsx'));
  ({ Chapter05FintechTaxMentors: ch05 } = await server.ssrLoadModule('/src/chapters/Chapter05FintechTaxMentors.tsx'));
  ({ Chapter06UnitEconomics: ch06 } = await server.ssrLoadModule('/src/chapters/Chapter06UnitEconomics.tsx'));
  ({ Chapter07TeamGovernance: ch07 } = await server.ssrLoadModule('/src/chapters/Chapter07TeamGovernance.tsx'));
  ({ Chapter08ExecutiveGlossary: ch08 } = await server.ssrLoadModule('/src/chapters/Chapter08ExecutiveGlossary.tsx'));
  ({ default: app } = await server.ssrLoadModule('/src/App.tsx'));
});
after(() => server?.close());

test('all 8 Ansanm DXM dossier sections render cleanly with visual flow diagram, line-break tables, and synchronized source', () => {
  const siteDossierPath = path.resolve(__dirname, '../src/data/dossier.md');
  const docsDossierPath = path.resolve(__dirname, '../../docs/Ansanm Mahaut Hub Dossier.md');
  if (fs.existsSync(docsDossierPath)) {
    assert.equal(
      fs.readFileSync(docsDossierPath, 'utf8'),
      fs.readFileSync(siteDossierPath, 'utf8')
    );
  }

  const { CHAPTERS: chapters, DOSSIER_TITLE, DOSSIER_SUBTITLE } = chaptersMod;
  assert.equal(chapters.length, 8);
  assert.match(DOSSIER_TITLE, /Ansanm DXM & The Mahaut Experience/);
  assert.match(DOSSIER_SUBTITLE, /120-Day Delivery Roadmap & Fixed-Fee Phase 0 Discovery Proposal/);

  const render = (id) =>
    renderToStaticMarkup(
      createElement(article, {
        nodes: chapters.find((c) => c.id === id).nodes,
        surface: '',
      })
    );
  const renderText = (id) => render(id).replace(/<[^>]+>/g, '');

  for (const ch of chapters) {
    const html = render(ch.id);
    assert.doesNotMatch(
      html,
      /\\text\{|\\underbrace|\\%|\$\\ge|\\\[|\\\]|\[\[DXM_FLOW_DIAGRAM\]\]|&lt;br&gt;|Digital Experience Management/i
    );
  }

  const intro = render('exec-summary');
  assert.match(intro, /<button[^>]*class="glossary-term"[^>]*>Ansanm DXM<\/button>/);
  assert.match(intro, /<button[^>]*class="glossary-term"[^>]*>Destination Experience Management<\/button>/);
  assert.match(intro, /<button[^>]*class="glossary-term"[^>]*>Immedia PR<\/button>/);
  assert.match(intro, /<button[^>]*class="glossary-term"[^>]*>CEDA<\/button>/);
  assert.doesNotMatch(intro, /data-overview-video|data-presentation-deck|<video/);
  assert.match(renderText('exec-summary'), /USD 16,500/);
  assert.match(renderText('exec-summary'), /Immedia PR \(Heather Kirk\)/);

  const part2 = render('ansanm-dxm-architecture');
  assert.match(part2, /data-dxm-flow-diagram="true"/);
  assert.match(part2, /<br\s*\/?>/);
  assert.match(renderText('ansanm-dxm-architecture'), /Why Not Just Use ChatGPT/);

  const phase0 = render('phase-0-discovery');
  assert.equal((phase0.match(/<tbody>[\s\S]*?<\/tbody>/)[0].match(/<tr>/g) ?? []).length, 9);
  assert.match(renderText('phase-0-discovery'), /USD 16,500/);
  assert.match(renderText('phase-0-discovery'), /USD 4,500/);

  const part5 = render('phases-budget-roadmap');
  const part5Tables = [...part5.matchAll(/<tbody>[\s\S]*?<\/tbody>/g)].map(
    (m) => (m[0].match(/<tr>/g) ?? []).length
  );
  assert.deepEqual(part5Tables, [2, 7, 4]);
  assert.match(renderText('phases-budget-roadmap'), /≥ 75%/);
  assert.match(renderText('phases-budget-roadmap'), /Day-120/);

  const appendices = renderText('appendices-underwriting');
  assert.match(appendices, /USD 21,940\/mo/);
  assert.match(appendices, /51\.6%/);
  assert.match(appendices, /56\.2%/);
  assert.match(appendices, /Employment Tax Rebate/);
  assert.doesNotMatch(appendices, /Bar Harbor|Sintra/);

  const appHtml = renderToStaticMarkup(createElement(app));
  assert.match(appHtml, /role="radiogroup"/);
  assert.match(
    appHtml,
    /href="https:\/\/go43vszkjaz3ltnz\.public\.blob\.vercel-storage\.com\/Ansanm%20Mahaut%20-%20MVP%20-%20Dossier\.pdf\?download=1"/
  );
  assert.match(appHtml, /Download Dossier/);
  assert.doesNotMatch(appHtml, /Print \/ PDF/);
  const radioValues = [
    ...appHtml.matchAll(/<input type="radio"[^>]*name="chapter-view-exec-summary"[^>]*value="([^"]+)"/g),
  ].map((m) => m[1]);
  assert.deepEqual(radioValues, ['video', 'deck', 'read', 'tool']);
  assert.match(appHtml, /data-overview-video="true"/);

  const videoMarkup = renderToStaticMarkup(createElement(videoSection));
  assert.match(videoMarkup, /\/api\/overview-video/);

  const deckMarkup = renderToStaticMarkup(createElement(deckSection));
  assert.match(deckMarkup, /data-presentation-deck="true"/);
  assert.match(deckMarkup, /Ansanm Mahaut - MVP - Presentation\.pdf/);
});

test('interactive simulators and chapter tools match Appendix D 21-term glossary and NEP/Phase 0 baselines', () => {
  const { glossaryMatches, GLOSSARY_ITEMS } = glossary;
  assert.equal(GLOSSARY_ITEMS.length, 21);
  for (const entry of GLOSSARY_ITEMS) {
    const [match] = glossaryMatches(entry.term);
    assert.equal(match.word, entry.term);
    assert.equal(match.entry, entry);
    assert.doesNotMatch(entry.def, /\\text\{|[$*`]/);
  }

  const matches = [
    ...glossaryMatches(
      'Check Ansanm DXM, DXP, Immedia PR, Heather Kirk, NEP, Employment Tax Rebate, Shop DM Pay, PowerTranz, PayFac, CEDA and BCCI; not CEDAR, cos, nep or mfa.'
    ),
  ];
  assert.deepEqual(
    matches.map((m) => m.word),
    [
      'Ansanm DXM',
      'DXP',
      'Immedia PR',
      'Heather Kirk',
      'NEP',
      'Employment Tax Rebate',
      'Shop DM Pay',
      'PowerTranz',
      'PayFac',
      'CEDA',
      'BCCI',
    ]
  );
  assert.equal(matches[0].entry, matches[1].entry);
  assert.equal(matches[2].entry, matches[3].entry);
  assert.equal(matches[4].entry, matches[5].entry);
  assert.equal(matches[6].entry, matches[7].entry);

  const p0Cash = simulators.calculatePhase0Discovery(false, 4500);
  assert.equal(p0Cash.totalCashOutlayUsd, 16500);
  assert.equal(p0Cash.kickoffTrancheUsd, 6000);
  assert.equal(p0Cash.completionTrancheUsd, 10500);
  assert.equal(p0Cash.phase2ArchitectureCreditUsd, 3000);

  const p0Equity = simulators.calculatePhase0Discovery(true, 3000);
  assert.equal(p0Equity.totalCashOutlayUsd, 9000);
  assert.equal(p0Equity.kickoffTrancheUsd, 3000);

  const p1Lean = simulators.calculatePhase1Budget(false);
  const p1Turnkey = simulators.calculatePhase1Budget(true);
  assert.equal(p1Lean.totalNet, 20000);
  assert.equal(p1Turnkey.totalNet, 45000);

  const econBase = simulators.calculateEconSim(2, 68, 10, 'NONE');
  assert.equal(econBase.totalRevenue, 21940);
  assert.equal(econBase.totalGrossMargin, 11313);
  assert.equal(econBase.netOperatingSurplus, 13);
  assert.equal(Math.round(econBase.breakEvenUtilizationPct), 68);

  const econNep50 = simulators.calculateEconSim(2, 68, 10, 'SPLIT_50_50');
  assert.equal(econNep50.nepMonthlyUplift, 1500);
  assert.equal(econNep50.netOperatingSurplus, 1513);
  assert.equal(econNep50.breakEvenUtilizationPct.toFixed(1), '56.2');

  const econNepMax = simulators.calculateEconSim(2, 68, 10, 'MAX_BUFFER');
  assert.equal(econNepMax.nepMonthlyUplift, 3000);
  assert.equal(econNepMax.breakEvenUtilizationPct.toFixed(1), '44.5');

  const baseProps = {
    isDark: false,
    cardSurface: '',
    elevatedSurface: '',
    textSecondary: '',
    textMuted: '',
    currencyMode: 'DUAL',
  };
  assert.match(
    renderToStaticMarkup(
      createElement(ch00, {
        ...baseProps,
        phase0Model: p0Cash,
        phase1Budget: p1Lean,
        includeIdealModule: false,
        setIncludeIdealModule: () => {},
        goToChapter: () => {},
      })
    ),
    /Ansanm DXM &amp; The Mahaut Experience at a Glance/
  );
  assert.match(
    renderToStaticMarkup(
      createElement(ch01, {
        ...baseProps,
        exportHoursShare: 65,
        setExportHoursShare: () => {},
        balanceModel: simulators.calculateBalanceModel(65),
      })
    ),
    /Two Reinforcing Demand Engines/
  );
  assert.match(
    renderToStaticMarkup(createElement(ch02Mod.Chapter02DxmExplorer, baseProps)),
    /Three-Tier Coordinated Participation Model/
  );
  assert.match(
    renderToStaticMarkup(
      createElement(ch03, {
        ...baseProps,
        convertDennisFee: false,
        setConvertDennisFee: () => {},
        phase0ExpensesUsd: 4500,
        setPhase0ExpensesUsd: () => {},
        phase0Model: p0Cash,
      })
    ),
    /Six Concrete Deliverables Shipped at the End of Phase 0/
  );
  assert.match(
    renderToStaticMarkup(
      createElement(ch04, {
        ...baseProps,
        phase1Budget: p1Lean,
        includeIdealModule: false,
        setIncludeIdealModule: () => {},
      })
    ),
    /Parallel 120-Day Communications Cadence/
  );
  assert.match(
    renderToStaticMarkup(
      createElement(ch05, {
        ...baseProps,
        visaMode: 'WORK_PERMIT',
        setVisaMode: () => {},
        selectedJurisdiction: 'CANADA',
        setSelectedJurisdiction: () => {},
        mentorCompUsd: 115000,
        setMentorCompUsd: () => {},
        taxSim: simulators.calculateTaxSim('CANADA', 115000),
      })
    ),
    /1:3 Understudy Simulator/
  );
  assert.match(
    renderToStaticMarkup(
      createElement(ch06, {
        ...baseProps,
        activeExportPods: 2,
        setActiveExportPods: () => {},
        podUtilization: 68,
        setPodUtilization: () => {},
        localRetainerCount: 10,
        setLocalRetainerCount: () => {},
        nepMode: 'SPLIT_50_50',
        setNepMode: () => {},
        econSim: econNep50,
      })
    ),
    /56\.2%/
  );
  assert.match(
    renderToStaticMarkup(createElement(ch07, baseProps)),
    /The Four-Pillar Consortium/
  );
  assert.match(
    renderToStaticMarkup(
      createElement(ch08, {
        ...baseProps,
        glossaryQuery: '',
        setGlossaryQuery: () => {},
        glossaryCategory: 'ALL',
        setGlossaryCategory: () => {},
        filteredGlossary: GLOSSARY_ITEMS,
      })
    ),
    /21 Curated Executive Definitions/
  );
});
