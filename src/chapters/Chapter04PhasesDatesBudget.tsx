import { withGlossaryTerms } from '../components/GlossaryText';
import { PartnerPill } from '../components/logos/PartnerMarks';
import { formatMoney } from '../utils/currency';

export function Chapter04PhasesDatesBudget({
  isDark,
  cardSurface,
  textSecondary,
  textMuted,
  currencyMode,
  phase1Budget,
  includeIdealModule,
  setIncludeIdealModule,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';

  return withGlossaryTerms(
    <div className="space-y-7">
      {/* Interactive Optional +USD 25,000 Ideal Founder, Curriculum & Contingency Module Card */}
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
                Optional Capacity Module • +{formatMoney(25000, currencyMode)}
              </span>
            </div>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold">
              Optional Founder Sustainability, Bilingual Curriculum &amp; Contingency Module
            </h3>
            <p className={`text-sm sm:text-[0.965rem] leading-[1.76] ${textSecondary}`}>
              A single partner can launch the <strong>Lean Core Pilot</strong> at{' '}
              <strong>{formatMoney(phase1Budget.leanNet, currencyMode)} net</strong> (where
              Founder Dennis Augustine draws <strong>USD 0</strong>). Optionally—via one lead
              backer or a two-partner syndicate—adding{' '}
              <strong>{formatMoney(25000, currencyMode)}</strong> unlocks three dedicated capacity
              accelerators:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
              <div className="dossier-subcard">
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentCoral}`}>
                  Up to {formatMoney(phase1Budget.founderSupportCap, currencyMode, true)}
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed mt-1">
                  Partial founder support at <strong>USD {phase1Budget.notionalHourlyRateUsd}/hr</strong>{' '}
                  notional parity with Jovan Alleyne (retaining Slicing Pie Dynamic Equity on unpaid hours).
                </div>
              </div>
              <div className="dossier-subcard">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA] dark:text-[#A59BFF]">
                  {formatMoney(phase1Budget.curriculumDevBudget, currencyMode, true)}
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed mt-1">
                  Pre-Day-1 bilingual (English/Kwéyòl) curriculum, automated lab sandboxes &amp; SOP playbooks.
                </div>
              </div>
              <div className="dossier-subcard">
                <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentEmerald}`}>
                  {formatMoney(phase1Budget.extraContingencyBudget, currencyMode, true)}
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed mt-1">
                  Expanded operational &amp; loaner-laptop contingency (expanding the pool from 4 to 6 laptops).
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
                ? `Included in Budget (+${formatMoney(25000, currencyMode, true)})`
                : `Add Ideal Module (+${formatMoney(25000, currencyMode, true)})`}
            </button>
            <span className={`text-xs ${textMuted}`}>
              Compare Lean Core ({formatMoney(phase1Budget.leanNet, currencyMode, true)}) vs. Ideal Full ({formatMoney(phase1Budget.idealNet, currencyMode, true)})
            </span>
          </div>
        </div>
      </div>

      {/* Reconciled Two-Tier On-Island Phase 1 Budget Table */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-5 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
              100% Productive Delivery &amp; IP • USD 0 Off-Island Conference Hotel Grant Cost
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Phase 1 Mahaut Pilot Budget — {includeIdealModule ? 'Ideal Full Package' : 'Lean Core Ceiling'} (March 15 – June 15, 2027)
            </h3>
          </div>
          <div className="sm:text-right">
            <div className={`text-xs font-semibold ${textMuted}`}>
              Active Net External Catalytic Capital Ask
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
                <th>Budget Line Item</th>
                <th>Itemized Sub-Allocation &amp; Governance Guardrail</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">
                  1. Resident Technical Floor Lead, Architecture, Hub Ops &amp; Warranty
                </td>
                <td>
                  <strong>USD 5,000</strong> On-Island Resident Senior Technical Floor Lead (90 days,
                  &ge;20–25 hrs/wk in Mahaut) • <strong>USD 4,000</strong> Remote Chief Architect
                  Milestone Gates (Jovan Alleyne @ <strong>USD {phase1Budget.notionalHourlyRateUsd}/hr</strong> notional FMV + Dynamic Equity) • <strong>USD 3,500</strong>{' '}
                  Mahaut Studio Fiber/Backup Power/Clinic Ops &amp; Local Coordination •{' '}
                  <strong>USD 1,500</strong> ring-fenced <strong>60-Day Post-Launch SME Warranty Reserve</strong>
                </td>
                <td className="font-semibold">
                  {formatMoney(14000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  2. Upland Youth Commute/Meal Buffer, Stipends &amp; Loaner Laptops
                </td>
                <td>
                  Need-based daily minibus &amp; midday meal buffer protecting upland commuters
                  (Campbell, Warner, Jimmit, Tarreau) + milestone completion stipends for 8–10
                  Mahaut youth + <strong>4-laptop Community Loaner Pool</strong> alongside BYOD
                  (expandable to 6 laptops under optional module)
                </td>
                <td className="font-semibold">
                  {formatMoney(7000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  3. Cloud/AI Tooling &amp; Independent Day-90 Audit
                </td>
                <td>
                  Staging infra &amp; AI builder licenses (USD 2,200) + ring-fenced{' '}
                  <strong>Independent Day-90 Financial &amp; Impact Audit (USD 1,800)</strong>
                </td>
                <td className="font-semibold">
                  {formatMoney(4000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="font-bold">4. Ring-Fenced Core Pilot Contingency</td>
                <td>
                  10.7% baseline reserve for connectivity/equipment resilience (zero founder living draw)
                </td>
                <td className="font-semibold">
                  {formatMoney(3000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  5. FiX27 Barbados Lodging &amp; Orbtronics ESO Tuition
                </td>
                <td>
                  FiX27 Barbados Lounge funded 100% outside pilot grant via CDFA / DX Alliance;
                  Orbtronics tracks 100% CARIBEquity funded (Dennis also draws USD 0 in Lean Core mode)
                </td>
                <td className={`font-bold ${accentEmerald}`}>
                  USD 0 (XCD 0)
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  6. Optional Ideal Founder, Curriculum &amp; Contingency Module
                </td>
                <td>
                  <strong>Up to USD 10,000</strong> Partial Founder Support (Dennis Augustine @{' '}
                  <strong>USD {phase1Budget.notionalHourlyRateUsd}/hr</strong> notional FMV parity
                  with Jovan Alleyne—contributing maximum unpaid hours to retain Slicing Pie Dynamic
                  Equity) • <strong>USD 9,000</strong> Turnkey Bilingual Curriculum, Lab Sandboxes &amp;
                  SOP Playbooks • <strong>USD 6,000</strong> Expanded Contingency (total USD 9,000
                  reserve &amp; up to 6 loaner laptops)
                </td>
                <td className="font-bold">
                  {includeIdealModule
                    ? formatMoney(25000, currencyMode)
                    : 'USD 0 (Lean Core)'}
                </td>
              </tr>
              <tr>
                <td className="font-extrabold">Gross On-Island Pilot Ceiling</td>
                <td>
                  {includeIdealModule
                    ? 'Lean Core Pilot + Ideal Founder, Curriculum & Contingency Module'
                    : 'Lean Core Pilot Only (100% On-Island Youth & SME Delivery)'}
                </td>
                <td className="font-extrabold">
                  {formatMoney(phase1Budget.totalGross, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  Less: 5 Pre-Committed Client Contracts (Locked Pre-Day 1)
                </td>
                <td>
                  3 Independent Mahaut SMEs @ USD 1,000 (XCD 2,700 2-Step Charter Co-Pay) + 2 Export
                  Sprints @ USD 2,500 (XCD 6,750)
                </td>
                <td className="font-bold">
                  – {formatMoney(phase1Budget.clientOffset, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="font-extrabold">
                  Net Catalytic Capital Required
                </td>
                <td className="font-semibold">
                  Non-Dilutive Grant / Philanthropic / CSR Single-Partner or Syndicate Match
                </td>
                <td className="font-extrabold">
                  {formatMoney(phase1Budget.totalNet, currencyMode)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
