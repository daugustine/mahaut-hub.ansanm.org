import { RuleType } from 'markdown-to-jsx/react';
import { DossierArticle } from '../components/DossierArticle';
import type { DossierNode } from '../data/dossier';

export function Chapter03DualCurriculum({ nodes, cardSurface, curriculumView, setCurriculumView }: {
  nodes: DossierNode[];
  cardSurface: string;
  curriculumView: string;
  setCurriculumView: (view: string) => void;
}) {
  const tracks = nodes.flatMap((node, i) => node.type === RuleType.heading && node.level === 3 ? [i] : []);
  if (tracks.length !== 2) throw new Error('Expected builder and business owner tracks in the curriculum');
  return (
    <>
      <DossierArticle nodes={nodes.slice(0, tracks[0])} surface={cardSurface} />
      <div role="group" aria-label="Curriculum track view" className="flex flex-wrap gap-2">
        {[['BOTH', 'Side-by-side'], ['BUILDERS', 'Youth builders'], ['CLIENTS', 'Business owners']].map(([key, label]) => (
          <button key={key} type="button" aria-pressed={curriculumView === key}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${curriculumView === key ? 'bg-[#5B4BCC] border-[#5B4BCC] text-white' : cardSurface}`}
            onClick={() => setCurriculumView(key)}>{label}</button>
        ))}
      </div>
      <div className={`grid gap-4 ${curriculumView === 'BOTH' ? 'xl:grid-cols-2' : ''}`}>
        {curriculumView !== 'CLIENTS' && <DossierArticle nodes={nodes.slice(tracks[0], tracks[1])} surface={cardSurface} />}
        {curriculumView !== 'BUILDERS' && <DossierArticle nodes={nodes.slice(tracks[1])} surface={cardSurface} />}
      </div>
    </>
  );
}
