import { ShieldCheck } from 'lucide-react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { formatMoney } from '../utils/currency';
import type { NepMode } from '../utils/simulators';

const NEP_OPTIONS: readonly { key: NepMode; label: string; subtitle: string }[] = [
  {
    key: 'NONE',
    label: 'Baseline: Zero NEP Subsidy',
    subtitle: 'Core underwriting case (68.0% break-even util.)',
  },
  {
    key: 'SPLIT_50_50',
    label: 'Recommended: 50/50 Top-Up + Margin',
    subtitle: 'XCD 2,025–2,700/mo youth pay + 56.2% break-even util.',
  },
  {
    key: 'MAX_BUFFER',
    label: 'Max Margin Buffer (100% Base Offset)',
    subtitle: '44.5% break-even util. + bonus/credential pool',
  },
];

export function Chapter06UnitEconomics({
  isDark = true,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  currencyMode,
  activeExportPods,
  setActiveExportPods,
  podUtilization,
  setPodUtilization,
  localRetainerCount,
  setLocalRetainerCount,
  nepMode = 'NONE',
  setNepMode,
  econSim,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';
  const accentRed = isDark ? 'text-[#F87171]' : 'text-[#B91C1C]';

  return withGlossaryTerms(
    <div className="space-y-7">
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
            Appendix A.1 &amp; A.2 • Phase 2 Hub Commercial Unit Economics &amp; NEP Sensitivity Lab
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            Stress-Test Export Squad Utilization, Local Retainers &amp; NEP Productive-Sector Co-Funding
          </h3>
          <p className={`text-sm sm:text-[0.96rem] leading-[1.76] mt-2.5 max-w-4xl ${textSecondary}`}>
            Requires <strong>zero government subsidy</strong> to launch or break even: at{' '}
            <strong>2 export pods, 68% utilization &amp; 10 local retainers</strong>, the
            unsubsidized Hub hits <strong>USD 21,940/mo (XCD 59,238/mo)</strong> billing (51.6%
            blended margin = <strong>USD 11,313/mo</strong> vs. <strong>USD 11,300/mo</strong> lean
            fixed overhead). Toggle Dominica’s optional <strong>NEP 6–12 month productive-sector
            apprenticeship co-funding</strong> below to test how our recommended{' '}
            <strong>50/50 Top-Up + Margin Boost</strong> lifts youth take-home pay while dropping
            break-even utilization to <strong>~56.2%</strong>.
          </p>
        </div>

        {/* NEP Productive-Sector Apprenticeship Co-Funding Mode Switcher */}
        {setNepMode && (
          <div className={`rounded-2xl p-5 border mb-6 ${elevatedSurface}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className={`text-xs font-extrabold uppercase tracking-wider ${accentIndigo}`}>
                Appendix A.2 • Optional NEP Productive-Sector Apprenticeship Mode (6–12 Mo Ramp)
              </span>
              <span className={`text-xs font-bold ${accentEmerald}`}>
                + 2026–2028 Employment Tax Rebate: Up to XCD 10,000/yr (USD 3,704/yr)
              </span>
            </div>
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-3"
              role="group"
              aria-label="NEP productive-sector co-funding scenario"
            >
              {NEP_OPTIONS.map((opt) => {
                const active = nepMode === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setNepMode(opt.key)}
                    className={`rounded-xl p-3.5 text-left border transition-all ${
                      active
                        ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-sm'
                        : isDark
                        ? 'bg-[#15182C] border-[#2A2E4D] text-[#E2E8F0] hover:border-[#8B7FFF]'
                        : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#5B4BCC]'
                    }`}
                  >
                    <div className="text-xs sm:text-[13px] font-extrabold leading-snug">
                      {opt.label}
                    </div>
                    <div
                      className={`text-[11.5px] mt-1 leading-snug ${
                        active ? 'text-white/85' : textMuted
                      }`}
                    >
                      {opt.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-7">
          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <div className="flex justify-between text-sm font-bold mb-2.5">
              <span>Active 3-Person Export Pods</span>
              <span className={accentIndigo}>{activeExportPods} Pods</span>
            </div>
            <input
              type="range"
              aria-label="Active 3-person export pods"
              min={1}
              max={6}
              step={1}
              value={activeExportPods}
              onChange={(e) => setActiveExportPods(Number(e.target.value))}
              className="w-full accent-[#5B4BCC] cursor-pointer"
            />
            <div className={`text-xs mt-2 ${textMuted}`}>
              {activeExportPods * 3} builders • Early pay: {econSim.youthTakeHomeSummary}
            </div>
          </div>

          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <div className="flex justify-between text-sm font-bold mb-2.5">
              <span>Billable Pod Utilization</span>
              <span className={accentCoral}>{podUtilization}%</span>
            </div>
            <input
              type="range"
              aria-label="Billable pod utilization percentage"
              min={40}
              max={85}
              step={1}
              value={podUtilization}
              onChange={(e) => setPodUtilization(Number(e.target.value))}
              className="w-full accent-[#5B4BCC] cursor-pointer"
            />
            <div className={`text-xs mt-2 ${textMuted}`}>
              Active break-even utilization = {econSim.breakEvenUtilizationPct.toFixed(1)}%
            </div>
          </div>

          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <div className="flex justify-between text-sm font-bold mb-2.5">
              <span>Local Dominican SME Retainers</span>
              <span className={accentEmerald}>{localRetainerCount} SMEs</span>
            </div>
            <input
              type="range"
              aria-label="Active local Dominican SME retainers"
              min={3}
              max={30}
              step={1}
              value={localRetainerCount}
              onChange={(e) => setLocalRetainerCount(Number(e.target.value))}
              className="w-full accent-[#5B4BCC] cursor-pointer"
            />
            <div className={`text-xs mt-2 ${textMuted}`}>
              Blended XCD 810/mo (~USD 300/mo) SLA support (62.0% margin)
            </div>
          </div>
        </div>

        {/* Output Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="dossier-kpi-card dossier-kpi-card--magenta">
            <div className={`text-xs font-semibold ${textMuted}`}>Monthly Gross Hub Billing</div>
            <div className="ansanm-heading text-xl font-extrabold mt-1.5">
              {formatMoney(econSim.totalRevenue, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              {econSim.billableExportHrs} Squad hrs • Squad margin:{' '}
              {econSim.exportMarginPct.toFixed(1)}% (USD {econSim.netPodCostPerSquadHr.toFixed(2)}/hr
              net pod cost)
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--indigo">
            <div className={`text-xs font-semibold ${textMuted}`}>Net Contribution Gross Margin</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentIndigo}`}>
              {formatMoney(econSim.totalGrossMargin, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              vs. {formatMoney(econSim.leanFixedHubOverhead, 'USD', true)} lean fixed hub ops
              {econSim.nepMonthlyUplift > 0
                ? ` (incl. +${formatMoney(econSim.nepMonthlyUplift, 'USD', true)}/mo NEP offset)`
                : ''}
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--emerald">
            <div className={`text-xs font-semibold ${textMuted}`}>Monthly Net Operating Surplus</div>
            <div
              className={`ansanm-heading text-xl font-extrabold mt-1.5 ${
                econSim.netOperatingSurplus >= 0 ? accentEmerald : accentRed
              }`}
            >
              {econSim.netOperatingSurplus >= 0 ? '+' : ''}
              {formatMoney(econSim.netOperatingSurplus, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              {econSim.netOperatingSurplus >= 0
                ? `Break-even cleared (threshold: ${econSim.breakEvenUtilizationPct.toFixed(1)}% util.)`
                : `Below ${econSim.breakEvenUtilizationPct.toFixed(1)}% break-even utilization`}
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--coral">
            <div className={`text-xs font-semibold ${textMuted}`}>Phase 2 Youth Credential Pool / Mo</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentCoral}`}>
              {formatMoney(econSim.youthCredentialPool, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              22% of surplus funds ACAMS, CASS, PMP &amp; PCI-DSS exams
            </div>
          </div>
        </div>

        {/* Four Non-Negotiable NEP Governance Guardrails */}
        <div className="dossier-item-card dossier-item-card--emerald mt-6 flex items-start gap-3">
          <ShieldCheck className={`w-5 h-5 shrink-0 mt-0.5 ${accentEmerald}`} />
          <div className={`text-xs sm:text-sm leading-[1.7] ${textSecondary}`}>
            <strong className={accentMagenta}>4 Non-Negotiable NEP Guardrails:</strong>{' '}
            <strong>(1) Zero Phase 1 Launch Dependency</strong> (120-day window launches 100%
            independently); <strong>(2) 100% Merit-Based Non-Partisan Selection</strong> by the
            Independent 3-Person Panel; <strong>(3) Honest Market-Only Day-120 Audit</strong> (KPI #1
            explicitly excludes NEP public stipends); and <strong>(4) Strict IP Ring-Fence</strong>{' '}
            (NEP-attached apprentices work strictly on MSME enablement, Concierge ops &amp; client
            delivery—never subsidizing proprietary Ansanm DXP core R&amp;D).
          </div>
        </div>
      </div>
    </div>
  );
}
