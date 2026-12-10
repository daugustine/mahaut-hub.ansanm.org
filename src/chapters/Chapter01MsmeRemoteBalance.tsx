import { withGlossaryTerms } from '../components/GlossaryText';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { CEDA_GAPS_DATA } from '../data/coalitionAndDeals';
import { formatMoney } from '../utils/currency';

export function Chapter01MsmeRemoteBalance({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  currencyMode,
  exportHoursShare,
  setExportHoursShare,
  balanceModel,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';

  return withGlossaryTerms(
    <div className="space-y-7">

      {/* CEDA Empirical Baseline Chart + Mapping Table */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Empirical Proof • Our CEDA / CDTI Research (759 Completed Assessments)
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              What Mahaut &amp; Dominica MSMEs Actually Need (&ldquo;Processes&rdquo; Scored 4.68 / 100)
            </h3>
          </div>
          <span
            className={`text-xs px-3.5 py-1.5 rounded-full border font-bold self-start xl:self-auto shrink-0 ${elevatedSurface}`}
          >
            81.2% Facebook &amp; 68.1% Instagram • Yet 55.34% Earn $0 Online
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-center">
          <div className="xl:col-span-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CEDA_GAPS_DATA}
                layout="vertical"
                margin={{ top: 6, right: 24, left: 10, bottom: 6 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? '#2A2E4D' : '#E2E8F0'}
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="metric"
                  width={148}
                  tick={{ fill: isDark ? '#E2E8F0' : '#1E293B', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(val) => [`${val}% of Assessed MSMEs`, 'Gap Severity']}
                  contentStyle={{
                    backgroundColor: isDark ? '#14182E' : '#FFFFFF',
                    borderColor: isDark ? '#373755' : '#CBD5E1',
                    borderRadius: '12px',
                    fontSize: '13px'
                  }}
                />
                <Bar dataKey="pct" radius={[0, 8, 8, 0]}>
                  {CEDA_GAPS_DATA.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={idx < 2 ? '#FF8E72' : idx < 4 ? '#C955A5' : '#8B7FFF'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="xl:col-span-7 space-y-4">
            <div className="dossier-item-card dossier-item-card--coral">
              <h4 className={`ansanm-heading font-extrabold text-base ${accentCoral}`}>
                1. Playbook #1: Cash-to-Digital Merchant &amp; ERP Kit
              </h4>
              <p className={`text-sm mt-1.5 leading-[1.72] ${textSecondary}`}>
                Integrates <strong>Shop DM Pay</strong> (with local fintech mentor Tony
                Edwards) + <strong>Wave / Odoo</strong> accounting &amp; inventory for Canefield
                manufacturers, agro-processors, and Mahaut retailers—directly closing the 80%
                payment gap and 65%–70% manual ledger gap.
              </p>
            </div>

            <div className="dossier-item-card dossier-item-card--magenta">
              <h4 className={`ansanm-heading font-extrabold text-base ${accentMagenta}`}>
                2. Playbook #2: Direct-Booking &amp; Anti-OTA Export Kit
              </h4>
              <p className={`text-sm mt-1.5 leading-[1.72] ${textSecondary}`}>
                Replaces passive social media (&ldquo;broadcasting, not transacting&rdquo;) with instant
                direct booking and diaspora checkout—stopping <strong>15%–30% foreign OTA
                commission leakage</strong> for Dominican guides, dive operators, artisans,
                and eco-hospitality suppliers.
              </p>
            </div>

            <div className="dossier-item-card dossier-item-card--indigo">
              <h4 className={`ansanm-heading font-extrabold text-base ${accentIndigo}`}>
                3. Shared Bridge to Remote USD 75/hr Payment-Ops &amp; RegTech Squads
              </h4>
              <p className={`text-sm mt-1.5 leading-[1.72] ${textSecondary}`}>
                Once a Mahaut builder masters payment webhooks, SQL ledger reconciliation,
                and customer data security locally, they apply the <em>exact same rigor</em>{' '}
                to remote North American/European payment-ops, AML/KYT compliance, and AI QA
                contracts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Cross-Subsidy Portfolio Allocator */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
              Interactive Cross-Subsidy Model • 333 Squad Hrs (~1,000 Builder Hrs/Mo)
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Adjust Export vs. Local MSME Pod Allocation
            </h3>
          </div>
          <span className={`text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#5B4BCC]/12 self-start xl:self-auto ${accentIndigo}`}>
            Target Split: 65%–70% Export FX / 30%–35% Local MSMEs (~8–10/qtr)
          </span>
        </div>

        <div className={`rounded-2xl p-5 border mb-6 ${elevatedSurface}`}>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1.5 text-sm font-bold mb-3">
            <span className={accentIndigo}>
              Export &amp; Regional Fintech Squads: {exportHoursShare}% ({balanceModel.exportHrs}{' '}
              Squad hrs @ USD 75/hr)
            </span>
            <span className={accentCoral}>
              Dominica MSME Upgrades: {100 - exportHoursShare}% ({balanceModel.localHrs} Squad hrs /{' '}
              {balanceModel.localBuilderHrs} builder hrs)
            </span>
          </div>
          <input
            type="range"
            aria-label="Export versus local MSME pod hour share"
            min={30}
            max={85}
            step={5}
            value={exportHoursShare}
            onChange={(e) => setExportHoursShare(Number(e.target.value))}
            className="w-full accent-[#5B4BCC] cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="dossier-kpi-card dossier-kpi-card--indigo">
            <div className={`text-xs font-semibold ${textMuted}`}>Monthly Foreign-Exchange Inflow</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentIndigo}`}>
              {formatMoney(balanceModel.exportRev, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Non-CBI FX earned from NA/EU &amp; regional buyers
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--coral">
            <div className={`text-xs font-semibold ${textMuted}`}>Local Dominican SME Billing</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentCoral}`}>
              {formatMoney(balanceModel.localRev, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Kept affordable via reusable Dominica templates
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--emerald">
            <div className={`text-xs font-semibold ${textMuted}`}>Dominican MSMEs Upgraded / Qtr</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentEmerald}`}>
              ~{balanceModel.localSprintsPerQuarter} Local Businesses
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              Mahaut, Roseau &amp; DAIC members modernized per quarter
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--magenta">
            <div className={`text-xs font-semibold ${textMuted}`}>Combined Hub Gross Margin / Mo</div>
            <div className="ansanm-heading text-xl font-extrabold mt-1.5">
              {formatMoney(balanceModel.totalGrossProfit, currencyMode)}
            </div>
            <div className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
              {balanceModel.totalGrossProfit >= balanceModel.leanFixedHubOverhead
                ? 'Covers lean hub overhead sustainably'
                : 'Below ~USD 11.3k lean fixed overhead'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
