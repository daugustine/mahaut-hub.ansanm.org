import React from 'react';
import { GlossaryText } from '../GlossaryText';

export function ChapterHeroHeader({
  isDark = true,
  currentChapter,
  cardSurface,
  textSecondary,
  textMuted,
}) {
  return (
    <section className={`rounded-3xl border p-6 sm:p-8 ${cardSurface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
            isDark
              ? 'bg-[#FF8E72]/15 text-[#FF8E72] border-[#FF8E72]/30'
              : 'bg-[#FFF1EC] text-[#B43B1B] border-[#FDBA9C]'
          }`}
        >
          Section {currentChapter.num} • {currentChapter.shortTitle}
        </span>
        <span className={`text-xs font-medium ${textMuted}`}>
          December 2026 • Plain-English Business Edition
        </span>
      </div>

      <h1 className="ansanm-heading text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
        <GlossaryText text={currentChapter.title} />
      </h1>
      <p className={`mt-3 text-sm sm:text-base leading-relaxed max-w-4xl ${textSecondary}`}>
        {currentChapter.id === 'executive-glossary'
          ? 'Search by term, acronym, or definition, or choose a category.'
          : 'Hover over, focus, or tap an underlined term to read its glossary definition.'}
      </p>
    </section>
  );
}
