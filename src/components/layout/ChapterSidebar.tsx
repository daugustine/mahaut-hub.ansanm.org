import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { formatMoney } from '../../utils/currency';

export function ChapterSidebar({
  isDark,
  cardSurface,
  textMuted,
  mobileNavOpen,
  activeIndex,
  activeChapterId,
  goToChapter,
  currencyMode,
  includeFix27,
  setIncludeFix27,
  phase1Budget,
}) {
  return (
    <aside
      className={`${
        mobileNavOpen ? 'block' : 'hidden'
      } lg:block lg:w-72 shrink-0 self-start lg:sticky lg:top-24`}
    >
      <div className={`rounded-3xl border p-4 ${cardSurface}`}>
        <div className="flex items-center justify-between mb-3 px-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF8E72]">
            Rational Walkthrough
          </span>
          <span className={`text-[11px] font-semibold ${textMuted}`}>
            {activeIndex + 1} / {CHAPTERS.length}
          </span>
        </div>

        <nav className="space-y-1">
          {CHAPTERS.map((chap) => {
            const Icon = chap.icon;
            const active = chap.id === activeChapterId;
            return (
              <button
                key={chap.id}
                onClick={() => goToChapter(chap.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-left transition-all ${
                  active
                    ? 'ansanm-grad-bg text-white shadow-md'
                    : isDark
                    ? 'text-[#CBD5E1] hover:bg-[#2A2A48]/70'
                    : 'text-[#334155] hover:bg-[#F1F5F9]'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                    active
                      ? 'bg-white/20 text-white'
                      : isDark
                      ? 'bg-[#1A1A2E] text-[#8B7FFF]'
                      : 'bg-[#F1F5F9] text-[#5B4BCC]'
                  }`}
                >
                  {chap.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold truncate">{chap.shortTitle}</div>
                </div>
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'opacity-60'}`} />
              </button>
            );
          })}
        </nav>

        {/* Quick Budget Snapshot inside Sidebar */}
        <div className={`mt-4 pt-4 border-t ${isDark ? 'border-[#2D2D4A]' : 'border-[#E2E8F0]'}`}>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className={textMuted}>Phase 1 Core Net Ask</span>
            <span className="font-bold text-[#10B981]">
              {formatMoney(20000, currencyMode === 'XCD' ? 'XCD' : 'USD', true)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className={textMuted}>+ FiX27 Venue BD (Opt.)</span>
            <button
              onClick={() => setIncludeFix27(!includeFix27)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                includeFix27
                  ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40'
                  : isDark
                  ? 'bg-[#1A1A2E] text-[#94A3B8] border border-[#373755]'
                  : 'bg-[#F1F5F9] text-[#64748B] border border-[#CBD5E1]'
              }`}
            >
              {includeFix27 ? 'ON (+USD 5k)' : 'OFF (USD 0)'}
            </button>
          </div>
          <div
            className={`rounded-xl p-2.5 text-xs ${
              isDark ? 'bg-[#1A1A2E]' : 'bg-[#F1F5F9]'
            }`}
          >
            <div className={`text-[10px] uppercase font-bold ${textMuted}`}>
              Active Net Catalytic Capital
            </div>
            <div className="font-extrabold text-sm mt-0.5">
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
