import React from 'react';
import { FileDown } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { DOSSIER_PDF_DOWNLOAD_URL, DOSSIER_PDF_FILENAME } from '../../data/mediaAssets';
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
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';

  return (
    <aside
      aria-label="Dossier chapter navigation"
      className={`${
        mobileNavOpen ? 'block' : 'hidden'
      } lg:block lg:w-[19rem] shrink-0 self-start lg:sticky lg:top-24`}
    >
      <div className={`rounded-3xl border p-5 ${cardSurface}`}>
        <div className="flex items-center justify-between mb-3.5 px-1.5">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.09em] ${accentCoral}`}>
            Dossier Chapters
          </span>
          <span className={`text-xs font-semibold ${textMuted}`}>
            {activeIndex + 1} of {CHAPTERS.length}
          </span>
        </div>

        <nav className="space-y-1.5">
          {CHAPTERS.map((chap) => {
            const Icon = chap.icon;
            const active = chap.id === activeChapterId;
            return (
              <button
                key={chap.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => goToChapter(chap.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-all ${
                  active
                    ? 'ansanm-grad-bg text-white shadow-md'
                    : isDark
                    ? 'text-[#CBD5E1] hover:bg-[#222644]/80'
                    : 'text-[#1E293B] hover:bg-[#F1F5F9]'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${
                    active
                      ? 'bg-white/20 text-white'
                      : isDark
                      ? 'bg-[#101324] text-[#A59BFF]'
                      : 'bg-[#EEF2FF] text-[#4338CA]'
                  }`}
                >
                  {chap.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold leading-snug">{chap.shortTitle}</div>
                </div>
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'opacity-55'}`} />
              </button>
            );
          })}
        </nav>

        {/* Two-Tier On-Island Budget Snapshot inside Sidebar */}
        <div className={`mt-5 pt-5 border-t space-y-2.5 ${isDark ? 'border-[#2A2E4D]' : 'border-[#E2E8F0]'}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={textMuted}>Lean Core Net Ask</span>
            <span className={`font-bold ${accentEmerald}`}>
              {formatMoney(phase1Budget.leanNet, currencyMode === 'XCD' ? 'XCD' : 'USD', true)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className={textMuted}>+ Ideal Module (Opt.)</span>
            <button
              type="button"
              aria-pressed={includeIdealModule}
              onClick={() => setIncludeIdealModule(!includeIdealModule)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all border ${
                includeIdealModule
                  ? 'bg-[#5B4BCC] text-white border-[#5B4BCC]'
                  : isDark
                  ? 'bg-[#101324] text-[#CBD5E1] border-[#2A2E4D] hover:border-[#8B7FFF]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:border-[#5B4BCC]'
              }`}
            >
              {includeIdealModule
                ? `ON (+${formatMoney(25000, currencyMode === 'XCD' ? 'XCD' : 'USD', true)})`
                : 'OFF (USD 0)'}
            </button>
          </div>
          <div
            className={`rounded-2xl p-3 border ${
              isDark ? 'bg-[#101324] border-[#2A2E4D]' : 'bg-[#F8FAFC] border-[#E2E8F0]'
            }`}
          >
            <div className={`text-[10.5px] uppercase tracking-wider font-bold ${textMuted}`}>
              {includeIdealModule ? 'Ideal Full Net Ask' : 'Active Lean Net Ask'}
            </div>
            <div className="ansanm-heading font-extrabold text-[15px] mt-0.5">
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
          </div>

          <a
            href={DOSSIER_PDF_DOWNLOAD_URL}
            download={DOSSIER_PDF_FILENAME}
            className={`mt-1 w-full flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-2xl border text-left transition-all ${
              isDark
                ? 'bg-[#5B4BCC]/20 border-[#8B7FFF]/45 text-white hover:bg-[#5B4BCC]/30'
                : 'bg-[#F5F3FF] border-[#C7D2FE] text-[#0F172A] hover:border-[#5B4BCC]'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold">Download Dossier PDF</div>
              <div className={`text-[11px] mt-0.5 truncate ${textMuted}`}>
                {DOSSIER_PDF_FILENAME}
              </div>
            </div>
            <span className="w-8 h-8 rounded-xl bg-[#5B4BCC] text-white flex items-center justify-center shrink-0">
              <FileDown className="w-4 h-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}
