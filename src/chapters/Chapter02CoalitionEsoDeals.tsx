import { useState } from 'react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { CheckCircle2, ChevronDown, Search } from 'lucide-react';
import { AnsanmLogo } from '../components/logos/AnsanmLogo';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerPill } from '../components/logos/PartnerMarks';
import {
  DEAL_CIRCLES,
  STANDARD_DEAL_PACKAGES,
  MASTER_ORG_DIRECTORY,
} from '../data/coalitionAndDeals';

export function Chapter02CoalitionEsoDeals({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  selectedCircleIdx,
  setSelectedCircleIdx,
  orgCategoryFilter,
  setOrgCategoryFilter,
  orgSearchQuery,
  setOrgSearchQuery,
  filteredOrgs,
}) {
  const [appendixOpen, setAppendixOpen] = useState(false);
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';

  return withGlossaryTerms(
    <div className="space-y-7">

      {/* Concentric Deal Pipeline Explorer (Hyper-Local Mahaut Outward) */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Demand-Side Deal Engine • Starting Hyper-Local &amp; Expanding Outward
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Five Concentric Circles of Deal Flow (Mahaut &rarr; DAIC &rarr; CCAC &rarr; BCCI &amp; CDFA/FiX27 &rarr; NA/EU)
            </h3>
            <p className={`text-sm sm:text-[0.95rem] leading-[1.72] mt-2 max-w-3xl ${textSecondary}`}>
              Initial Ansanm Hub conversations are <strong>already completed with CCAC
              (Council of Caribbean Associations – Canada, <code>caribbeancouncilcanada.org</code>)
              and BCCI (Barbados Chamber of Commerce &amp; Industry)</strong>—both ready to
              engage their members—alongside <strong>CDFA / FiX27</strong>,{' '}
              <strong>DRA</strong>, and outreach to the <strong>Dominica Chamber (DAIC)</strong>.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold shrink-0 self-start ${
              isDark ? 'bg-[#10B981]/20 text-[#34D399]' : 'bg-[#D1FAE5] text-[#047857]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />5 Pre-Committed Clients Locked Pre-Day 1
          </span>
        </div>

        {/* Upfront Warm Demand-Side BSO & Diaspora Logo Strip (Spacious 2–3 Column Grid) */}
        <div className={`rounded-2xl p-5 sm:p-6 border mb-6 ${elevatedSurface}`}>
          <div className={`text-xs font-extrabold uppercase tracking-[0.08em] mb-4 ${accentEmerald}`}>
            Active &amp; Approached Demand-Side Deal Channels Across All 5 Circles
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <div className="dossier-item-card dossier-item-card--coral">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 ${accentCoral}`}>
                Circle 1 • Hyper-Local
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <PartnerPill partnerKey="DSC" height={24} />
              </div>
              <div className="ansanm-heading text-sm font-extrabold">Mahaut SMEs &amp; Shop DM Pay</div>
              <div className={`text-xs leading-relaxed mt-1 ${textMuted}`}>
                2-Step XCD 2,700 Charter Co-Pays across 15 Mahaut communities
              </div>
            </div>

            <div className="dossier-item-card dossier-item-card--coral">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 ${accentCoral}`}>
                Circle 2 • All-Dominica
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <PartnerPill partnerKey="DAIC" height={24} />
              </div>
              <div className="ansanm-heading text-sm font-extrabold">DAIC, Credit Unions &amp; Private Sector</div>
              <div className={`text-xs leading-relaxed mt-1 ${textMuted}`}>
                Dominica Chamber, independent SMEs &amp; strict sponsor conflict firewall
              </div>
            </div>

            <div className="dossier-item-card dossier-item-card--emerald">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 ${accentEmerald}`}>
                Circle 3 • Diaspora (Warm)
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <PartnerPill partnerKey="CCAC" height={24} />
              </div>
              <div className="ansanm-heading text-sm font-extrabold">CCAC, DRA &amp; Force Four</div>
              <div className={`text-xs leading-relaxed mt-1 ${textMuted}`}>
                CCAC ready to engage ~10 associations + DRA (~100) &amp; TalentBank
              </div>
            </div>

            <div className="dossier-item-card dossier-item-card--emerald">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 ${accentEmerald}`}>
                Circle 4 • Regional (Warm)
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <PartnerPill partnerKey="BCCI" height={22} />
                <PartnerPill partnerKey="FIX27" height={22} />
              </div>
              <div className="ansanm-heading text-sm font-extrabold">BCCI, CDFA, FiX27 &amp; OECS</div>
              <div className={`text-xs leading-relaxed mt-1 ${textMuted}`}>
                BCCI ready to engage + self-funded FiX27 Lounge, BRIDGE &amp; CARDTP
              </div>
            </div>

            <div className="dossier-item-card dossier-item-card--indigo md:col-span-2 xl:col-span-2">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 ${accentIndigo}`}>
                Circle 5 • NA &amp; EU Export
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <PartnerPill partnerKey="DX_ALLIANCE" height={22} />
                <PartnerPill partnerKey="CLOUD_CARIB" height={22} />
              </div>
              <div className="ansanm-heading text-sm font-extrabold">NA/EU Payment-Ops &amp; RegTech Squads</div>
              <div className={`text-xs leading-relaxed mt-1 ${textMuted}`}>
                Nearshore payment operations, EU MiCA CASPs &amp; AI compliance buyers under zero-EOR contracts
              </div>
            </div>
          </div>
        </div>

        {/* Circle Filter Pills ('ALL' Active by Default so Nothing Is Hidden) */}
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter concentric deal circles">
          <button
            type="button"
            aria-pressed={selectedCircleIdx === 'ALL'}
            onClick={() => setSelectedCircleIdx('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              selectedCircleIdx === 'ALL'
                ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                : isDark
                ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1] hover:border-[#8B7FFF]'
                : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
            }`}
          >
            All 5 Circles (Full Pipeline)
          </button>
          {DEAL_CIRCLES.map((c, idx) => (
            <button
              key={idx}
              type="button"
              aria-pressed={selectedCircleIdx === idx}
              onClick={() => setSelectedCircleIdx(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedCircleIdx === idx
                  ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                  : isDark
                  ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1] hover:border-[#8B7FFF]'
                  : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
              }`}
            >
              {c.shortTab}
            </button>
          ))}
        </div>

        {/* Visible Deal Circle Cards (All 5 Shown by Default, or Filtered Single Circle) */}
        <div className="space-y-5">
          {(selectedCircleIdx === 'ALL'
            ? DEAL_CIRCLES
            : [DEAL_CIRCLES[selectedCircleIdx]]
          ).map((activeCircle, cIdx) => (
            <div key={cIdx} className={`rounded-2xl p-6 sm:p-7 border border-l-4 border-l-[#5B4BCC] ${elevatedSurface}`}>
              <div className="space-y-4 pb-5 border-b border-slate-200/80 dark:border-[#2A2E4D]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className={`text-xs font-extrabold uppercase tracking-wider ${accentCoral}`}>
                      {activeCircle.ring}
                    </div>
                    <h4 className="ansanm-heading text-lg sm:text-xl font-extrabold mt-1">
                      {activeCircle.geography}
                    </h4>
                  </div>
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold ${
                      isDark
                        ? 'bg-[#10B981]/20 text-[#34D399]'
                        : 'bg-[#D1FAE5] text-[#047857]'
                    }`}
                  >
                    {activeCircle.status}
                  </span>
                </div>

                <div className={`text-sm leading-relaxed ${textMuted}`}>
                  <strong>Anchor BSOs &amp; Channels:</strong> {activeCircle.partners}
                </div>

                {/* Official Partner Logos + Clean Styled Partner Pills */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeCircle.logoKeys?.map((k) => (
                    <PartnerPill key={k} partnerKey={k} height={26} />
                  ))}
                  {activeCircle.includeCdfa && (
                    <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
                      <CdfaLogo variant="secondary" isDark={false} size={26} />
                    </div>
                  )}
                  {activeCircle.textPartners?.map((tp) => (
                    <span
                      key={tp}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-xl border ${
                        isDark
                          ? 'bg-[#15182C] border-[#2A2E4D] text-[#E2E8F0]'
                          : 'bg-white border-[#CBD5E1] text-[#334155]'
                      }`}
                    >
                      {tp}
                    </span>
                  ))}
                </div>

                <div className="text-sm font-bold pt-1">
                  Target Deal Size: <span className={accentIndigo}>{activeCircle.dealSize}</span>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className={`text-xs font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
                  Concrete Deal Packages &amp; Revenue Wedges
                </div>
                {activeCircle.opportunities.map((opp, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm leading-[1.72]">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${accentEmerald}`} />
                    <span className={textSecondary}>{opp}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Standardized BSO & Diaspora Deal Catalog ("From Barrels to Backlogs") */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-[#2A2E4D]">
          <div className={`text-xs font-extrabold uppercase tracking-[0.08em] mb-4 ${accentCoral}`}>
            How CCAC, BCCI, DAIC &amp; CDFA Convert Introductions into Signed Contracts
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {STANDARD_DEAL_PACKAGES.map((pkg, idx) => (
              <div key={idx} className="dossier-item-card dossier-item-card--indigo flex flex-col">
                <span className={`text-[11px] font-extrabold uppercase tracking-wider ${accentIndigo}`}>
                  {pkg.channels}
                </span>
                <h5 className="ansanm-heading font-extrabold text-base sm:text-lg mt-1.5">
                  {pkg.tier}
                </h5>
                <div className={`text-sm font-extrabold mt-1 ${accentEmerald}`}>
                  {pkg.price}
                </div>
                <p className={`text-sm mt-2.5 leading-[1.7] ${textSecondary}`}>
                  {pkg.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Collapsible 34-Organization Ecosystem Audit Appendix */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
              Ecosystem Audit Appendix • 100% Non-Duplication Accountability
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Complete Organization &amp; Partner Coverage Directory ({MASTER_ORG_DIRECTORY.length} Entities)
            </h3>
            <p className={`text-sm leading-relaxed mt-1.5 max-w-3xl ${textSecondary}`}>
              Collapsed by default so Phase 1 execution stays front-and-center—expand anytime to
              audit every institutional, BSO, diaspora, local Dominican, and policy partner.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={appendixOpen}
            onClick={() => setAppendixOpen(!appendixOpen)}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border shrink-0 self-start xl:self-center transition-all ${
              appendixOpen
                ? 'bg-[#5B4BCC] text-white border-[#5B4BCC]'
                : isDark
                ? 'bg-[#101324] border-[#2A2E4D] text-[#E2E8F0] hover:border-[#8B7FFF]'
                : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#5B4BCC]'
            }`}
          >
            <span>
              {appendixOpen
                ? 'Hide 34-Entity Ecosystem Appendix'
                : `View Full ${MASTER_ORG_DIRECTORY.length}-Entity Ecosystem Appendix`}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${appendixOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {appendixOpen && (
          <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-[#2A2E4D]">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2" role="group" aria-label="Organization categories">
                {[
                  { key: 'ALL', label: `All (${MASTER_ORG_DIRECTORY.length})` },
                  {
                    key: 'DEAL_FLOW',
                    label: `Deal Flow & BSOs (${MASTER_ORG_DIRECTORY.filter((o) => o.category === 'DEAL_FLOW').length})`
                  },
                  {
                    key: 'COALITION',
                    label: `Launch Coalition & ESO (${MASTER_ORG_DIRECTORY.filter((o) => o.category === 'COALITION').length})`
                  },
                  {
                    key: 'DOMINICA_ECO',
                    label: `Dominica & Local Allies (${MASTER_ORG_DIRECTORY.filter((o) => o.category === 'DOMINICA_ECO').length})`
                  },
                  {
                    key: 'POLICY_TECH',
                    label: `Policy, Mobility & Public (${MASTER_ORG_DIRECTORY.filter((o) => o.category === 'POLICY_TECH').length})`
                  },
                  {
                    key: 'CORE',
                    label: `Core & Anchors (${MASTER_ORG_DIRECTORY.filter((o) => o.category === 'CORE').length})`
                  }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={orgCategoryFilter === tab.key}
                    onClick={() => setOrgCategoryFilter(tab.key)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      orgCategoryFilter === tab.key
                        ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                        : isDark
                        ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1]'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Quick Search Input */}
              <div className="relative w-full xl:w-80 shrink-0">
                <Search className={`w-4 h-4 absolute left-3.5 top-3 ${textMuted}`} aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Filter organizations"
                  value={orgSearchQuery}
                  onChange={(e) => setOrgSearchQuery(e.target.value)}
                  placeholder="Filter orgs (e.g., CCAC, DAIC, OECS, GEMS)..."
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-2xl text-sm border ${
                    isDark
                      ? 'bg-[#101324] border-[#2A2E4D] text-white'
                      : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
                  }`}
                />
              </div>
            </div>

            {/* Directory Cards Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {filteredOrgs.map((org: any, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl p-5 sm:p-6 border border-l-4 border-l-[#5B4BCC] flex flex-col justify-between ${elevatedSurface}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#5B4BCC]/12 ${accentIndigo}`}>
                        {org.categoryLabel}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          isDark
                            ? 'bg-[#10B981]/15 text-[#34D399]'
                            : 'bg-[#D1FAE5] text-[#047857]'
                        }`}
                      >
                        {org.status}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div>
                        <h4 className="ansanm-heading font-extrabold text-base">
                          {org.name}
                        </h4>
                        <div className={`text-xs font-bold mt-0.5 ${accentCoral}`}>
                          Role: {org.dealRole}
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center gap-1.5">
                        {org.partnerKey && <PartnerPill partnerKey={org.partnerKey} height={22} />}
                        {org.secondaryPartnerKey && (
                          <PartnerPill partnerKey={org.secondaryPartnerKey} height={20} />
                        )}
                        {org.isCdfa && (
                          <div className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0]">
                            <CdfaLogo variant="secondary" isDark={false} size={22} />
                          </div>
                        )}
                        {org.isAnsanm && <AnsanmLogo isDark={isDark} size={22} />}
                      </div>
                    </div>

                    <p className={`text-sm leading-[1.7] ${textSecondary}`}>{org.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
