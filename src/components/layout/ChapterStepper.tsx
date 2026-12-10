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
      className={`rounded-3xl border p-4 sm:p-5 flex items-center justify-between gap-4 ${cardSurface}`}
    >
      {activeIndex > 0 ? (
        <button
          onClick={() => goToChapter(CHAPTERS[activeIndex - 1].id)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all ${
            isDark
              ? 'bg-[#1A1A2E] border-[#373755] text-[#E2E8F0] hover:border-[#8B7FFF]'
              : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#0F172A] hover:border-[#5B4BCC]'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>
            {CHAPTERS[activeIndex - 1].num}. {CHAPTERS[activeIndex - 1].shortTitle}
          </span>
        </button>
      ) : (
        <div />
      )}

      {activeIndex < CHAPTERS.length - 1 ? (
        <button
          onClick={() => goToChapter(CHAPTERS[activeIndex + 1].id)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white ansanm-grad-bg shadow-md hover:opacity-95 transition-all"
        >
          <span>
            Next: {CHAPTERS[activeIndex + 1].num}. {CHAPTERS[activeIndex + 1].shortTitle}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      ) : (
        <button
          onClick={() => goToChapter('exec-summary')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white ansanm-grad-bg shadow-md"
        >
          <span>Return to Executive Summary</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
