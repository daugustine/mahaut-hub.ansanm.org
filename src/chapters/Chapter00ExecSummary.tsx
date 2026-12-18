import { ArrowRight } from 'lucide-react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { AnsanmLogo } from '../components/logos/AnsanmLogo';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerPill } from '../components/logos/PartnerMarks';
import { formatMoney } from '../utils/currency';

const DXM_FOUR_PILLARS = [
  {
    step: '01 • Strategy & Capacity (Force Four)',
    title: 'Destination Strategy & Commercial Programming',
    detail:
      'Greg Albrecht (Force Four Management) aligns government, DDA, hotels, and communities; tests market readiness; shapes bookable experiences; and builds lasting local destination capacity.',
    tone: 'coral',
  },
  {
    step: '02 • Three-Audience Comms (Immedia PR + Ayo)',
    title: 'Travel-Trade, Industry & 365-Day Local Storytelling',
    detail:
      'Heather Kirk (Immedia PR) reaches global tour operators, travel advisors, airlines, cruise lines & media while Ayodele "Ayo" Andrew inspires Dominicans to explore year-round—strictly separate from political streams.',
    tone: 'magenta',
  },
  {
    step: '03 • Human Facilitation (Mahaut Hub)',
    title: 'Lean Concierge Operations ("Eyes & Ears")',
    detail:
      '8–10 vetted Mahaut young adults verify ≥ 50 local hosts, farmers, fishers, cooks, and guides across 15 communities—fulfilling inquiries on direct P2P/B2C settlement with zero refund liability drag.',
    tone: 'emerald',
  },
  {
    step: '04 • Sovereign Tech Enabler',
    title: 'Progressive Proprietary DXP (Atop Ansanm COS)',
    detail:
      'Built pragmatically atop live sovereign Ansanm COS (auth, identity, community & Matrix Ansanm Chat; end-of-Q1-2027 CDTI launch)—shipping v1 by Day 120 and rules-based modification/PayFac flows in Phase 2.',
    tone: 'indigo',
  },
] as const;

