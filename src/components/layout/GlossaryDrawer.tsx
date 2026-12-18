import React, { useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { GLOSSARY_CATEGORIES, GLOSSARY_ITEMS } from '../../data/glossary';

export function GlossaryDrawer({
  glossaryOpen,
  setGlossaryOpen,
  isDark,
  elevatedSurface,
  textSecondary,
  textMuted,
  glossaryQuery,
  setGlossaryQuery,
  glossaryCategory,
  setGlossaryCategory,
  filteredGlossary,
}) {
  useEffect(() => {
    if (!glossaryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGlossaryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [glossaryOpen, setGlossaryOpen]);

  if (!glossaryOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setGlossaryOpen(false);
      }}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
    >
      <div
        className={`w-full max-w-2xl h-full flex flex-col border-l p-6 sm:p-8 overflow-y-auto ${
          isDark
            ? 'bg-[#121528] border-[#2A2E4D] text-[#F8FAFC]'
            : 'bg-white border-[#CBD5E1] text-[#0F172A]'
        }`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <h3 id="glossary-drawer-title" className="ansanm-heading text-xl font-extrabold">
              Executive Glossary &amp; Key Terms ({GLOSSARY_ITEMS.length})
            </h3>
            <p className={`text-xs sm:text-sm mt-0.5 ${textMuted}`}>
              Synchronized plain-English reference for business, constituency &amp; legal
              reviewers
            </p>
          </div>
          <button
            type="button"
            onClick={() => setGlossaryOpen(false)}
            className="p-2 rounded-full hover:bg-current/10"
            aria-label="Close Glossary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative mt-5 mb-3.5">
          <Search className={`w-4 h-4 absolute left-3.5 top-3 ${textMuted}`} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search glossary terms"
            value={glossaryQuery}
            onChange={(e) => setGlossaryQuery(e.target.value)}
            placeholder="Search terms (e.g., CCAC, DAIC, FiX27, 10% PIT, RocketShip, MiCA)..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-sm border ${
              isDark
                ? 'bg-[#0C0E1A] border-[#2A2E4D] text-white'
                : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
            }`}
          />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5" role="group" aria-label="Glossary categories">
          {GLOSSARY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={glossaryCategory === cat}
              onClick={() => setGlossaryCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                glossaryCategory === cat
                  ? 'bg-[#5B4BCC] text-white border-[#5B4BCC]'
                  : isDark
                  ? 'bg-[#0C0E1A] border-[#2A2E4D] text-[#CBD5E1]'
                  : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155]'
              }`}
            >
              {cat === 'ALL' ? 'All' : cat}
            </button>
          ))}
        </div>

        <div className="space-y-3.5 flex-1 overflow-y-auto pr-1">
          {filteredGlossary.map((item, i) => {
            const ledgerNum = GLOSSARY_ITEMS.indexOf(item) + 1;
            const tone = /DXM|Platform/i.test(item.category)
              ? 'indigo'
              : /Payments|Squads/i.test(item.category)
              ? 'magenta'
              : /Governance/i.test(item.category)
              ? 'emerald'
              : 'coral';
            return (
              <div key={i} className={`dossier-item-card dossier-item-card--${tone}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="ansanm-heading font-extrabold text-[0.98rem] leading-snug">
                    {ledgerNum > 0 ? `${ledgerNum}. ` : ''}
                    {item.term}
                  </span>
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider ${textMuted}`}>
                    {item.category}
                  </span>
                </div>
                <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>{item.def}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
