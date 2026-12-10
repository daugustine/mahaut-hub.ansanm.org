import React from 'react';
import { FileDown } from 'lucide-react';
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
  phase1Budget,
  includeIdealModule,
  setIncludeIdealModule,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';

  return (
    <aside
      aria-label="Dossier chapter navigation"
      className={`${
        mobileNavOpen ? 'block' : 'hidden'
      } lg:block lg:w-72 shrink-0 self-start lg:sticky lg:top-24`}
    >
      <div className={`rounded-3xl border p-4 ${cardSurface}`}>
        <div className="flex items-center justify-between mb-3 px-2">
          <span className={`text-[11px] font-bold uppercase tracking-wider ${accentCoral}`}>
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
                type="button"
                aria-current={active ? 'page' : undefined}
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
                      ? 'bg-[#1A1A2E] text-[#A59BFF]'
                      : 'bg-[#F1F5F9] text-[#4338CA]'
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

        {/* Two-Tier On-Island Budget Snapshot inside Sidebar */}
        <div className={`mt-4 pt-4 border-t ${isDark ? 'border-[#2D2D4A]' : 'border-[#E2E8F0]'}`}>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className={textMuted}>Lean Core Net Ask</span>
            <span className={`font-bold ${accentEmerald}`}>
              {formatMoney(phase1Budget.leanNet, currencyMode === 'XCD' ? 'XCD' : 'USD', true)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className={textMuted}>+ Ideal Module (Opt.)</span>
            <button
              type="button"
              aria-pressed={includeIdealModule}
              onClick={() => setIncludeIdealModule(!includeIdealModule)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all border ${
                includeIdealModule
                  ? 'bg-[#5B4BCC] text-white border-[#5B4BCC]'
                  : isDark
                  ? 'bg-[#1A1A2E] text-[#CBD5E1] border-[#373755] hover:border-[#8B7FFF]'
                  : 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1] hover:border-[#5B4BCC]'
              }`}
            >
              {includeIdealModule
                ? `ON (+${formatMoney(25000, currencyMode === 'XCD' ? 'XCD' : 'USD', true)})`
                : 'OFF (USD 0)'}
            </button>
          </div>
          <div
            className={`rounded-xl p-2.5 text-xs ${
              isDark ? 'bg-[#1A1A2E]' : 'bg-[#F1F5F9]'
            }`}
          >
            <div className={`text-[10px] uppercase font-bold ${textMuted}`}>
              {includeIdealModule ? 'Ideal Full Net Ask' : 'Active Lean Net Ask'}
            </div>
            <div className="font-extrabold text-sm mt-0.5">
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
          </div>

          <a
            href="/api/dossier-pdf"
            download="From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf"
            className={`mt-3 w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl border text-left transition-all ${
              isDark
                ? 'bg-[#5B4BCC]/20 border-[#8B7FFF]/50 text-white hover:bg-[#5B4BCC]/30'
                : 'bg-[#EEF2FF] border-[#5B4BCC]/40 text-[#0F172A] hover:border-[#5B4BCC]'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold">Download PDF Dossier</div>
              <div className={`text-[10px] truncate ${textMuted}`}>
                Master White Paper (2027–2028)
              </div>
            </div>
            <span className="w-7 h-7 rounded-xl bg-[#5B4BCC] text-white flex items-center justify-center shrink-0">
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}
