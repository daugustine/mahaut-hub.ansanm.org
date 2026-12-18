import { withGlossaryTerms } from '../components/GlossaryText';
import { formatMoney } from '../utils/currency';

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
  econSim,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentRed = isDark ? 'text-[#F87171]' : 'text-[#B91C1C]';

  return withGlossaryTerms(
    <div className="space-y-7">
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
            Appendix A • Phase 2 Hub Commercial Unit Economics &amp; Break-Even Lab
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            Stress-Test Export Squad Utilization &amp; Local Dominican MSME Retainers
          </h3>
          <p className={`text-sm sm:text-[0.96rem] leading-[1.76] mt-2.5 max-w-4xl ${textSecondary}`}>
            Once the three audited Day-120 KPIs unlock Phase 2, Export Squads (Fintech Payment-Ops,
            RegTech &amp; DXM Tech) bill at <strong>USD 75/hr (XCD 202.50/hr)</strong> against{' '}
            <strong>USD 35/hr</strong> pod cost (53.3% margin), paired with ~8 local Dominican MSME
            upgrades/quarter (USD 2,620/mo; 28.6% margin) and local SLAs (62.0% margin). At{' '}
            <strong>2 export pods, 68% utilization &amp; 10 local retainers</strong>, the Hub hits{' '}
            <strong>USD 21,940/mo (XCD 59,238/mo)</strong> billing (51.6% blended margin ={' '}
            <strong>USD 11,313/mo</strong>), covering <strong>USD 11,300/mo</strong> lean fixed
            overhead (+USD 13 surplus).
          </p>
        </div>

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
              {activeExportPods * 3} builders + fractional pod leads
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
              min={45}
              max={85}
              step={1}
              value={podUtilization}
              onChange={(e) => setPodUtilization(Number(e.target.value))}
              className="w-full accent-[#5B4BCC] cursor-pointer"
            />
            <div className={`text-xs mt-2 ${textMuted}`}>
              Conservative break-even baseline = 68%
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
              Blended XCD 810/mo (~USD 300/mo) SLA support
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
              {econSim.billableExportHrs} Squad hrs + ~8 local sprints/qtr + {localRetainerCount}{' '}
              SLAs
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--indigo">
            <div className={`text-xs font-semibold ${textMuted}`}>Net Contribution Gross Margin</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentIndigo}`}>
              {formatMoney(econSim.totalGrossMargin, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              vs. {formatMoney(econSim.leanFixedHubOverhead, 'USD', true)} lean fixed hub
              ops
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
                ? 'Self-sustaining without donor grants'
                : 'Below break-even utilization'}
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--coral">
            <div className={`text-xs font-semibold ${textMuted}`}>Phase 2 Youth Credential Pool / Mo</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentCoral}`}>
              {formatMoney(econSim.youthCredentialPool, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Self-funds ACAMS, CASS, PMP &amp; PCI-DSS exams
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
