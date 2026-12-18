import { CheckCircle2 } from 'lucide-react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { PartnerPill } from '../components/logos/PartnerMarks';
import {
  DAY_120_GATE_KPIS,
  FOUR_PHASE_ROADMAP,
  PARALLEL_COMMS_CADENCE,
} from '../data/phasesAndTax';
import { formatMoney } from '../utils/currency';

export function Chapter04PhasesDatesBudget({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  currencyMode,
  phase1Budget,
  includeIdealModule,
  setIncludeIdealModule,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';

  return withGlossaryTerms(
    <div className="space-y-7">
      {/* Interactive Optional +USD 25,000 Ideal Turnkey Module Card */}
      <div
        className={`rounded-3xl border p-6 sm:p-9 transition-all ${
          includeIdealModule
            ? isDark
              ? 'bg-[#171A33] border-[#8B7FFF]'
              : 'bg-[#F6F5FF] border-[#5B4BCC]'
            : cardSurface
        }`}
      >
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-6">
          <div className="space-y-3.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <PartnerPill partnerKey="SLICING_PIE" height={24} />
              <span
                className={`text-[11px] font-extrabold uppercase tracking-[0.07em] px-3 py-1 rounded-full ${
                  includeIdealModule
                    ? 'bg-[#5B4BCC] text-white'
                    : isDark
                    ? 'bg-[#5B4BCC]/20 text-[#C4B5FD]'
                    : 'bg-[#EEF2FF] text-[#4338CA]'
                }`}
              >
                Optional Turnkey Resilience Module • +{formatMoney(25000, currencyMode)}
              </span>
            </div>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold">
              Ring-Fenced Phase 1 Hub Budget (Days 16–120 • Kept 100% Separate From Phase 0)
            </h3>
            <p className={`text-sm sm:text-[0.965rem] leading-[1.76] ${textSecondary}`}>
              Partners can underwrite the <strong>Lean Core Hub Pilot</strong> at{' '}
              <strong>{formatMoney(phase1Budget.leanNet, currencyMode)} net</strong> (where Founder
              Dennis Augustine draws <strong>USD 0</strong>), or co-fund the{' '}
              <strong>+{formatMoney(25000, currencyMode)} Ideal Turnkey Module</strong> for{' '}
              <strong>{formatMoney(phase1Budget.idealNet, currencyMode)} net</strong>:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
              <div className="dossier-subcard">
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentCoral}`}>
                  Up to {formatMoney(phase1Budget.founderSupportCap, currencyMode, true)}
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed mt-1">
                  Partial founder support at strict{' '}
                  <strong>USD {phase1Budget.notionalHourlyRateUsd}/hr</strong> FMV parity with Jovan
                  Alleyne (reducing 2× Slicing Pie slices 1:1).
                </div>
              </div>
              <div className="dossier-subcard">
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentIndigo}`}>
                  {formatMoney(phase1Budget.curriculumDevBudget, currencyMode, true)}
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed mt-1">
                  Bilingual (English/Kwéyòl) curriculum, automated sandboxes &amp; Concierge SOPs.
                </div>
              </div>
              <div className="dossier-subcard">
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentEmerald}`}>
                  {formatMoney(phase1Budget.extraContingencyBudget, currencyMode, true)}
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed mt-1">
                  Extra operational &amp; hardware contingency (expanding Community Loaner Laptops to
                  6).
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-start xl:items-end gap-2.5">
            <button
              type="button"
              aria-pressed={includeIdealModule}
              onClick={() => setIncludeIdealModule(!includeIdealModule)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition-all border ${
                includeIdealModule
                  ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-md'
                  : isDark
                  ? 'bg-[#101324] text-[#E2E8F0] border-[#2A2E4D] hover:border-[#8B7FFF]'
                  : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#5B4BCC]'
              }`}
            >
              {includeIdealModule
                ? `Turnkey Included (+${formatMoney(25000, currencyMode, true)})`
                : `Add Turnkey Module (+${formatMoney(25000, currencyMode, true)})`}
            </button>
            <span className={`text-xs ${textMuted}`}>
              Lean Core ({formatMoney(phase1Budget.leanNet, currencyMode, true)}) vs. Ideal Turnkey (
              {formatMoney(phase1Budget.idealNet, currencyMode, true)})
            </span>
          </div>
        </div>
      </div>

      {/* Reconciled Phase 1 Hub Budget Table (Matching Section 5.3) */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-5 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
              90-Day Live Sprint Inside 120-Day Window • USD 0 Off-Island Hotel Grant Cost
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Phase 1 Hub + Concierge MVP + DXP v1 —{' '}
              {includeIdealModule ? 'Ideal Turnkey' : 'Lean Core Ceiling'}
            </h3>
          </div>
          <div className="sm:text-right">
            <div className={`text-xs font-semibold ${textMuted}`}>
              Net External Catalytic Funding Ask
            </div>
            <div className={`ansanm-heading text-2xl sm:text-3xl font-extrabold mt-0.5 ${accentEmerald}`}>
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
          </div>
        </div>

        <div className="dossier-table dossier-table--budget">
          <table>
            <thead>
              <tr>
                <th>Phase 1 Hub Budget Category</th>
                <th>Allocation &amp; Financial Safeguards</th>
                <th>Active Ceiling</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">
                  1. Resident Floor Lead, DXP Architecture, Studio Ops &amp; Warranty
                </td>
                <td>
                  <strong>USD 5,000</strong> On-Island Resident Floor Lead (&ge;20–25 hrs/wk) •{' '}
                  <strong>USD 4,000</strong> Jovan Alleyne Architecture &amp; First-Iteration DXP
                  Milestone Gates (<strong>USD {phase1Budget.notionalHourlyRateUsd}/hr</strong> FMV +
                  Dynamic Equity) • <strong>USD 3,500</strong> Mahaut Studio Fiber/Power/Clinic Ops •{' '}
                  <strong>USD 1,500</strong> ring-fenced <strong>60-Day SME Warranty</strong>
                </td>
                <td className="font-semibold">{formatMoney(14000, currencyMode)}</td>
              </tr>
              <tr>
                <td className="font-bold">
                  2. Upland Commute/Meal Buffer, Stipends &amp; Loaner Laptops
                </td>
                <td>
                  Daily bus/lunch buffer for upland commuters (Campbell, Warner, Jimmit, Tarreau,
                  Springfield) + stipends for 8–10 youth (Concierge eyes/ears, story gatherers &amp;
                  MSME builders) + <strong>4 Community Loaner Laptops</strong> (expandable to 6)
                </td>
                <td className="font-semibold">{formatMoney(7000, currencyMode)}</td>
              </tr>
              <tr>
                <td className="font-bold">
                  3. First-Iteration DXP / Concierge Tooling &amp; Independent Audit
                </td>
                <td>
                  Staging, WhatsApp Business API, lightweight discovery/intake hosting &amp;
                  test-content tools (<strong>USD 2,200</strong>) + ring-fenced{' '}
                  <strong>Independent Day-120 Audit (USD 1,800)</strong>
                </td>
                <td className="font-semibold">{formatMoney(4000, currencyMode)}</td>
              </tr>
              <tr>
                <td className="font-bold">4. Ring-Fenced Core Contingency</td>
                <td>
                  10.7% operational buffer (<strong>USD 0</strong> founder draw in Lean Core;{' '}
                  <strong>USD 0</strong> off-island conference hotels)
                </td>
                <td className="font-semibold">{formatMoney(3000, currencyMode)}</td>
              </tr>
              <tr>
                <td className="font-bold">
                  5. Optional Ideal Founder, Bilingual Curriculum &amp; Resilience Module
                </td>
                <td>
                  <strong>Up to USD 10,000</strong> Partial Founder Support (Dennis Augustine @
                  strict <strong>USD {phase1Budget.notionalHourlyRateUsd}/hr</strong> FMV parity,
                  reducing 2× Slicing Pie slices 1:1) • <strong>USD 9,000</strong> Bilingual
                  Curriculum/Sandboxes • <strong>USD 6,000</strong> Extra Contingency (6 laptops)
                </td>
                <td className="font-bold">
                  {includeIdealModule ? formatMoney(25000, currencyMode) : 'Excluded (USD 0)'}
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  Gross Pilot Cap / Less 5 Pre-Signed Clients (–USD 8,000)
                </td>
                <td>
                  3 Independent Local SMEs (2-Step XCD 2,700 Charter Co-Pay) + 2 Export Proof Sprints
                  (USD 2,500 each) locked before Day 31 kickoff
                </td>
                <td className="font-bold">
                  {formatMoney(phase1Budget.totalGross, currencyMode, true)} –{' '}
                  {formatMoney(phase1Budget.clientOffset, currencyMode, true)}
                </td>
              </tr>
              <tr>
                <td className="font-extrabold">
                  NET EXTERNAL CATALYTIC FUNDING ASK (HUB + CONCIERGE + DXP v1)
                </td>
                <td className="font-semibold">
                  Single-Sponsor, NGO/Dev-Bank Match, or Syndicated Co-Fund (Orbtronics ESO &amp;
                  self-funded CDFA FiX27 Barbados Lounge = USD 0 pilot cost)
                </td>
                <td className="font-extrabold">
                  {formatMoney(phase1Budget.totalNet, currencyMode)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Parallel 120-Day Communications Cadence (Immedia PR + Ayo Andrew) */}
        <div className="mt-7 pt-6 border-t border-slate-200/80 dark:border-[#2A2E4D]">
          <div className={`text-xs font-extrabold uppercase tracking-[0.08em] mb-3.5 ${accentMagenta}`}>
            Parallel 120-Day Communications Cadence (Immedia PR + Ayo Andrew • Strictly Non-Partisan)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5 mb-5">
            {PARALLEL_COMMS_CADENCE.map((stage) => (
              <div key={stage.window} className="dossier-subcard">
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentCoral}`}>
                  {stage.window}
                </div>
                <div className="ansanm-heading font-extrabold text-sm mt-1">{stage.title}</div>
                <p className={`text-xs leading-relaxed mt-1.5 ${textSecondary}`}>{stage.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="dossier-item-card dossier-item-card--emerald">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentEmerald}`}>
                Column A • Stewardship, NGOs, Dev Banks &amp; Optional NEP
              </div>
              <h4 className="ansanm-heading font-extrabold text-base mt-1">
                Local Hub, Concierge &amp; MSME Support
              </h4>
              <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
                Sustained by 2-Step Charter Co-Pays, XCD 500–1,350/mo retainers, DDA co-marketing,
                CEDA EUR 50,000 BRIDGE grants, NGOs, national/regional dev banks (CDB), and optional
                NEP productive-sector apprenticeships + 2026–2028 Employment Tax Rebate.
              </p>
            </div>

            <div className="dossier-item-card dossier-item-card--indigo">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentIndigo}`}>
                Column B • Private &amp; Commercial Capital Only
              </div>
              <h4 className="ansanm-heading font-extrabold text-base mt-1">
                Ansanm DXM Commercial R&amp;D
              </h4>
              <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
                Phase 2 full DXP automation and PayFac enablement funded strictly by USD 75/hr Export
                Squads (53.3% baseline margin), commercial destination clients, and private
                equity—never civic, NGO, NEP, or youth grants.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Phase Roadmap & 3 Audited Day-120 Gate KPIs */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
            Anchored by an Immediate 120-Day Delivery Window
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            Four-Phase Execution Roadmap &amp; Audited Day-120 Unlock Gates
          </h3>
        </div>

        <div className="space-y-4 mb-7">
          {FOUR_PHASE_ROADMAP.map((p, idx) => (
            <div
              key={p.phase}
              className={`rounded-2xl p-5 sm:p-6 border border-l-4 border-l-[#5B4BCC] ${elevatedSurface}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-[#2A2E4D]">
                <div>
                  <div className={`text-xs font-extrabold uppercase tracking-wider ${accentCoral}`}>
                    0{idx + 1} • {p.window}
                  </div>
                  <h4 className="ansanm-heading text-base sm:text-lg font-extrabold mt-0.5">
                    {p.phase}
                  </h4>
                </div>
                <span className={`text-xs font-bold ${accentIndigo}`}>{p.funding}</span>
              </div>
              <div className="mt-3.5 space-y-2.5">
                {p.deliverables.map((d, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2.5 text-sm leading-[1.7]">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${accentEmerald}`} />
                    <span className={textSecondary}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DAY_120_GATE_KPIS.map((kpi, idx) => {
            const tones = ['coral', 'emerald', 'indigo'] as const;
            return (
              <div
                key={kpi.title}
                className={`dossier-kpi-card dossier-kpi-card--${tones[idx % tones.length]}`}
              >
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${textMuted}`}>
                  Day-120 Gate KPI 0{idx + 1}
                </div>
                <div className="ansanm-heading text-2xl font-extrabold mt-1">{kpi.metric}</div>
                <div className="ansanm-heading text-sm font-extrabold mt-1">{kpi.title}</div>
                <p className={`text-xs sm:text-sm mt-2 leading-[1.68] ${textSecondary}`}>
                  {kpi.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
