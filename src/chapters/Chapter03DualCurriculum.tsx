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
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';

  return (
    <div className="space-y-6">
      {/* Top Rationale + View Switcher */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
              Closing CEDA’s Execution Deficit • On-Island Floor Supervision + Owner Enablement
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              Two Repeatable Build Playbooks Supervised In-Person in Mahaut
            </h3>
            <p className={`text-xs mt-1 leading-relaxed ${textSecondary}`}>
              Handing software to an overwhelmed small business owner without process habits leads
              to Month-4 abandonment. Synchronizing a{' '}
              <strong>35–40 hr/wk Builder Apprenticeship</strong> (supervised in person{' '}
              <strong>&gt;=20–25 hrs/wk</strong> by a Resident Dominican Senior Technical Floor
              Lead under Jovan Alleyne’s architecture gates) with a{' '}
              <strong>2 hr/wk Plain-English MSME Owner Clinic</strong> ensures every deployment
              produces audited cashflow gains.
            </p>
          </div>

          <div
            role="group"
            aria-label="Curriculum track view"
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
                type="button"
                aria-pressed={curriculumView === tab.key}
                onClick={() => setCurriculumView(tab.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  curriculumView === tab.key
                    ? 'bg-[#5B4BCC] text-white shadow-xs'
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
                <div className={`w-9 h-9 rounded-xl bg-[#5B4BCC]/15 flex items-center justify-center ${accentIndigo}`}>
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="ansanm-heading font-extrabold text-base">
                    Track A: Mahaut Youth Builder Curriculum
                  </h4>
                  <p className={`text-xs ${textMuted}`}>
                    8–10 Young Adults (Ages 18–30) • Resident Floor Lead (&gt;=20–25 hrs/wk)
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
                  <span className={`text-[11px] font-bold uppercase ${accentIndigo}`}>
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
                      <span className={`${accentIndigo} font-bold mt-0.5`}>•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className={`mt-3 pt-2.5 border-t border-current/10 text-xs font-semibold ${accentEmerald}`}>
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
                <div className={`w-9 h-9 rounded-xl bg-[#FF8E72]/20 flex items-center justify-center ${accentCoral}`}>
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="ansanm-heading font-extrabold text-base">
                    Track B: MSME Client "Presence to Profit" Curriculum
                  </h4>
                  <p className={`text-xs ${textMuted}`}>
                    Business Owners &amp; Staff • 2 hrs/wk Practical Zero-Jargon Clinics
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
                  <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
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
                      <span className={`${accentCoral} font-bold mt-0.5`}>•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className={`mt-3 pt-2.5 border-t border-current/10 text-xs font-semibold ${accentEmerald}`}>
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
