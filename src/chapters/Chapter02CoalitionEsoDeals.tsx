import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Search } from 'lucide-react';
import { AnsanmLogo } from '../components/logos/AnsanmLogo';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerCard, PartnerPill } from '../components/logos/PartnerMarks';
import {
  ORBTRONICS_TRACKS,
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
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';

  return (
    <div className="space-y-6">
      {/* Institutional Launch Campaign Coalition */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
              Institutional Backing • Committed Regional Launch Campaign
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              CEDA, IDB, CTU, Cloud Carib & UWI Launch Coalition + CDFA Fintech Bridge
            </h3>
            <p className={`text-xs mt-1 max-w-3xl ${textSecondary}`}>
              Led by <strong>The DX Alliance</strong> alongside <strong>CDFA</strong>, Ansanm
              serves as the live "Action Layer" transforming CEDA and IDB’s Caribbean
              Digital Transformation Institute (CDTI) from a static diagnostic into an
              execution marketplace—backed by a coordinated regional launch campaign targeting
              15,000+ MSMEs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <PartnerPill partnerKey="DX_ALLIANCE" height={30} />
            <div className="px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
              <CdfaLogo variant="main" isDark={false} size={30} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <PartnerCard
            name="CEDA (Caribbean Export)"
            partnerKey="CEDA"
            status="Active Contract Partner"
            role="Co-leading the regional 'Give-to-Get' MSME launch campaign and connecting CDTI-assessed firms & EUR 50k BRIDGE grant applicants to vetted Ansanm pods."
            isDark={isDark}
          />
          <PartnerCard
            name="IDB (Inter-American Dev. Bank)"
            partnerKey="IDB"
            status="CDTI & CARIBEquity Catalyst"
            role="Championed evolving CDTI into a dynamic two-sided marketplace (Dr. Sylvia Dohnert) while co-funding Orbtronics ESO support via IDB Lab CARIBEquity."
            isDark={isDark}
          />
          <PartnerCard
            name="CTU (Caribbean Telecom Union)"
            partnerKey="CTU"
            status="Executed LOI & Policy Ally"
            role="Co-champion of the Sept 2025 CDAPF ministerial resolution and regional launch campaign partner with interest in sovereign Matrix coordination."
            isDark={isDark}
          />
          <PartnerCard
            name="Cloud Carib"
            partnerKey="CLOUD_CARIB"
            status="Sovereign Hosting Ally"
            role="Regional Tier-3 sovereign cloud & hurricane-resilient disaster recovery partner supporting the launch campaign and regulated enterprise deployments."
            isDark={isDark}
          />
          <PartnerCard
            name="UWI (Univ. of the West Indies)"
            partnerKey="UWI"
            status="MOU Slated for Renewal (Phase 0)"
            role="Committed launch ally; inactive prior MOU slated for Q1 2027 renewal around student/graduate internships, applied curriculum, and ESO incubation."
            isDark={isDark}
          />
          <PartnerCard
            name="Orbtronics ESO"
            partnerKey="ORBTRONICS"
            status="Active CARIBEquity ESO Partner"
            role="Delivering 100% free venture coaching, financial modeling, and startup tracks (LaunchPad, RocketShip, MoonShot) for Ansanm builders and SME clients."
            isDark={isDark}
          />
        </div>

        {/* Local Academic & Regional Free-Movement Enablers */}
        <div className={`mt-4 rounded-2xl p-4 border flex flex-col md:flex-row md:items-center justify-between gap-4 ${elevatedSurface}`}>
          <div className="space-y-1 max-w-2xl">
            <span className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
              Zero Local Duplication &amp; Friction-Free Regional Mobility
            </span>
            <p className={`text-xs leading-relaxed ${textSecondary}`}>
              <strong>Dominica State College (DSC)</strong> graduates feed directly into the
              applied Mahaut apprenticeship, while <strong>CARICOM’s October 2025 Full Free
              Movement</strong> grants Dominican builders indefinite work-permit-free access to
              Barbados’s ~60 fintechs and <strong>BCCI</strong> member enterprises.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <PartnerPill partnerKey="DSC" height={30} />
            <PartnerPill partnerKey="CARICOM" height={30} />
          </div>
        </div>
      </div>

      {/* Orbtronics ESO Three-Track Integration */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
              Zero Administrative Overhead • IDB Lab &amp; EU Global Gateway CARIBEquity
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              How Orbtronics’ Three ESO Tracks Empower Both Mahaut Builders &amp; MSME Clients
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <PartnerPill partnerKey="ORBTRONICS" height={26} />
            <PartnerPill partnerKey="IDB" height={26} />
          </div>
        </div>
        <p className={`text-xs mb-5 ${textSecondary}`}>
          Because The DX Alliance is already onboarded as an active Orbtronics ESO client,
          our youth builders and local/diaspora clients access all three hybrid stages at{' '}
          <strong>USD 0 / XCD 0 tuition cost</strong>—keeping Mahaut Hub overhead radically
          lean.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {ORBTRONICS_TRACKS.map((t, i) => (
            <div
              key={i}
              className={`rounded-2xl p-5 border flex flex-col justify-between ${elevatedSurface}`}
            >
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#5B4BCC]/15 ${accentIndigo}`}>
                  {t.stage}
                </span>
                <h4 className="ansanm-heading text-lg font-extrabold mt-2">{t.name}</h4>
                <div className={`text-[11px] font-medium mt-0.5 ${accentCoral}`}>
                  {t.duration}
                </div>
                <p className={`text-xs mt-2.5 leading-relaxed ${textMuted}`}>
                  {t.curriculum}
                </p>

                <div className="mt-4 space-y-2.5 pt-3 border-t border-current/10">
                  <div>
                    <span className={`text-[11px] font-bold block ${accentEmerald}`}>
                      For Mahaut Youth Builders:
                    </span>
                    <p className={`text-xs leading-relaxed ${textSecondary}`}>
                      {t.forBuilders}
                    </p>
                  </div>
                  <div>
                    <span className={`text-[11px] font-bold block ${accentCoral}`}>
                      For Dominican &amp; Diaspora Clients:
                    </span>
                    <p className={`text-xs leading-relaxed ${textSecondary}`}>
                      {t.forClients}
                    </p>
                  </div>
                </div>
              </div>
              <div className={`mt-4 pt-2 text-[11px] font-mono ${textMuted}`}>{t.url}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Concentric Deal Pipeline Explorer (Hyper-Local Mahaut Outward) */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
              Demand-Side Deal Engine • Starting Hyper-Local &amp; Expanding Outward
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              Five Concentric Circles of Deal Flow (Mahaut &rarr; DAIC &rarr; CCAC &rarr; BCCI &amp; CDFA/FiX27 &rarr; NA/EU)
            </h3>
            <p className={`text-xs mt-1 max-w-3xl ${textSecondary}`}>
              Initial Ansanm Hub conversations are <strong>already completed with CCAC
              (Council of Caribbean Associations – Canada, <code>caribbeancouncilcanada.org</code>)
              and BCCI (Barbados Chamber of Commerce &amp; Industry)</strong>—both ready to
              engage their members—alongside <strong>CDFA / FiX27</strong>,{' '}
              <strong>DRA</strong>, and outreach to the <strong>Dominica Chamber (DAIC)</strong>.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 self-start ${
              isDark ? 'bg-[#10B981]/20 text-[#34D399]' : 'bg-[#D1FAE5] text-[#047857]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />5 Pre-Committed Clients Locked Pre-Day 1
          </span>
        </div>

        {/* Upfront Warm Demand-Side BSO & Diaspora Logo Strip (Always Visible!) */}
        <div className={`rounded-2xl p-4 border mb-5 ${elevatedSurface}`}>
          <div className={`text-[11px] font-bold uppercase tracking-wider mb-3 ${accentEmerald}`}>
            Active &amp; Approached Demand-Side Deal Channels Across All 5 Circles
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className={`rounded-xl p-3 border ${isDark ? 'bg-[#1E1E36] border-[#373755]' : 'bg-white border-[#E2E8F0]'}`}>
              <div className={`text-[10px] font-bold uppercase mb-1.5 ${accentCoral}`}>
                Circle 1 • Hyper-Local
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <PartnerPill partnerKey="DSC" height={22} />
              </div>
              <div className="text-xs font-bold">Mahaut SMEs &amp; Shop DM Pay</div>
              <div className={`text-[11px] mt-0.5 ${textMuted}`}>
                2-Step XCD 2,700 Charter Co-Pays across 15 Mahaut communities
              </div>
            </div>

            <div className={`rounded-xl p-3 border ${isDark ? 'bg-[#1E1E36] border-[#373755]' : 'bg-white border-[#E2E8F0]'}`}>
              <div className={`text-[10px] font-bold uppercase mb-1.5 ${accentCoral}`}>
                Circle 2 • All-Dominica
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <PartnerPill partnerKey="DAIC" height={22} />
              </div>
              <div className="text-xs font-bold">DAIC, GEMS &amp; Credit Unions</div>
              <div className={`text-[11px] mt-0.5 ${textMuted}`}>
                Dominica Chamber, independent SMEs &amp; strict GEMS conflict firewall
              </div>
            </div>

            <div className={`rounded-xl p-3 border ${isDark ? 'bg-[#1E1E36] border-[#10B981]/50' : 'bg-white border-[#10B981]'}`}>
              <div className={`text-[10px] font-bold uppercase mb-1.5 ${accentEmerald}`}>
                Circle 3 • Diaspora (Warm)
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <PartnerPill partnerKey="CCAC" height={22} />
              </div>
              <div className="text-xs font-bold">CCAC, DRA &amp; Force Four</div>
              <div className={`text-[11px] mt-0.5 ${textMuted}`}>
                CCAC ready to engage ~10 associations + DRA (~100) &amp; TalentBank
              </div>
            </div>

            <div className={`rounded-xl p-3 border ${isDark ? 'bg-[#1E1E36] border-[#10B981]/50' : 'bg-white border-[#10B981]'}`}>
              <div className={`text-[10px] font-bold uppercase mb-1.5 ${accentEmerald}`}>
                Circle 4 • Regional (Warm)
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <PartnerPill partnerKey="BCCI" height={20} />
                <PartnerPill partnerKey="FIX27" height={20} />
              </div>
              <div className="text-xs font-bold">BCCI, CDFA, FiX27 &amp; OECS</div>
              <div className={`text-[11px] mt-0.5 ${textMuted}`}>
                BCCI ready to engage + self-funded FiX27 Lounge, BRIDGE &amp; CARDTP
              </div>
            </div>

            <div className={`rounded-xl p-3 border ${isDark ? 'bg-[#1E1E36] border-[#373755]' : 'bg-white border-[#E2E8F0]'}`}>
              <div className={`text-[10px] font-bold uppercase mb-1.5 ${accentIndigo}`}>
                Circle 5 • NA &amp; EU Export
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <PartnerPill partnerKey="DX_ALLIANCE" height={20} />
                <PartnerPill partnerKey="CLOUD_CARIB" height={20} />
              </div>
              <div className="text-xs font-bold">NA/EU Payment-Ops &amp; RegTech</div>
              <div className={`text-[11px] mt-0.5 ${textMuted}`}>
                Nearshore payment ops, EU MiCA CASPs &amp; AI compliance buyers
              </div>
            </div>
          </div>
        </div>

        {/* Circle Filter Pills ('ALL' Active by Default so Nothing Is Hidden) */}
        <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter concentric deal circles">
          <button
            type="button"
            aria-pressed={selectedCircleIdx === 'ALL'}
            onClick={() => setSelectedCircleIdx('ALL')}
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all border ${
              selectedCircleIdx === 'ALL'
                ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                : isDark
                ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1] hover:border-[#8B7FFF]'
                : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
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
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all border ${
                selectedCircleIdx === idx
                  ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                  : isDark
                  ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1] hover:border-[#8B7FFF]'
                  : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
              }`}
            >
              {c.shortTab}
            </button>
          ))}
        </div>

        {/* Visible Deal Circle Cards (All 5 Shown by Default, or Filtered Single Circle) */}
        <div className="space-y-4">
          {(selectedCircleIdx === 'ALL'
            ? DEAL_CIRCLES
            : [DEAL_CIRCLES[selectedCircleIdx]]
          ).map((activeCircle, cIdx) => (
            <div key={cIdx} className={`rounded-2xl p-5 sm:p-6 border ${elevatedSurface}`}>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-4 border-b border-current/10">
                <div>
                  <div className={`text-xs font-bold uppercase ${accentCoral}`}>
                    {activeCircle.ring}
                  </div>
                  <h4 className="ansanm-heading text-lg sm:text-xl font-extrabold mt-0.5">
                    {activeCircle.geography}
                  </h4>
                  <div className={`text-xs mt-1 ${textMuted}`}>
                    <strong>Anchor BSOs &amp; Channels:</strong> {activeCircle.partners}
                  </div>
                  {/* Official Partner Logos + Clean Styled Partner Pills */}
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    {activeCircle.logoKeys?.map((k) => (
                      <PartnerPill key={k} partnerKey={k} height={26} />
                    ))}
                    {activeCircle.includeCdfa && (
                      <div className="inline-flex items-center justify-center px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
                        <CdfaLogo variant="secondary" isDark={false} size={26} />
                      </div>
                    )}
                    {activeCircle.textPartners?.map((tp) => (
                      <span
                        key={tp}
                        className={`text-[11px] font-bold px-3 py-1.5 rounded-xl border ${
                          isDark
                            ? 'bg-[#1E1E36] border-[#373755] text-[#E2E8F0]'
                            : 'bg-white border-[#CBD5E1] text-[#334155]'
                        }`}
                      >
                        {tp}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 text-left md:text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      isDark
                        ? 'bg-[#10B981]/20 text-[#34D399]'
                        : 'bg-[#D1FAE5] text-[#047857]'
                    }`}
                  >
                    {activeCircle.status}
                  </span>
                  <div className="text-xs font-bold mt-1.5">{activeCircle.dealSize}</div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className={`text-xs font-bold uppercase tracking-wider ${accentIndigo}`}>
                  Concrete Deal Packages &amp; Revenue Wedges:
                </div>
                {activeCircle.opportunities.map((opp, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accentEmerald}`} />
                    <span className={textSecondary}>{opp}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Standardized BSO & Diaspora Deal Catalog ("From Barrels to Backlogs") */}
        <div className="mt-6 pt-5 border-t border-current/10">
          <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${accentCoral}`}>
            How CCAC, BCCI, DAIC &amp; CDFA Convert Introductions into Signed Contracts
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STANDARD_DEAL_PACKAGES.map((pkg, idx) => (
              <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
                <span className={`text-[10px] font-bold uppercase ${accentIndigo}`}>
                  {pkg.channels}
                </span>
                <h5 className="ansanm-heading font-extrabold text-sm sm:text-base mt-1">
                  {pkg.tier}
                </h5>
                <div className={`text-xs font-extrabold mt-0.5 ${accentEmerald}`}>
                  {pkg.price}
                </div>
                <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
                  {pkg.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Collapsible 34-Organization Ecosystem Audit Appendix (Closed by Default per Red-Team Review) */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentIndigo}`}>
              Ecosystem Audit Appendix • 100% Non-Duplication Accountability
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              Complete Organization &amp; Partner Coverage Directory ({MASTER_ORG_DIRECTORY.length} Entities)
            </h3>
            <p className={`text-xs mt-1 ${textSecondary}`}>
              Collapsed by default so Phase 1 execution stays front-and-center—expand anytime to
              audit every institutional, BSO, diaspora, local Dominican, and policy partner.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={appendixOpen}
            onClick={() => setAppendixOpen(!appendixOpen)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border shrink-0 self-start md:self-center transition-all ${
              appendixOpen
                ? 'bg-[#5B4BCC] text-white border-[#5B4BCC]'
                : isDark
                ? 'bg-[#1A1A2E] border-[#373755] text-[#E2E8F0] hover:border-[#8B7FFF]'
                : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#0F172A] hover:border-[#5B4BCC]'
            }`}
          >
            <span>
              {appendixOpen
                ? 'Hide 34-Entity Ecosystem Appendix'
                : `View Full ${MASTER_ORG_DIRECTORY.length}-Entity Ecosystem Audit Appendix`}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${appendixOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {appendixOpen && (
          <div className="mt-5 pt-5 border-t border-current/10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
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
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                      orgCategoryFilter === tab.key
                        ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                        : isDark
                        ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1]'
                        : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Quick Search Input */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search className={`w-4 h-4 absolute left-3.5 top-2.5 ${textMuted}`} aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Filter organizations"
                  value={orgSearchQuery}
                  onChange={(e) => setOrgSearchQuery(e.target.value)}
                  placeholder="Filter orgs (e.g., CCAC, DAIC, OECS, GEMS)..."
                  className={`w-full pl-9 pr-3 py-2 rounded-2xl text-xs border ${
                    isDark
                      ? 'bg-[#1A1A2E] border-[#373755] text-white'
                      : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
                  }`}
                />
              </div>
            </div>

            {/* Directory Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredOrgs.map((org: any, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl p-4 border flex flex-col justify-between ${elevatedSurface}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#5B4BCC]/15 ${accentIndigo}`}>
                        {org.categoryLabel}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          isDark
                            ? 'bg-[#10B981]/15 text-[#34D399]'
                            : 'bg-[#D1FAE5] text-[#047857]'
                        }`}
                      >
                        {org.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div>
                        <h4 className="ansanm-heading font-extrabold text-sm sm:text-base">
                          {org.name}
                        </h4>
                        <div className={`text-[11px] font-bold ${accentCoral}`}>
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

                    <p className={`text-xs leading-relaxed ${textSecondary}`}>{org.summary}</p>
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