export function Chapter00ExecSummary({
  isDark,
  elevatedSurface,
  textSecondary,
  textMuted,
  currencyMode,
  phase0Model,
  phase1Budget,
  includeIdealModule,
  setIncludeIdealModule,
  goToChapter,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';

  return withGlossaryTerms(
    <div className="space-y-7">
      <div
        className={`rounded-3xl border p-6 sm:p-9 relative overflow-hidden ${
          isDark
            ? 'bg-[#15182C]/92 border-[#2A2E4D] shadow-lg'
            : 'bg-white border-[#E2E8F0] shadow-[0_2px_14px_rgba(15,23,42,0.04)]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.09em] ${accentIndigo}`}>
              Executive Snapshot • 120-Day Launch Window &amp; Blended Capital Stack
            </div>
            <h2 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Ansanm DXM &amp; The Mahaut Experience at a Glance
            </h2>
          </div>
          <button
            type="button"
            aria-pressed={includeIdealModule}
            onClick={() => setIncludeIdealModule(!includeIdealModule)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
              includeIdealModule
                ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                : isDark
                ? 'bg-[#101324] text-[#CBD5E1] border-[#2A2E4D] hover:border-[#8B7FFF]'
                : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:border-[#5B4BCC]'
            }`}
          >
            {includeIdealModule
              ? 'Phase 1 Turnkey (+USD 25k): ON'
              : 'Phase 1 Turnkey (+USD 25k): OFF'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="dossier-kpi-card dossier-kpi-card--coral p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
                Days 1–15 • Phase 0 Discovery Ceiling
              </div>
              <button
                type="button"
                onClick={() => goToChapter('phase-0-discovery')}
                className={`text-xs font-bold hover:underline inline-flex items-center gap-1 ${accentCoral}`}
              >
                Model Fee <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              {formatMoney(phase0Model.totalCashOutlayUsd, currencyMode)}
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              {formatMoney(12000, currencyMode, true)} fixed consulting fee (Greg Albrecht + Dennis
              Augustine) + up to {formatMoney(4500, currencyMode, true)} capped receipted expenses •
              Private/commercial wall &amp; No-Obligation Go/Pivot/Stop Gate.
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--emerald p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
                Days 16–120 • {includeIdealModule ? 'Phase 1 Turnkey Hub Ask' : 'Phase 1 Lean Core Hub Ask'}
              </div>
              <button
                type="button"
                onClick={() => goToChapter('phases-budget-roadmap')}
                className={`text-xs font-bold hover:underline inline-flex items-center gap-1 ${accentEmerald}`}
              >
                See Budget <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              {formatMoney(phase1Budget.totalGross, currencyMode, true)} gross ceiling minus{' '}
              {formatMoney(phase1Budget.clientOffset, currencyMode, true)} pre-signed clients • Ships
              Concierge MVP (≥ 50 operators), 3–5 MSME upgrades, 2 export sprints &amp; live DXP v1
              (+ modular Comms Pool).
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--magenta p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentMagenta}`}>
              Two Reinforcing Demand Engines (365 Days/Yr)
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              Visitors + Local Residents
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              Serves incoming stay-over visitors &amp; diaspora (~98.7k–112.2k arrivals; USD 107M
              receipts) AND Dominicans discovering their own parish and island all year long.
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--indigo p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
              Clean Ownership, NEP Upside &amp; Export Cross-Subsidy
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              53.3%–62.5% Margin • 3 Gates
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              100% royalty-free MSME ownership; Dynamic Equity (12%–15% youth pool); optional NEP
              productive-sector co-funding lowers Phase 2 break-even utilization from 68% to ~56%.
            </p>
          </div>
        </div>

        {/* Four Integrated Pillars of Ansanm DXM */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-[#2A2E4D]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className={`text-xs font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              One Integrated Organization &amp; Product-and-Service Offering (Ansanm DXM)
            </span>
            <button
              type="button"
              onClick={() => goToChapter('ansanm-dxm-architecture')}
              className={`text-sm font-bold hover:underline inline-flex items-center gap-1.5 ${accentIndigo}`}
            >
              Explore DXM &amp; DXP Architecture <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DXM_FOUR_PILLARS.map((p) => (
              <div key={p.step} className={`dossier-item-card dossier-item-card--${p.tone}`}>
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${textMuted}`}>
                  {p.step}
                </div>
                <h3 className="ansanm-heading text-base sm:text-[1.05rem] font-extrabold mt-1">
                  {p.title}
                </h3>
                <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>{p.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Two-Layer Alliance & Institutional Backbone */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-[#2A2E4D] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs font-extrabold uppercase tracking-[0.08em] ${textMuted}`}>
              Standalone Ansanm Entity • Institutional Continuity &amp; Strategic Alliance
            </span>
            <button
              type="button"
              onClick={() => goToChapter('strategic-alliance')}
              className={`text-sm font-bold hover:underline inline-flex items-center gap-1.5 ${accentCoral}`}
            >
              Meet the Full Alliance <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <div className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${accentIndigo}`}>
              Layer 1 • Four-Pillar Consortium, CDFA Rails &amp; Foundational Institutions
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-white dark:bg-[#181C2A] border border-[#E2E8F0] dark:border-[#373755] shadow-xs">
                <AnsanmLogo isDark={isDark} size={24} />
              </div>
              <span className="text-xs font-extrabold px-3.5 py-2 rounded-xl bg-[#5B4BCC]/12 text-[#4338CA] dark:text-[#C4B5FD] border border-[#5B4BCC]/30">
                Force Four Management
              </span>
              <span className="text-xs font-extrabold px-3.5 py-2 rounded-xl bg-[#C955A5]/12 text-[#9D174D] dark:text-[#F5D0FE] border border-[#C955A5]/30">
                Immedia PR
              </span>
              <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
                <CdfaLogo variant="secondary" isDark={false} size={24} />
              </div>
              <PartnerPill partnerKey="CEDA" height={26} />
              <PartnerPill partnerKey="IDB" height={26} />
              <PartnerPill partnerKey="CTU" height={26} />
              <PartnerPill partnerKey="UWI" height={26} />
              <PartnerPill partnerKey="CLOUD_CARIB" height={26} />
              <PartnerPill partnerKey="ORBTRONICS" height={24} />
            </div>
          </div>

          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <div className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${accentEmerald}`}>
              Layer 2 • Inside-Out Chambers, Graduate Talent, Regional Mobility &amp; Dynamic Equity
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <PartnerPill partnerKey="DSC" height={26} />
              <PartnerPill partnerKey="DAIC" height={26} />
              <PartnerPill partnerKey="BCCI" height={26} />
              <PartnerPill partnerKey="CCAC" height={26} />
              <PartnerPill partnerKey="CARICOM" height={26} />
              <PartnerPill partnerKey="OECS" height={24} />
              <PartnerPill partnerKey="SLICING_PIE" height={24} />
              <PartnerPill partnerKey="MATRIX" height={22} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
