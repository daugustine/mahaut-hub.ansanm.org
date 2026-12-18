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
import { CEDA_GAPS_DATA, MAHAUT_120_DAY_ASSETS } from '../data/coalitionAndDeals';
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
  const tones = ['coral', 'emerald', 'indigo', 'magenta', 'coral'] as const;

  return withGlossaryTerms(
    <div className="space-y-7">
      {/* Dual Demand Engines + Two Primary Hurdles */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
            Post-CBI Transition (54.1% Recurrent Revenue • 99.5% Debt-to-GDP)
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            Two Reinforcing Demand Engines Eliminating Off-Season Lulls
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          <div className="dossier-kpi-card dossier-kpi-card--coral p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Engine 1 • High-Retention Foreign Exchange
            </div>
            <div className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1.5">
              Stay-Over Visitors &amp; Diaspora
            </div>
            <p className={`text-sm mt-2 leading-[1.72] ${textSecondary}`}>
              <strong>~98,734–112,195 stay-over arrivals</strong> in 2025 generating{' '}
              <strong>USD 107M</strong> in international tourism receipts—skewing heavily toward
              independent accommodators (apartments, studios, Airbnbs, cottages, guesthouses) across
              Mahaut, Canefield, Massacre, Belfast, and Warner alongside hotels.
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--emerald p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
              Engine 2 • 365-Day Domestic Circulation
            </div>
            <div className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1.5">
              Year-Round Local Residents (&ldquo;Discover Your Own Destination&rdquo;)
            </div>
            <p className={`text-sm mt-2 leading-[1.72] ${textSecondary}`}>
              Empowers Dominicans at home to discover weekend staycations, river &amp; coastal
              trails, fresh catch at Mahaut Harbour, neighborhood eateries, and cultural events at
              the Old Mill—keeping operators active 365 days a year and building authentic local
              vitality.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="dossier-item-card dossier-item-card--magenta">
            <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentMagenta}`}>
              Primary Hurdle #1 • Before Any Software
            </div>
            <div className="ansanm-heading font-extrabold text-base mt-1">
              The Dual Awareness &amp; Storytelling Deficit
            </div>
            <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
              Overseas travelers and diaspora do not know what is available on the ground—and many
              locals themselves do not know half the hidden gems, rooms, food spots, and experiences
              in their own backyard.
            </p>
          </div>

          <div className="dossier-item-card dossier-item-card--indigo">
            <div className={`text-[11px] font-extrabold uppercase tracking-wider ${accentIndigo}`}>
              Primary Hurdle #2 • Grassroots Orchestration
            </div>
            <div className="ansanm-heading font-extrabold text-base mt-1">
              The Coordinated Participation Gap
            </div>
            <p className={`text-sm mt-1.5 leading-[1.7] ${textSecondary}`}>
              Independent hosts, farmers, fishermen, cooks, and guides lack a simple, coordinated
              way to combine a Warner home-stay, Mahaut Harbour fresh catch, trusted driver, and Old
              Mill stop without fragmented guesswork.
            </p>
          </div>
        </div>
      </div>

      {/* 120-Day Mahaut Asset & 15-Community Delivery Explorer */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
              Why Mahaut First • Saint Paul Parish Living Laboratory
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              Concrete 120-Day Deliverables Across All 15 Coastal &amp; Upland Communities
            </h3>
          </div>
          <span
            className={`text-xs px-3.5 py-1.5 rounded-full border font-bold self-start xl:self-auto shrink-0 ${elevatedSurface}`}
          >
            ≥ 50 Verified Local Operators Live Within 120 Days
          </span>
        </div>

        <div className="space-y-4">
          {MAHAUT_120_DAY_ASSETS.map((asset, idx) => (
            <div
              key={asset.category}
              className={`dossier-item-card dossier-item-card--${tones[idx % tones.length]}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="ansanm-heading font-extrabold text-base sm:text-lg">
                  {asset.category}
                </h4>
                <span className={`text-xs font-bold ${textMuted}`}>{asset.communities}</span>
              </div>
              <p className={`text-sm mt-2 leading-[1.72] ${textSecondary}`}>
                <strong>120-Day Delivery:</strong> {asset.delivery120}
              </p>
              <p className={`text-xs sm:text-sm mt-1.5 leading-[1.68] ${textMuted}`}>
                <strong>Strategic Value:</strong> {asset.impact}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CEDA Empirical Baseline Chart + Cross-Subsidy Model */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Supporting Operational Friction • 759 CEDA / IDB Assessments
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              MSME Digital Maturity Baseline (&ldquo;Processes&rdquo; Scored 4.68 / 100) + 15.5%–30% OTA Fees
            </h3>
          </div>
          <span
            className={`text-xs px-3.5 py-1.5 rounded-full border font-bold self-start xl:self-auto shrink-0 ${elevatedSurface}`}
          >
            55.34% Earn $0 Online Despite Active Social Posts
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-center mb-8">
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
                    fontSize: '13px',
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
                100% Owner-Owned Local MSME Upgrades (Royalty-Free)
              </h4>
              <p className={`text-sm mt-1.5 leading-[1.72] ${textSecondary}`}>
                Every <strong>Shop DM Pay</strong> integration, Wave/Odoo bookkeeping &amp;
                inventory workflow, and direct-booking link built via our 2-Step XCD 2,700 (USD
                1,000) Charter Co-Pay belongs outright to the MSME owner, royalty-free—helping local
                families keep 15.5%–30% otherwise lost to foreign OTAs.
              </p>
            </div>

            <div className="dossier-item-card dossier-item-card--indigo">
              <h4 className={`ansanm-heading font-extrabold text-base ${accentIndigo}`}>
                75% Shared Craft Cross-Subsidized by USD 75/hr Export Squads
              </h4>
              <p className={`text-sm mt-1.5 leading-[1.72] ${textSecondary}`}>
                Senior-supervised 3-person Dominican export pods billed at <strong>USD 75/hr</strong>{' '}
                against <strong>USD 35/hr</strong> delivery cost earn a <strong>53.3% gross
                margin</strong>—bringing non-CBI FX into Dominica and funding Hub overhead so
                grassroots Mahaut upgrades stay affordable.
              </p>
            </div>
          </div>
        </div>

        {/* Cross-Subsidy Slider */}
        <div className={`rounded-2xl p-5 border mb-5 ${elevatedSurface}`}>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1.5 text-sm font-bold mb-3">
            <span className={accentIndigo}>
              Export Squads Share: {exportHoursShare}% ({balanceModel.exportHrs} Squad hrs @ USD
              75/hr)
            </span>
            <span className={accentCoral}>
              Local Mahaut &amp; Dominica Share: {100 - exportHoursShare}% ({balanceModel.localHrs}{' '}
              Squad hrs / {balanceModel.localBuilderHrs} builder hrs)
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
            <div className={`text-xs font-semibold ${textMuted}`}>Monthly Export FX Inflow</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentIndigo}`}>
              {formatMoney(balanceModel.exportRev, currencyMode)}
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--coral">
            <div className={`text-xs font-semibold ${textMuted}`}>Local Dominican SME Billing</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentCoral}`}>
              {formatMoney(balanceModel.localRev, currencyMode)}
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--emerald">
            <div className={`text-xs font-semibold ${textMuted}`}>MSMEs Upgraded / Quarter</div>
            <div className={`ansanm-heading text-xl font-extrabold mt-1.5 ${accentEmerald}`}>
              ~{balanceModel.localSprintsPerQuarter} Local Businesses
            </div>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--magenta">
            <div className={`text-xs font-semibold ${textMuted}`}>Combined Hub Gross Margin / Mo</div>
            <div className="ansanm-heading text-xl font-extrabold mt-1.5">
              {formatMoney(balanceModel.totalGrossProfit, currencyMode)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
