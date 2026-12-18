import React from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_CATEGORIES, GLOSSARY_ITEMS } from '../data/glossary';

function getCategoryCardTone(category: string): 'indigo' | 'coral' | 'magenta' | 'emerald' {
  if (/DXM|Platform/i.test(category)) return 'indigo';
  if (/Consortium|Coalition|Chamber/i.test(category)) return 'coral';
  if (/Payments|Squads/i.test(category)) return 'magenta';
  if (/Governance/i.test(category)) return 'emerald';
  return 'indigo';
}

export function Chapter08ExecutiveGlossary({
  isDark,
  cardSurface,
  textSecondary,
  textMuted,
  glossaryQuery,
  setGlossaryQuery,
  glossaryCategory,
  setGlossaryCategory,
  filteredGlossary,
}) {
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';

  return (
    <div className="space-y-7">
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
              Appendix D • {GLOSSARY_ITEMS.length} Curated Executive Definitions
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Search &amp; Filter Key Terms, Partners &amp; Governance Safeguards
            </h3>
          </div>

          <div className="relative w-full xl:w-88 shrink-0">
            <Search className={`w-4 h-4 absolute left-3.5 top-3 ${textMuted}`} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search executive glossary"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={`Search ${GLOSSARY_ITEMS.length} terms (e.g., Ansanm DXM, COS, PayFac, Shop DM)...`}
              className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-sm border ${
                isDark
                  ? 'bg-[#101324] border-[#2A2E4D] text-white'
                  : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
              }`}
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Glossary category filter">
          {GLOSSARY_CATEGORIES.map((cat) => {
            const count =
              cat === 'ALL'
                ? GLOSSARY_ITEMS.length
                : GLOSSARY_ITEMS.filter((g) => g.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={glossaryCategory === cat}
                onClick={() => setGlossaryCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  glossaryCategory === cat
                    ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                    : isDark
                    ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1] hover:border-[#8B7FFF]'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
                }`}
              >
                {cat === 'ALL' ? `All Terms (${count})` : `${cat} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Print-PDF Style Numbered Reference Ledger Cards */}
        <div className="space-y-3.5">
          {filteredGlossary.map((item) => {
            const ledgerNum = GLOSSARY_ITEMS.indexOf(item) + 1;
            const tone = getCategoryCardTone(item.category);
            return (
              <div
                key={item.term}
                className={`dossier-item-card dossier-item-card--${tone}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <h4 className="ansanm-heading font-extrabold text-base sm:text-[1.06rem] leading-snug">
                    {ledgerNum > 0 ? `${ledgerNum}. ` : ''}
                    {item.term}
                  </h4>
                  <span
                    className={`text-[10.5px] font-extrabold uppercase tracking-[0.07em] ${textMuted}`}
                  >
                    {item.category}
                  </span>
                </div>
                <p className={`text-[0.95rem] leading-[1.74] ${textSecondary}`}>{item.def}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
