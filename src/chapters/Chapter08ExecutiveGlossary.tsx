import React from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_CATEGORIES, GLOSSARY_ITEMS } from '../data/glossary';

export function Chapter08ExecutiveGlossary({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  glossaryQuery,
  setGlossaryQuery,
  glossaryCategory,
  setGlossaryCategory,
  filteredGlossary,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';

  return (
    <div className="space-y-6">
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
              Living Reference • {GLOSSARY_ITEMS.length} Synchronized Definitions
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              Search &amp; Filter Every Term, Partner, Regulation &amp; Financial Metric
            </h3>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className={`w-4 h-4 absolute left-3.5 top-2.5 ${textMuted}`} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search executive glossary"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={`Search ${GLOSSARY_ITEMS.length} terms (e.g., CCAC, MiCA, RocketShip)...`}
              className={`w-full pl-10 pr-4 py-2 rounded-2xl text-xs border ${
                isDark
                  ? 'bg-[#1A1A2E] border-[#373755] text-white'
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
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  glossaryCategory === cat
                    ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                    : isDark
                    ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1]'
                    : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]'
                }`}
              >
                {cat === 'ALL' ? `All Terms (${count})` : `${cat} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Full Two-Column Glossary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGlossary.map((item, idx) => (
            <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <h4 className="ansanm-heading font-extrabold text-sm sm:text-base">
                  {item.term}
                </h4>
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                    isDark
                      ? 'bg-[#FF8E72]/15 text-[#FF8E72]'
                      : 'bg-[#FFF1EC] text-[#B43B1B]'
                  }`}
                >
                  {item.category}
                </span>
              </div>
              <p className={`text-xs leading-relaxed ${textSecondary}`}>{item.def}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
