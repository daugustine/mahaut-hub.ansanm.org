import React from 'react';
import { GlossaryText } from '../GlossaryText';
import { GLOSSARY_ITEMS } from '../../data/glossary';

export function ChapterHeroHeader({
  isDark = true,
  currentChapter,
  cardSurface,
  textSecondary,
  textMuted,
}) {
  const isCover = currentChapter.id === 'exec-summary';

  if (isCover) {
    return (
      <section className="dossier-twilight-card relative overflow-hidden rounded-3xl border border-[#262B4D] p-7 sm:p-10 text-white shadow-lg">
        <div className="ansanm-top-rule absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className="px-3 py-1 rounded-full text-[10.5px] font-extrabold uppercase tracking-[0.09em] bg-[#FF8E72]/18 text-[#FFB4A1] border border-[#FF8E72]/35">
            Multi-Stakeholder Strategic Dossier
          </span>
          <span className="px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-[0.08em] bg-white/8 text-slate-200 border border-white/15">
            Ansanm × Force Four × Immedia PR
          </span>
          <span className="px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-[0.08em] bg-white/8 text-slate-200 border border-white/15">
            120-Day Launch Window • Mahaut, Dominica
          </span>
        </div>

        <h1 className="ansanm-heading text-2xl sm:text-4xl lg:text-[2.35rem] font-extrabold tracking-tight leading-[1.2] text-white max-w-4xl">
          <GlossaryText text={currentChapter.title} />
        </h1>
        {currentChapter.subtitle && (
          <p className="ansanm-heading mt-3 text-base sm:text-lg font-bold leading-snug max-w-3xl text-[#FFB4A1]">
            <GlossaryText text={currentChapter.subtitle} />
          </p>
        )}
        <p className="mt-3.5 text-sm sm:text-[0.98rem] leading-relaxed max-w-3xl text-slate-300">
          December 18, 2026 Edition • Hover over, focus, or tap any underlined term to read its
          plain-English glossary definition.
        </p>
      </section>
    );
  }

  return (
    <section className={`relative overflow-hidden rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
      <div className="ansanm-top-rule absolute inset-x-0 top-0 h-1" aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-[0.08em] border ${
            isDark
              ? 'bg-[#5B4BCC]/20 text-[#C4B5FD] border-[#8B7FFF]/35'
              : 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]'
          }`}
        >
          {currentChapter.partLabel || `Section ${currentChapter.num}`} • {currentChapter.shortTitle}
        </span>
        <span className={`text-xs font-medium ${textMuted}`}>
          Ansanm DXM • 120-Day Launch Edition
        </span>
      </div>

      <h1 className="ansanm-heading text-2xl sm:text-[2.1rem] font-extrabold tracking-tight leading-[1.22]">
        <GlossaryText text={currentChapter.title} />
      </h1>
      <p className={`mt-3 text-sm sm:text-[0.98rem] leading-relaxed max-w-3xl ${textSecondary}`}>
        {currentChapter.id === 'executive-glossary'
          ? `Search by term, partner, or definition, or filter by category across all ${GLOSSARY_ITEMS.length} curated glossary entries.`
          : 'Hover over, focus, or tap any subtly underlined term to view its plain-English definition.'}
      </p>
    </section>
  );
}
