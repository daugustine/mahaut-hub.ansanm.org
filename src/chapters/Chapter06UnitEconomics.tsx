import React from 'react';
import { formatMoney } from '../utils/currency';

export function Chapter06UnitEconomics({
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
  return (
    <div className="space-y-6">
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <span className="text-[11px] font-bold uppercase text-[#FF8E72]">
          Phase 2 Commercial Sustainability Lab • 53.3% Export Squads Margin
        </span>
        <h3 className="ansanm-heading text-xl font-extrabold mt-0.5 mb-1">
          Stress-Test Export Squad Utilization & Local Dominican SME Retainers
        </h3>
        <p className={`text-xs mb-6 ${textSecondary}`}>
          Export 3-person Squads bill at <strong>USD 75/hr (XCD 202.50/hr)</strong> per Squad-hour
          (160 Squad-hrs/mo = USD 12,000/mo at 100%) against a{' '}
          <strong>USD 35/hr (XCD 94.50/hr)</strong> blended pod delivery cost (53.3% gross margin),
          paired with ~8 local Dominican MSME sprints/quarter (~USD 2,620/mo) and local support
          SLAs. At <strong>2 export pods, 68% utilization &amp; 10 local SME retainers</strong>,
          the hub hits its reconciled <strong>~USD 21,940/mo (XCD 59,238/mo)</strong> lean
          break-even:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="flex justify-between text-xs font-bold mb-2">
              <span>Active 3-Person Export Pods</span>
              <span className="text-[#8B7FFF]">{activeExportPods} Pods</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={activeExportPods}
              onChange={(e) => setActiveExportPods(Number(e.target.value))}
              className="w-full accent-[#8B7FFF] cursor-pointer"
            />
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              {activeExportPods * 3} builders + fractional pod leads
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="flex justify-between text-xs font-bold mb-2">
              <span>Billable Pod Utilization</span>
              <span className="text-[#FF8E72]">{podUtilization}%</span>
            </div>
            <input
              type="range"
              min={45}
              max={85}
              step={1}
              value={podUtilization}
              onChange={(e) => setPodUtilization(Number(e.target.value))}
              className="w-full accent-[#FF8E72] cursor-pointer"
            />
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              Conservative break-even baseline = 68%
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="flex justify-between text-xs font-bold mb-2">
              <span>Local Dominican SME Retainers</span>
              <span className="text-[#10B981]">{localRetainerCount} SMEs</span>
            </div>
            <input
              type="range"
              min={3}
              max={30}
              step={1}
              value={localRetainerCount}
              onChange={(e) => setLocalRetainerCount(Number(e.target.value))}
              className="w-full accent-[#10B981] cursor-pointer"
            />
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              Blended XCD 810/mo (~USD 300/mo) SLA support
            </div>
          </div>
        </div>

        {/* Output Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Monthly Gross Hub Billing</div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              {formatMoney(econSim.totalRevenue, currencyMode)}
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              {econSim.billableExportHrs} Squad hrs + ~8 local sprints/qtr + {localRetainerCount}{' '}
              SLAs
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Net Contribution Gross Margin</div>
            <div className="ansanm-heading text-xl font-extrabold mt-1 text-[#8B7FFF]">
              {formatMoney(econSim.totalGrossMargin, currencyMode)}
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              vs. {formatMoney(econSim.leanFixedHubOverhead, 'USD', true)} lean fixed hub
              ops
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Monthly Net Operating Surplus</div>
            <div
              className={`ansanm-heading text-xl font-extrabold mt-1 ${
                econSim.netOperatingSurplus >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
              }`}
            >
              {econSim.netOperatingSurplus >= 0 ? '+' : ''}
              {formatMoney(econSim.netOperatingSurplus, currencyMode)}
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              {econSim.netOperatingSurplus >= 0
                ? 'Self-sustaining without donor grants'
                : 'Below break-even utilization'}
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Phase 2 Youth Credential Pool / Mo</div>
            <div className="ansanm-heading text-xl font-extrabold mt-1 text-[#FF8E72]">
              {formatMoney(econSim.youthCredentialPool, currencyMode)}
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              Self-funds ACAMS, CASS, PMP & PCI-DSS exams
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
