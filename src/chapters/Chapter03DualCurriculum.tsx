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
    <div className="space-y-6">
      <DossierArticle nodes={nodes.slice(0, tracks[0])} surface={cardSurface} />
      <div
        role="group"
        aria-label="Curriculum track view"
        className={`inline-flex flex-wrap items-center gap-1.5 rounded-2xl border p-1.5 ${cardSurface}`}
      >
        {[
          ['BOTH', 'Both Tracks'],
          ['BUILDERS', 'Track A: Youth Builders'],
          ['CLIENTS', 'Track B: Business Owners'],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={curriculumView === key}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
              curriculumView === key
                ? 'bg-[#5B4BCC] text-white shadow-sm'
                : 'text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-white/8'
            }`}
            onClick={() => setCurriculumView(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={`grid gap-7 ${curriculumView === 'BOTH' ? '2xl:grid-cols-2' : ''}`}>
        {curriculumView !== 'CLIENTS' && (
          <DossierArticle nodes={nodes.slice(tracks[0], tracks[1])} surface={cardSurface} />
        )}
        {curriculumView !== 'BUILDERS' && (
          <DossierArticle nodes={nodes.slice(tracks[1])} surface={cardSurface} />
        )}
      </div>
    </div>
  );
}
