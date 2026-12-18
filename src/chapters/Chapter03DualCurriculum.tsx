import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { PHASE_0_DELIVERABLES } from '../data/phasesAndTax';
import { formatMoney } from '../utils/currency';
import type { Phase0DiscoveryModel } from '../utils/simulators';

export function Chapter03DualCurriculum({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  currencyMode,
  convertDennisFee,
  setConvertDennisFee,
  phase0ExpensesUsd,
  setPhase0ExpensesUsd,
  phase0Model,
}: {
  isDark: boolean;
  cardSurface: string;
  elevatedSurface: string;
  textSecondary: string;
  textMuted: string;
  currencyMode: string;
  convertDennisFee: boolean;
  setConvertDennisFee: (next: boolean) => void;
  phase0ExpensesUsd: number;
  setPhase0ExpensesUsd: (val: number) => void;
  phase0Model: Phase0DiscoveryModel;
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';

  return withGlossaryTerms(
    <div className="space-y-7">
      {/* Phase 0 Interactive Fee, Expense Cap & Payment Tranche Modeler */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Days 1–15 Immediate Kickoff • 5-Day Local Prep + 1.5-Week On-Island Sprint
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Phase 0 Discovery &amp; Design Fee + Receipted Expense Modeler
            </h3>
            <p className={`text-sm sm:text-[0.95rem] leading-[1.72] mt-2 max-w-3xl ${textSecondary}`}>
              Funded strictly by <strong>private, commercial, investor, or anchor-sponsor
              capital</strong> (never Mahaut youth training grants), capped at{' '}
              <strong>{formatMoney(16500, currencyMode)}</strong> all-in with a clean{' '}
              <strong>No-Obligation Go / Pivot / Stop Gate</strong> at Day 15.
            </p>
          </div>

          <button
            type="button"
            aria-pressed={convertDennisFee}
            onClick={() => setConvertDennisFee(!convertDennisFee)}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold border shrink-0 transition-all ${
              convertDennisFee
                ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-sm'
                : isDark
                ? 'bg-[#101324] text-[#E2E8F0] border-[#2A2E4D] hover:border-[#8B7FFF]'
                : 'bg-[#F8FAFC] text-[#0F172A] border-[#CBD5E1] hover:border-[#5B4BCC]'
            }`}
          >
            {convertDennisFee
              ? 'Dennis Fee (USD 6k): Converted to Dynamic Equity / Credit'
              : 'Dennis Fee (USD 6k): Cash Consulting Option'}
          </button>
        </div>

        {/* Receipted Expense Cap Slider */}
        <div className={`rounded-2xl p-5 border mb-6 ${elevatedSurface}`}>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1.5 text-sm font-bold mb-2.5">
            <span>
              Actual Receipted On-Island Expenses (Travel up to $1.5k + Per Diem up to $1.5k + 4WD
              up to $1.5k)
            </span>
            <span className={accentCoral}>
              {formatMoney(phase0Model.cappedExpensesUsd, currencyMode)} (Cap:{' '}
              {formatMoney(4500, currencyMode, true)})
            </span>
          </div>
          <input
            type="range"
            aria-label="Estimated actual receipted expenses in USD"
            min={0}
            max={4500}
            step={250}
            value={phase0ExpensesUsd}
            onChange={(e) => setPhase0ExpensesUsd(Number(e.target.value))}
            className="w-full accent-[#5B4BCC] cursor-pointer"
          />
          <div className={`text-xs mt-2 ${textMuted}`}>
            Unspent expense balance remains 100% with the sponsor; Mahaut corridor accommodation
            hosted in-kind at USD 0.
          </div>
        </div>

        {/* 4 Output KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="dossier-kpi-card dossier-kpi-card--coral">
            <div className={`text-xs font-semibold ${textMuted}`}>Total Sponsor Cash Outlay</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentCoral}`}>
              {formatMoney(phase0Model.totalCashOutlayUsd, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Not-to-exceed ceiling: {formatMoney(phase0Model.allInCeilingUsd, currencyMode, true)}
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--indigo">
            <div className={`text-xs font-semibold ${textMuted}`}>Tranche 1 • Kickoff (50% Fee)</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentIndigo}`}>
              {formatMoney(phase0Model.kickoffTrancheUsd, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Unlocks 5-day local prep &amp; on-island sprint
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--magenta">
            <div className={`text-xs font-semibold ${textMuted}`}>
              Tranche 2 • Day-15 Presentation
            </div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentMagenta}`}>
              {formatMoney(phase0Model.completionTrancheUsd, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Remaining 50% fee + actual receipted expenses
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--emerald">
            <div className={`text-xs font-semibold ${textMuted}`}>
              Phase 2 Architecture Credit (25%)
            </div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentEmerald}`}>
              {formatMoney(phase0Model.phase2ArchitectureCreditUsd, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Credited if Phase 2 authorized within 60 days of audit
            </div>
          </div>
        </div>

        <div className="dossier-item-card dossier-item-card--emerald mt-6 flex items-start gap-3">
          <ShieldCheck className={`w-5 h-5 shrink-0 mt-0.5 ${accentEmerald}`} />
          <div className={`text-sm leading-[1.7] ${textSecondary}`}>
            <strong>Optional Modular Comms &amp; Cultural Add-On:</strong> Dedicated Phase 0 hours
            for <strong>Heather Kirk (Immedia PR)</strong> (travel-trade &amp; three-audience
            communications framework, DDA/ministry alignment) and{' '}
            <strong>Ayodele &ldquo;Ayo&rdquo; Andrew</strong> (local resident discovery &amp;
            community engagement) can be added via a fixed-fee addendum in Phase 0 or activated
            directly inside the Phase 1 parallel 120-day communications pool.
          </div>
        </div>
      </div>

      {/* Six Concrete Day-15 Deliverables */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
            Owned Outright by Underwriting Partner(s) at Day 15
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            Six Concrete Deliverables Shipped at the End of Phase 0
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PHASE_0_DELIVERABLES.map((item, idx) => {
            const tones = ['indigo', 'coral', 'emerald', 'magenta'] as const;
            return (
              <div
                key={item.num}
                className={`dossier-item-card dossier-item-card--${tones[idx % tones.length]}`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${accentEmerald}`} />
                  <div>
                    <div className={`text-[11px] font-extrabold uppercase tracking-wider ${textMuted}`}>
                      Deliverable {item.num}
                    </div>
                    <h4 className="ansanm-heading font-extrabold text-base mt-0.5 leading-snug">
                      {item.title}
                    </h4>
                    <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>{item.detail}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
