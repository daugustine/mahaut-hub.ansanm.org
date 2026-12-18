import { useState } from 'react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { CheckCircle2, ChevronDown, Lock, Search, Sparkles } from 'lucide-react';
import { AnsanmLogo } from '../components/logos/AnsanmLogo';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerPill } from '../components/logos/PartnerMarks';
import {
  DEAL_CIRCLES,
  DXM_READINESS_TIERS,
  STANDARD_DEAL_PACKAGES,
  MASTER_ORG_DIRECTORY,
} from '../data/coalitionAndDeals';

export function Chapter02DxmExplorer({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
}) {
  const [selectedTier, setSelectedTier] = useState<string | number>('ALL');
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';

  const visibleTiers =
    selectedTier === 'ALL' ? DXM_READINESS_TIERS : [DXM_READINESS_TIERS[Number(selectedTier)]];

  return withGlossaryTerms(
    <div className="space-y-7">
      {/* Sovereign Stack & Progressive DXP Evolution */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
            Not Starting From Zero • Sovereign Caribbean Cloud Foundation
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            How Progressive DXP Software Extends Live Sovereign Ansanm COS
          </h3>
          <p className={`text-sm sm:text-[0.95rem] leading-[1.72] mt-2 max-w-3xl ${textSecondary}`}>
            While the <strong>DXP</strong> layer itself is architected pragmatically as we go
            (informed by our team’s work with <strong>Tourism Sun Peaks</strong>), it sits directly
            atop the already-built <strong>Ansanm Community Operating System (COS)</strong>—preparing
            for its <strong>CEDA / IDB-funded CDTI</strong> launch by the{' '}
            <strong>end of Q1 2027</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="dossier-kpi-card dossier-kpi-card--emerald p-5">
            <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentEmerald}`}>
              Already Live Today • Base Layer
            </div>
            <h4 className="ansanm-heading font-extrabold text-base sm:text-lg mt-1">
              Sovereign Ansanm COS
            </h4>
            <p className={`text-sm mt-2 leading-[1.7] ${textSecondary}`}>
              Authentication, identity, community management, and Matrix-powered{' '}
              <strong>Ansanm Chat</strong> hosted on sovereign Caribbean infrastructure (shielded
              from foreign cloud provider lock-in).
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--coral p-5">
            <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentCoral}`}>
              Days 31–120 • Phase 1 Shipped
            </div>
            <h4 className="ansanm-heading font-extrabold text-base sm:text-lg mt-1">
              Concierge MVP + First Live DXP v1
            </h4>
            <p className={`text-sm mt-2 leading-[1.7] ${textSecondary}`}>
              Searchable web/WhatsApp directory (≥ 50 verified Mahaut operators), 10-second WhatsApp
              voice/photo supplier intake hooks, structured demand logging &amp; direct P2P/B2C
              payments (zero pooled escrow).
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--indigo p-5">
            <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentIndigo}`}>
              Months 5–10 &amp; Year 2+ • Scale
            </div>
            <h4 className="ansanm-heading font-extrabold text-base sm:text-lg mt-1">
              Full DXP + Modification Engine &amp; Replication
            </h4>
            <p className={`text-sm mt-2 leading-[1.7] ${textSecondary}`}>
              AI itinerary &amp; weekend-discovery builder, rules-based modification/cancellation/refund
              engine, PMS/ticketing connectors (Showpass, AdmitONE, Eventbrite, Ticketmaster),
              PayFac settlement, and replication across Barbados, St. Lucia, Sun Peaks &amp;
              boutique NA/EU destinations.
            </p>
          </div>
        </div>
      </div>

      {/* Why Generic AI Chatbots Cannot Replace Ansanm DXM */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentMagenta}`}>
            Competitive Moat • &ldquo;Why Not Just Use ChatGPT?&rdquo;
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            Four Things Ansanm DXM Delivers That Static AI Chatbots Never Can
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="dossier-item-card dossier-item-card--emerald">
            <h4 className="ansanm-heading font-extrabold text-base">
              1. Live 365-Day Locally Verified Ground Truth
            </h4>
            <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
              Kept fresh year-round through continuous local resident usage, Concierge field walks,
              and 10-second WhatsApp operator updates—never outdated scraped blogs.
            </p>
          </div>
          <div className="dossier-item-card dossier-item-card--coral">
            <h4 className="ansanm-heading font-extrabold text-base">
              2. Curated Experiences Packaged for the Travel Trade
            </h4>
            <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
              Shaped on the ground by Force Four Management and taken directly into tour operators,
              travel advisors, airlines, cruise lines, and hotel groups by Immedia PR.
            </p>
          </div>
          <div className="dossier-item-card dossier-item-card--indigo">
            <h4 className="ansanm-heading font-extrabold text-base">
              3. Human Accountability on Real-World Trip Changes
            </h4>
            <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
              Phase 1 direct P2P/B2C settlement eliminates pooled refund liability while observing
              real schedule changes—informing Phase 2’s rules-based modification &amp; refund engine.
            </p>
          </div>
          <div className="dossier-item-card dossier-item-card--magenta">
            <h4 className="ansanm-heading font-extrabold text-base">
              4. Non-Extractive Local Economic Circulation
            </h4>
            <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
              Replaces 15.5%–30% foreign OTA commissions with a fair revenue mix: transparent
              consumer concierge value fees, DMO/event retainers, MSME retainers &amp; blended
              NGO/dev-bank co-funding.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive 3-Tier Level-Playing-Field Readiness Explorer */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Grassroots First • Equal Footing Across Every Readiness Level
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Three-Tier Coordinated Participation Model
            </h3>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter participation readiness tiers">
            <button
              type="button"
              aria-pressed={selectedTier === 'ALL'}
              onClick={() => setSelectedTier('ALL')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                selectedTier === 'ALL'
                  ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                  : isDark
                  ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1]'
                  : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155]'
              }`}
            >
              All 3 Tiers
            </button>
            {DXM_READINESS_TIERS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-pressed={selectedTier === idx}
                onClick={() => setSelectedTier(idx)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selectedTier === idx
                    ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                    : isDark
                    ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1]'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155]'
                }`}
              >
                Tier {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {visibleTiers.map((t, idx) => {
            const tones = ['coral', 'emerald', 'indigo'] as const;
            return (
              <div
                key={t.tier}
                className={`dossier-item-card dossier-item-card--${tones[idx % tones.length]}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="ansanm-heading font-extrabold text-base sm:text-lg">{t.tier}</h4>
                  <span className={`text-xs font-bold ${accentMagenta}`}>{t.who}</span>
                </div>
                <p className={`text-sm mt-2 leading-[1.72] ${textSecondary}`}>
                  <strong>How Participation Works:</strong> {t.how}
                </p>
                <p className={`text-xs sm:text-sm mt-1.5 leading-[1.68] ${textMuted}`}>
                  <strong>Settlement Rail:</strong> {t.payments}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean IP & Ownership Firewall */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
            Clean IP &amp; Fiduciary Separation
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            MSME Royalty-Free Sovereignty vs. Ansanm DXM Commercial Equity IP
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className={`rounded-2xl p-6 border ${elevatedSurface}`}>
            <div className="flex items-center gap-2.5 mb-2.5">
              <Sparkles className={`w-4 h-4 ${accentEmerald}`} />
              <span className={`text-xs font-extrabold uppercase tracking-wider ${accentEmerald}`}>
                100% Owned by Local MSMEs (Royalty-Free)
              </span>
            </div>
            <p className={`text-sm leading-[1.74] ${textSecondary}`}>
              Every <strong>Shop DM Pay</strong> integration, Wave/Odoo inventory or bookkeeping
              workflow, direct-booking page, and staff SOP built for an individual business through
              their co-investment belongs <strong>100% outright to that business owner,
              royalty-free</strong>—delivering lasting value whether or not they participate in
              Ansanm DXM.
            </p>
          </div>

          <div className={`rounded-2xl p-6 border ${elevatedSurface}`}>
            <div className="flex items-center gap-2.5 mb-2.5">
              <Lock className={`w-4 h-4 ${accentIndigo}`} />
              <span className={`text-xs font-extrabold uppercase tracking-wider ${accentIndigo}`}>
                Proprietary Commercial IP Inside Standalone Ansanm
              </span>
            </div>
            <p className={`text-sm leading-[1.74] ${textSecondary}`}>
              Consulting frameworks, experience orchestration workflows, and the progressive{' '}
              <strong>DXP</strong> product built atop <strong>Ansanm COS</strong> build durable
              proprietary IP inside <strong>Ansanm</strong> on transparent{' '}
              <strong>Dynamic Equity (Slicing Pie)</strong> + a <strong>12%–15% Youth Builder
              ownership pool</strong>—with an airtight firewall ensuring zero civic/NGO/dev-bank
              youth grants ever subsidize private commercial R&amp;D.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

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
              Appendix B • Inside-Out Demand Pipeline &amp; Institutional Backing
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Five Concentric Circles (Mahaut &rarr; DAIC &rarr; CCAC &rarr; Barbados BTMI/St. Lucia &rarr; Sun Peaks &amp; NA/EU)
            </h3>
            <p className={`text-sm sm:text-[0.95rem] leading-[1.72] mt-2 max-w-3xl ${textSecondary}`}>
              Initial conversations are <strong>already complete with CCAC
              (<code>caribbeancouncilcanada.org</code>) and BCCI (Barbados Chamber)</strong>,
              paired with Force Four’s newly appointed <strong>BTMI</strong> Barbados consortium
              mandate, <strong>Immedia PR’s</strong> global travel-trade network,{' '}
              <strong>CDFA / FiX27</strong>, <strong>DRA</strong>, <strong>DAIC</strong>, and
              foundational <strong>CEDA, IDB, UWI &amp; CTU</strong> champions.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold shrink-0 self-start ${
              isDark ? 'bg-[#10B981]/20 text-[#34D399]' : 'bg-[#D1FAE5] text-[#047857]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />5 Pre-Signed Clients Locked Before Day 31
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
                <PartnerPill partnerKey="ORBTRONICS" height={20} />
              </div>
              <div className="ansanm-heading text-sm font-extrabold">Barbados, St. Lucia &amp; Dev Banks</div>
              <div className={`text-xs leading-relaxed mt-1 ${textMuted}`}>
                BCCI &amp; BTMI tourism work, Orbtronics, CEDA BRIDGE, CDB &amp; self-funded FiX27
              </div>
            </div>

            <div className="dossier-item-card dossier-item-card--indigo md:col-span-2 xl:col-span-2">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 ${accentIndigo}`}>
                Circle 5 • NA/EU Squads, Sun Peaks &amp; Boutique Destinations
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <PartnerPill partnerKey="DX_ALLIANCE" height={22} />
                <PartnerPill partnerKey="CLOUD_CARIB" height={22} />
              </div>
              <div className="ansanm-heading text-sm font-extrabold">
                Zero-EOR Fintech Squads + Sun Peaks &amp; Boutique NA/EU Destinations
              </div>
              <div className={`text-xs leading-relaxed mt-1 ${textMuted}`}>
                USD 75/hr Payment-Ops &amp; RegTech Squads + Ansanm DXM replication amplified by Immedia PR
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
