import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';

export function ChapterStepper({
  isDark,
  cardSurface,
  activeIndex,
  goToChapter,
}) {
  return (
    <div
      className={`rounded-3xl border p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 ${cardSurface}`}
    >
      {activeIndex > 0 ? (
        <button
          onClick={() => goToChapter(CHAPTERS[activeIndex - 1].id)}
          className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
            isDark
              ? 'bg-[#101324] border-[#2A2E4D] text-[#E2E8F0] hover:border-[#8B7FFF]'
              : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#5B4BCC]'
          }`}
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>
            {CHAPTERS[activeIndex - 1].num}. {CHAPTERS[activeIndex - 1].shortTitle}
          </span>
        </button>
      ) : (
        <div className="hidden sm:block" />
      )}

      {activeIndex < CHAPTERS.length - 1 ? (
        <button
          onClick={() => goToChapter(CHAPTERS[activeIndex + 1].id)}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold text-white ansanm-grad-bg shadow-md hover:opacity-95 transition-all"
        >
          <span>
            Next: {CHAPTERS[activeIndex + 1].num}. {CHAPTERS[activeIndex + 1].shortTitle}
          </span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      ) : (
        <button
          onClick={() => goToChapter('exec-summary')}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold text-white ansanm-grad-bg shadow-md"
        >
          <span>Return to Executive Summary</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      )}
    </div>
  );
}
