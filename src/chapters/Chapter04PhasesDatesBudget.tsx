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
  includeFix27,
  setIncludeFix27,
  phase1Budget,
}) {
  return (
    <div className="space-y-6">
      {/* Optional FiX27 CDFA-Ansanm Lounge Business Development Module Card */}
      <div
        className={`rounded-3xl border p-6 transition-all ${
          includeFix27
            ? isDark
              ? 'bg-[#1A1A2E] border-[#FF8E72]'
              : 'bg-[#FFF7ED] border-[#FF8E72]'
            : cardSurface
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
                <CdfaLogo variant="secondary" isDark={false} size={28} />
              </div>
              <PartnerPill partnerKey="FIX27" height={28} />
              <span className="text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#FF8E72]/20 text-[#FF8E72]">
                Optional Phase 0 BD Booster • Jan 27–29, 2027 (Barbados)
              </span>
            </div>
            <h3 className="ansanm-heading text-lg sm:text-xl font-extrabold">
              CDFA–Ansanm Headshot & Interview Lounge at FiX27 (Sponsor Fees 100% Waived)
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${textSecondary}`}>
              Dennis Augustine (Co-Founder of non-profit <strong>CDFA</strong>,{' '}
              <code>caribbeandigitalfinance.org</code>) and Headshot Photographer{' '}
              <strong>Galina Chernyshova</strong> (<code>6ix.studio</code>) are attending{' '}
              <strong>FiX27 (Jan 27–29, 2027, Sam Lord’s Castle, Barbados)</strong> regardless,
              with lounge sponsor fees completely waived. Adding an optional{' '}
              <strong>{formatMoney(5000, currencyMode)}</strong> allocation enables them to{' '}
              <strong>stay on-site at the conference venue</strong> and focus full-time on
              business development—photographing and interviewing fintech executives to lock in
              early regional contracts (paying back 1:1 immediately via two USD 2,500 Cohort 1
              export sprints) and recruiting compliance mentors for Mahaut youth.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
            <button
              onClick={() => setIncludeFix27(!includeFix27)}
              className={`px-5 py-3 rounded-full text-xs font-extrabold transition-all shadow ${
                includeFix27
                  ? 'ansanm-grad-bg text-white'
                  : isDark
                  ? 'bg-[#2A2A48] text-[#E2E8F0] border border-[#4A4A6A]'
                  : 'bg-white text-[#0F172A] border border-[#CBD5E1]'
              }`}
            >
              {includeFix27
                ? 'Included in Budget (+USD 5,000)'
                : 'Click to Add FiX27 Module (+USD 5,000)'}
            </button>
            <span className={`text-[11px] ${textMuted}`}>
              Toggle ON/OFF to inspect exact net ask impact
            </span>
          </div>
        </div>
      </div>

      {/* Reconciled Phase 1 Budget Table */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-[11px] font-bold uppercase text-[#10B981]">
              Zero Double-Counting • USD 0 Founder Living Draw in Phase 1
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              Reconciled Phase 1 Budget (90-Day Mahaut Pilot + Optional FiX27 BD Module)
            </h3>
          </div>
          <div className="text-right">
            <div className={`text-xs ${textMuted}`}>Active Net External Capital Ask</div>
            <div className="ansanm-heading text-2xl font-extrabold text-[#10B981]">
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr
                className={`border-b ${
                  isDark ? 'border-[#373755] text-[#94A3B8]' : 'border-[#CBD5E1] text-[#64748B]'
                }`}
              >
                <th className="py-3 pr-4 font-bold">Budget Line Item</th>
                <th className="py-3 px-4 font-bold">Scope & Governance Guardrail</th>
                <th className="py-3 pl-4 font-bold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-current/10">
              <tr>
                <td className="py-3 pr-4 font-bold">
                  1. Delivery, Fractional Tech Lead & Mahaut Hub Ops
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  Jovan Alleyne milestone fractional retainer, local coordination, listening
                  clinics & workspace ops
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(14000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">
                  2. Youth Sprint Stipends & 4 Loaner Laptops
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  8–10 Mahaut youth sprint stipends (XCD 1,350–1,688) + 4-laptop Community
                  Loaner Pool alongside BYOD
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(7000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">
                  3. Cloud/AI Tooling & Independent Day-90 Audit
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  Staging infra & AI builder licenses (USD 2,200) + ring-fenced{' '}
                  <strong>Independent Day-90 Audit (USD 1,800)</strong>
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(4000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">4. Ring-Fenced Pilot Contingency</td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  10.7% reserve for connectivity/equipment resilience (zero founder draw)
                </td>
                <td className="py-3 pl-4 text-right font-semibold whitespace-nowrap">
                  {formatMoney(3000, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold">
                  5. Founder Living Draw & Orbtronics ESO Tuition
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  Dennis self-funds personal living expenses; Orbtronics tracks 100% covered
                  by CARIBEquity
                </td>
                <td className="py-3 pl-4 text-right font-bold text-[#10B981] whitespace-nowrap">
                  USD 0 (XCD 0)
                </td>
              </tr>
              <tr className={includeFix27 ? 'bg-[#FF8E72]/10' : 'opacity-50'}>
                <td className="py-3 pr-4 font-bold">
                  6. Optional FiX27 Venue Stay & CDFA–Ansanm Lounge BD
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  On-site venue stay & interview capture at FiX27 (Jan 27–29, 2027) for Dennis
                  & Galina Chernyshova (sponsor fee waived)
                </td>
                <td className="py-3 pl-4 text-right font-bold whitespace-nowrap">
                  {includeFix27 ? formatMoney(5000, currencyMode) : 'USD 0 (Excluded)'}
                </td>
              </tr>
              <tr className={isDark ? 'bg-[#1A1A2E]' : 'bg-[#F1F5F9]'}>
                <td className="py-3 pr-4 font-extrabold">Gross Phase 0–1 Outlay</td>
                <td className={`py-3 px-4 font-medium ${textMuted}`}>
                  Core Pilot {includeFix27 ? '+ FiX27 On-Site BD Booster' : 'Only'}
                </td>
                <td className="py-3 pl-4 text-right font-extrabold whitespace-nowrap">
                  {formatMoney(phase1Budget.totalGross, currencyMode)}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#10B981]">
                  Less: 5 Pre-Committed Client Contracts (Locked Pre-Day 1)
                </td>
                <td className={`py-3 px-4 ${textSecondary}`}>
                  3 Local Dominican MSMEs @ USD 1,000 (XCD 2,700) + 2 Export Sprints @ USD
                  2,500 (XCD 6,750)
                </td>
                <td className="py-3 pl-4 text-right font-bold text-[#10B981] whitespace-nowrap">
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
                <td className="py-3.5 pl-4 text-right font-extrabold text-base text-[#FF8E72] whitespace-nowrap">
                  {formatMoney(phase1Budget.totalNet, currencyMode)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Reconciled Phase-by-Phase Master Calendar */}
      <div className="space-y-4">
        {RECONCILED_PHASES.map((p, idx) => (
          <div key={idx} className={`rounded-3xl border p-6 ${cardSurface}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-current/10">
              <div>
                <span className="text-xs font-bold uppercase text-[#FF8E72]">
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
                  <CheckCircle2 className="w-4 h-4 text-[#8B7FFF] shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-3 border-t border-dashed border-current/15 text-xs font-bold text-[#10B981]">
              Proof Gate: {p.gate}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
