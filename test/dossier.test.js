import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let server, glossary, chapters, article, app, videoSection, deckSection;
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom',
  });
  ({ CHAPTERS: chapters } = await server.ssrLoadModule('/src/data/chapters.ts'));
  glossary = await server.ssrLoadModule('/src/data/glossary.ts');
  ({ DossierArticle: article } = await server.ssrLoadModule('/src/components/DossierArticle.tsx'));
  ({ OverviewVideoSection: videoSection } = await server.ssrLoadModule('/src/components/OverviewVideoSection.tsx'));
  ({ PresentationDeckViewer: deckSection } = await server.ssrLoadModule('/src/components/PresentationDeckViewer.tsx'));
  ({ default: app } = await server.ssrLoadModule('/src/App.tsx'));
});
after(() => server?.close());

test('the reading view stays clean of embedded media while radio buttons switch between video, slide deck, dossier, and pilot at a glance', () => {
  const render = (id) => renderToStaticMarkup(createElement(article, {
    nodes: chapters.find((c) => c.id === id).nodes, surface: '',
  }));
  const intro = render('exec-summary');
  assert.match(intro, /The 60-Second Business Pitch/);
  assert.match(intro, /54\.1%/);
  assert.match(intro, /<button[^>]*class="glossary-term"[^>]*>CEDA<\/button>/);
  assert.doesNotMatch(intro, /data-overview-video|data-presentation-deck|<video/);

  const appHtml = renderToStaticMarkup(createElement(app));
  assert.match(appHtml, /role="radiogroup"/);
  const radioValues = [...appHtml.matchAll(/<input type="radio"[^>]*name="chapter-view-exec-summary"[^>]*value="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(radioValues, ['video', 'deck', 'read', 'tool']);
  const videoLabelPos = appHtml.indexOf('Overview Video');
  const deckLabelPos = appHtml.indexOf('Slide Deck');
  const readLabelPos = appHtml.indexOf('Read Dossier');
  const toolLabelPos = appHtml.indexOf('Pilot at a Glance');
  assert.ok(videoLabelPos > -1 && deckLabelPos > videoLabelPos && readLabelPos > deckLabelPos && toolLabelPos > readLabelPos);
  assert.match(appHtml, /data-overview-video="true"/);

  const videoMarkup = renderToStaticMarkup(createElement(videoSection));
  assert.match(videoMarkup, /https:\/\/go43vszkjaz3ltnz\.public\.blob\.vercel-storage\.com\/Ansanm%20Mahaut%20-%20MVP%20-%20Video\.mp4/);

  const deckMarkup = renderToStaticMarkup(createElement(deckSection));
  assert.match(deckMarkup, /data-presentation-deck="true"/);
  assert.match(deckMarkup, /https:\/\/go43vszkjaz3ltnz\.public\.blob\.vercel-storage\.com\/Ansanm%20Mahaut%20-%20MVP%20-%20Presentation\.pdf\?download=1/);

  const budget = render('phases-dates-budget');
  assert.equal((budget.match(/<tbody>[\s\S]*?<\/tbody>/)[0].match(/<tr>/g) ?? []).length, 9);
  assert.match(budget, /≥ 75%/);
  assert.doesNotMatch(budget, /\\text\{|\\%|\$\\ge/);
});

test('tooltips resolve all glossary labels and disambiguate aliases without changing surrounding words', () => {
  const { glossaryMatches, GLOSSARY_ITEMS } = glossary;
  assert.equal(GLOSSARY_ITEMS.length, 57);
  for (const entry of GLOSSARY_ITEMS) {
    const [match] = glossaryMatches(entry.term);
    assert.equal(match.word, entry.term);
    assert.equal(match.entry, entry);
    assert.doesNotMatch(entry.def, /\\text\{|[$*`]/);
  }
  const matches = [...glossaryMatches('Show Shop DM Pay, CEDA, CASS/CCAS and iT.NETWORK; not CEDAR, safe or iTxNETWORK.')];
  assert.deepEqual(matches.map((m) => m.word), ['Shop DM Pay', 'CEDA', 'CASS', 'CCAS', 'iT.NETWORK']);
  assert.equal(matches[2].entry, matches[3].entry);
  assert.match(matches[1].entry.def, /digital and green|BRIDGE digitization grants/);
});
