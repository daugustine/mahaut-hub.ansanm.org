import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerPill } from '../components/logos/PartnerMarks';
import { RECONCILED_PHASES } from '../data/phasesAndTax';
import { formatMoney } from '../utils/currency';

export function Chapter04PhasesDatesBudget({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  currencyMode,
  phase1Budget,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';

  return (
    <div className="space-y-6">
      {/* Reconciled Hard-Capped On-Island Phase 1 Budget Table */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
              100% On-Island Pilot Cash • USD 0 Off-Island Hotel or Founder Living Draw
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              Hard-Capped Phase 1 Mahaut Pilot Budget (March 15 – June 15, 2027)
            </h3>
          </div>
          <div className="text-right">
            <div className={`text-xs ${textMuted}`}>Net External Catalytic Capital Ask</div>
            <div className={`ansanm-heading text-2xl font-extrabold ${accentEmerald}`}>
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr
                className={`border-b ${
                  isDark ? 'border-[#373755] text-[#94A3B8]' : 'border-[#CBD5E1] text-[#475569]'
                }`}
              >
                <th className="py-3 pr-4 font-bold">Budget Line Item</th>
                <th className="py-3 px-4 font-bold">Itemized Sub-Allocation &amp; Governance Guardrail</th>
                <th className="py-3 pl-4 font-bold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-current/10">
              <tr>
                <td className="py-3 pr-4 font-bold">
                  1. Resident Technical Floor Lead, Architecture, Hub Ops &amp; Warranty
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  <strong>USD 5,000</strong> On-Island Resident Senior Technical Floor Lead (90 days,
                  &gt;=20–25 hrs/wk in Mahaut) • <strong>USD 4,000</strong> Remote Chief Architect
                  Milestone Gates (Jovan Alleyne + Dynamic Equity) • <strong>USD 3,500</strong>{' '}
                  Mahaut Studio Fiber/Backup Power/Clinic Ops &amp; Local Coordination •{' '}
                  <strong>USD 1,500</strong> ring-fenced <strong>60-Day Post-Launch SME Warranty Reserve</strong>
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(14000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">
                  2. Upland Youth Commute/Meal Buffer, Stipends &amp; 4 Loaner Laptops
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  Need-based daily minibus &amp; midday meal buffer protecting upland commuters
                  (Campbell, Warner, Jimmit, Tarreau) + milestone completion stipends for 8–10
                  Mahaut youth + <strong>4-laptop Community Loaner Pool</strong> alongside BYOD
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(7000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">
                  3. Cloud/AI Tooling &amp; Independent Day-90 Audit
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  Staging infra &amp; AI builder licenses (USD 2,200) + ring-fenced{' '}
                  <strong>Independent Day-90 Financial &amp; Impact Audit (USD 1,800)</strong>
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(4000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">4. Ring-Fenced Pilot Contingency</td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  10.7% reserve for connectivity/equipment resilience (zero founder living draw)
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(3000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">
                  5. Founder Living Draw, FiX27 Lodging &amp; Orbtronics ESO Tuition
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  Dennis self-funds personal living costs; FiX27 Barbados Lounge funded 100% outside
                  pilot grant via CDFA / DX Alliance; Orbtronics tracks 100% CARIBEquity funded
                </td>
                <td className={`py-3 pl-4 text-right font-bold whitespace-nowrap ${accentEmerald}`}>
                  USD 0 (XCD 0)
                </td>
              </tr>
              <tr className={isDark ? 'bg-[#1A1A2E]' : 'bg-[#F1F5F9]'}>
                <td className="py-3 pr-4 font-extrabold">Gross On-Island Pilot Ceiling</td>
                <td className={`py-3 px-4 font-medium ${textMuted}`}>
                  100% Ring-Fenced to Mahaut Youth &amp; Local SME Delivery
                </td>
                <td className="py-3 pl-4 text-right font-extrabold whitespace-nowrap">
                  {formatMoney(phase1Budget.totalGross, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className={`py-3 pr-4 font-bold ${accentEmerald}`}>
                  Less: 5 Pre-Committed Client Contracts (Locked Pre-Day 1)
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  3 Independent Mahaut SMEs @ USD 1,000 (XCD 2,700 2-Step Charter Co-Pay) + 2 Export
                  Sprints @ USD 2,500 (XCD 6,750)
                </td>
                <td className={`py-3 pl-4 text-right font-bold whitespace-nowrap ${accentEmerald}`}>
                  – {formatMoney(phase1Budget.clientOffset, currencyMode)}
                </td>
              </tr>
              <tr className="border-t-2 border-[#FF8E72]">
                <td className="py-3.5 pr-4 font-extrabold text-base">
                  Net Catalytic Capital Required
                </td>
                <td className={`py-3.5 px-4 font-semibold ${textSecondary}`}>
                  Recommended via Non-Dilutive Foundation + Grant Match
                </td>
                <td className={`py-3.5 pl-4 text-right font-extrabold text-base whitespace-nowrap ${accentCoral}`}>
                  {formatMoney(phase1Budget.totalNet, currencyMode)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Self-Funded FiX27 CDFA-Ansanm Lounge Callout (USD 0 Grant Cost) */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
                <CdfaLogo variant="secondary" isDark={false} size={26} />
              </div>
              <PartnerPill partnerKey="FINTECH_ISLANDS" height={24} />
              <PartnerPill partnerKey="STUDIO_6IX" height={24} />
              <span
                className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${
                  isDark
                    ? 'bg-[#10B981]/15 text-[#34D399]'
                    : 'bg-[#D1FAE5] text-[#047857]'
                }`}
              >
                USD 0 Mahaut Grant Cost • Performance-Only BD
              </span>
            </div>
            <h3 className="ansanm-heading text-lg sm:text-xl font-extrabold">
              Self-Funded CDFA–Ansanm Headshot &amp; Interview Lounge at FiX27 (Jan 27–29, 2027)
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${textSecondary}`}>
              Sponsor fees at <strong>FiX27 (Sam Lord’s Castle, Barbados)</strong> are 100% waived
              for Dennis Augustine (<strong>CDFA</strong>) and Headshot Photographer{' '}
              <strong>Galina Chernyshova</strong> (<code>6ix.studio</code>). To keep the Mahaut
              youth pilot 100% on-island and politically bulletproof, all FiX27 venue/travel costs
              are funded <strong>independently via CDFA and DX Alliance resources</strong>—earning a
              standard <strong>6%–10% commercial BD referral commission strictly on cash collected</strong>{' '}
              from export contracts brought back to the Mahaut Hub.
            </p>
          </div>
        </div>
      </div>

      {/* Reconciled Phase-by-Phase Master Calendar */}
      <div className="space-y-4">
        {RECONCILED_PHASES.map((p, idx) => (
          <div key={idx} className={`rounded-3xl border p-6 ${cardSurface}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-current/10">
              <div>
                <span className={`text-xs font-bold uppercase ${accentCoral}`}>
                  {p.phase} • {p.dates}
                </span>
                <h4 className="ansanm-heading text-lg font-extrabold mt-0.5">
                  {p.headline}
                </h4>
              </div>
              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border self-start ${elevatedSurface}`}
              >
                {p.budgetNote}
              </span>
            </div>

            <ul className="mt-3.5 space-y-2">
              {p.milestones.map((m, i) => (
                <li key={i} className={`text-xs sm:text-sm flex items-start gap-2.5 ${textSecondary}`}>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accentIndigo}`} />
                  <span>{m}</span>
                </li>
              ))}
            </ul>

            <div className={`mt-4 pt-3 border-t border-dashed border-current/15 text-xs font-bold ${accentEmerald}`}>
              Proof Gate: {p.gate}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
