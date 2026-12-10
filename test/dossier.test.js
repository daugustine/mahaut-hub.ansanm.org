import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let server, glossary, chapters, article;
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
});
after(() => server?.close());

test('the reading view includes the new pitch, embedded video, presentation deck, and complete budget table with readable notation', () => {
  const render = (id) => renderToStaticMarkup(createElement(article, {
    nodes: chapters.find((c) => c.id === id).nodes, surface: '',
  }));
  const intro = render('exec-summary');
  assert.match(intro, /The 60-Second Business Pitch/);
  assert.match(intro, /54\.1%/);
  assert.match(intro, /<button[^>]*class="glossary-term"[^>]*>CEDA<\/button>/);

  const videoPos = intro.indexOf('https://go43vszkjaz3ltnz.public.blob.vercel-storage.com/Ansanm%20Mahaut%20-%20MVP%20-%20Video.mp4');
  const elevatorHeadingPos = intro.indexOf('<h2>The Elevator Pitch</h2>');
  const pitchPos = intro.indexOf('The 60-Second Business Pitch');
  const execPos = intro.indexOf('0. Executive Summary:');
  const guardrailsPos = intro.indexOf('Four Guardrails That Make This Safe');
  const deckEmbedPos = intro.indexOf('data-presentation-deck="true"');
  const deckDownloadPos = intro.indexOf('https://go43vszkjaz3ltnz.public.blob.vercel-storage.com/Ansanm%20Mahaut%20-%20MVP%20-%20Presentation.pdf?download=1');

  assert.ok(videoPos > -1 && elevatorHeadingPos > videoPos && pitchPos > elevatorHeadingPos && pitchPos < execPos, 'Video must appear right before The Elevator Pitch');
  assert.ok(guardrailsPos > execPos && deckEmbedPos > guardrailsPos && deckDownloadPos > guardrailsPos, 'Presentation deck embed and download must appear after Executive Summary');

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
