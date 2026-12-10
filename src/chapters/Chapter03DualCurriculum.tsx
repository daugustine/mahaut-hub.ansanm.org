import React from 'react';
import { Code2, Store } from 'lucide-react';
import { PartnerPill } from '../components/logos/PartnerMarks';
import { BUILDER_CURRICULUM, CLIENT_CURRICULUM } from '../data/curricula';

export function Chapter03DualCurriculum({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  curriculumView,
  setCurriculumView,
}) {
  return (
    <div className="space-y-6">
      {/* Top Rationale + View Switcher */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase text-[#FF8E72]">
              Closing CEDA’s Execution Deficit • Two-Sided Enablement
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              Why We Train Both Youth Builders AND Business Clients Together
            </h3>
            <p className={`text-xs mt-1 leading-relaxed ${textSecondary}`}>
              Our CEDA research proved that handing new software to an overwhelmed small
              business owner without process habits leads to Month-4 abandonment. Synchronizing
              a <strong>35–40 hr/wk Builder Apprenticeship</strong> with a{' '}
              <strong>2 hr/wk Plain-English MSME Owner Clinic</strong> ensures every deployment
              produces audited cashflow gains.
            </p>
          </div>

          <div
            className={`inline-flex rounded-2xl p-1 border self-start ${
              isDark ? 'bg-[#1A1A2E] border-[#373755]' : 'bg-[#F1F5F9] border-[#CBD5E1]'
            }`}
          >
            {[
              { key: 'BOTH', label: 'Side-by-Side' },
              { key: 'BUILDERS', label: 'Builders Only' },
              { key: 'CLIENTS', label: 'MSME Clients Only' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setCurriculumView(tab.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  curriculumView === tab.key
                    ? 'ansanm-grad-bg text-white shadow'
                    : isDark
                    ? 'text-[#CBD5E1]'
                    : 'text-[#334155]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Curriculum Grid */}
      <div
        className={`grid grid-cols-1 ${
          curriculumView === 'BOTH' ? 'lg:grid-cols-2' : ''
        } gap-6`}
      >
        {/* Track A: Youth Builders */}
        {(curriculumView === 'BOTH' || curriculumView === 'BUILDERS') && (
          <div className={`rounded-3xl border p-6 space-y-4 ${cardSurface}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-current/10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#5B4BCC]/20 text-[#8B7FFF] flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="ansanm-heading font-extrabold text-base">
                    Track A: Mahaut Youth Builder Curriculum
                  </h4>
                  <p className={`text-xs ${textMuted}`}>
                    8–10 Young Adults (Ages 18–30) • 35–40 hrs/wk Applied Studio
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <PartnerPill partnerKey="DSC" height={22} />
                <PartnerPill partnerKey="UWI" height={22} />
                <PartnerPill partnerKey="ORBTRONICS" height={20} />
              </div>
            </div>

            {BUILDER_CURRICULUM.map((mod, idx) => (
              <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-bold uppercase text-[#8B7FFF]">
                    {mod.weeks}
                  </span>
                  <span className={`text-[11px] font-semibold ${textMuted}`}>
                    {mod.hours}
                  </span>
                </div>
                <h5 className="ansanm-heading font-bold text-sm sm:text-base">
                  {mod.phase}
                </h5>
                <ul className="mt-2.5 space-y-1.5">
                  {mod.topics.map((t, i) => (
                    <li key={i} className={`text-xs flex items-start gap-2 ${textSecondary}`}>
                      <span className="text-[#8B7FFF] font-bold mt-0.5">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 pt-2.5 border-t border-current/10 text-xs font-semibold text-[#10B981]">
                  Exit Artifact: {mod.deliverable}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Track B: MSME & Startup Clients */}
        {(curriculumView === 'BOTH' || curriculumView === 'CLIENTS') && (
          <div className={`rounded-3xl border p-6 space-y-4 ${cardSurface}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-current/10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FF8E72]/20 text-[#FF8E72] flex items-center justify-center">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="ansanm-heading font-extrabold text-base">
                    Track B: MSME Client "Presence to Profit" Curriculum
                  </h4>
                  <p className={`text-xs ${textMuted}`}>
                    Business Owners & Staff • 2 hrs/wk Practical Zero-Jargon Clinics
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <PartnerPill partnerKey="DAIC" height={22} />
                <PartnerPill partnerKey="CEDA" height={22} />
              </div>
            </div>

            {CLIENT_CURRICULUM.map((mod, idx) => (
              <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-bold uppercase text-[#FF8E72]">
                    {mod.weeks}
                  </span>
                  <span className={`text-[11px] font-semibold ${textMuted}`}>
                    {mod.hours}
                  </span>
                </div>
                <h5 className="ansanm-heading font-bold text-sm sm:text-base">
                  {mod.phase}
                </h5>
                <ul className="mt-2.5 space-y-1.5">
                  {mod.topics.map((t, i) => (
                    <li key={i} className={`text-xs flex items-start gap-2 ${textSecondary}`}>
                      <span className="text-[#FF8E72] font-bold mt-0.5">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 pt-2.5 border-t border-current/10 text-xs font-semibold text-[#10B981]">
                  Business Outcome: {mod.deliverable}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
