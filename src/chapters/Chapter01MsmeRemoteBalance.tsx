import React from 'react';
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
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';
  const accentAmber = isDark ? 'text-[#FBBF24]' : 'text-[#B45309]';
  const accentRed = isDark ? 'text-[#F87171]' : 'text-[#B91C1C]';

  return (
    <div className="space-y-6">
      {/* Why Pure Remote OR Pure Local Alone Fails */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className={`text-[11px] font-bold uppercase ${accentRed}`}>
            Trap 1 • 100% Remote Enclave
          </span>
          <h3 className="ansanm-heading font-bold text-lg mt-1">
            "Brain-Drain-in-Place"
          </h3>
          <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
            If Mahaut youth only build for USD 75/hr North American and European clients,
            local Canefield agro-processors, Mahaut retailers, and Dominican tour guides get
            priced out—leaving local businesses stuck in manual ledgers and 15%–30% foreign
            OTA leakage.
          </p>
        </div>

        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className={`text-[11px] font-bold uppercase ${accentAmber}`}>
            Trap 2 • 100% Local Micro-SMEs
          </span>
          <h3 className="ansanm-heading font-bold text-lg mt-1">
            Permanent Donor Dependency
          </h3>
          <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
            Because 93.6% of regional firms are Micro (77.7%) or Small (15.9%)—unable to absorb
            bloated Silicon Valley software licenses or USD 150/hr foreign consultants—serving
            local micro-businesses alone at XCD 2,700 co-pays cannot sustain senior
            engineering mentorship or stop ambitious Dominican graduates from emigrating.
          </p>
        </div>

        <div
          className={`rounded-3xl border p-5 ${
            isDark
              ? 'bg-[#1A1A2E] border-[#10B981]/50'
              : 'bg-[#ECFDF5]/60 border-[#10B981]'
          }`}
        >
          <span className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
            Ansanm Solution • Shared-Core Engine
          </span>
          <h3 className="ansanm-heading font-bold text-lg mt-1">
            Earn Globally, Modernize Locally
          </h3>
          <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
            75% of the technical DNA is shared! Payment APIs, SQL accounting reconciliation,
            workflow automation, and cyber-hygiene serve <em>both</em> local Dominican SMEs
            (via 2-Step XCD 2,700 Charter Co-Pays) and high-margin USD 75/hr Payment-Ops &amp;
            RegTech Squads that keep the hub profitable.
          </p>
        </div>
      </div>

      {/* CEDA Empirical Baseline Chart + Mapping Table */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-5">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
              Empirical Proof • Our CEDA / CDTI Research (759 Completed Assessments)
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              What Mahaut & Dominica MSMEs Actually Need ("Processes" Scored 4.68 / 100)
            </h3>
          </div>
          <span
            className={`text-xs px-3 py-1 rounded-full border font-semibold ${elevatedSurface}`}
          >
            81.2% Facebook &amp; 68.1% Instagram • Yet 55.34% Earn $0 Online
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CEDA_GAPS_DATA}
                layout="vertical"
                margin={{ top: 4, right: 24, left: 10, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? '#2D2D4A' : '#E2E8F0'}
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 11 }}
                />
                <YAxis
                  type="category"
                  dataKey="metric"
                  width={138}
                  tick={{ fill: isDark ? '#E2E8F0' : '#334155', fontSize: 11 }}
                />
                <Tooltip
                  formatter={(val) => [`${val}% of Assessed MSMEs`, 'Gap Severity']}
                  contentStyle={{
                    backgroundColor: isDark ? '#1A1A2E' : '#FFFFFF',
                    borderColor: isDark ? '#373755' : '#CBD5E1',
                    borderRadius: '12px',
                    fontSize: '12px'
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

          <div className="lg:col-span-6 space-y-3">
            <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <h4 className={`ansanm-heading font-bold text-sm ${accentCoral}`}>
                1. Playbook #1: Cash-to-Digital Merchant &amp; ERP Kit
              </h4>
              <p className={`text-xs mt-1 leading-relaxed ${textSecondary}`}>
                Integrates <strong>Shop DM Pay</strong> (with local fintech mentor Tony
                Edwards) + <strong>Wave / Odoo</strong> accounting &amp; inventory for Canefield
                manufacturers, agro-processors, and Mahaut retailers—directly closing the 80%
                payment gap and 65%–70% manual ledger gap.
              </p>
            </div>

            <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <h4 className={`ansanm-heading font-bold text-sm ${accentMagenta}`}>
                2. Playbook #2: Direct-Booking &amp; Anti-OTA Export Kit
              </h4>
              <p className={`text-xs mt-1 leading-relaxed ${textSecondary}`}>
                Replaces passive social media ("broadcasting, not transacting") with instant
                direct booking and diaspora checkout—stopping <strong>15%–30% foreign OTA
                commission leakage</strong> for Dominican guides, dive operators, artisans,
                and eco-hospitality suppliers.
              </p>
            </div>

            <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <h4 className={`ansanm-heading font-bold text-sm ${accentIndigo}`}>
                3. Shared Bridge to Remote USD 75/hr Payment-Ops &amp; RegTech Squads
              </h4>
              <p className={`text-xs mt-1 leading-relaxed ${textSecondary}`}>
                Once a Mahaut builder masters payment webhooks, SQL ledger reconciliation,
                and customer data security locally, they apply the <em>exact same rigor</em>{' '}
                to remote North American/European payment-ops, AML/KYT compliance, and AI QA
                contracts!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Cross-Subsidy Portfolio Allocator */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
              Interactive Cross-Subsidy Model (333 Squad Hrs / ~1,000 Builder Hrs per Month • Phase 2+ Baseline)
            </span>
            <h3 className="ansanm-heading text-lg font-extrabold mt-0.5">
              Adjust Export vs. Local MSME Pod Allocation
            </h3>
          </div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full bg-[#5B4BCC]/15 ${accentIndigo}`}>
            Target Split: 65%–70% Export FX / 30%–35% Local MSMEs (~8–10/qtr)
          </span>
        </div>

        <div className="mb-5">
          <div className="flex justify-between text-xs font-bold mb-2">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Monthly Foreign-Exchange Inflow</div>
            <div className={`ansanm-heading text-lg font-extrabold mt-1 ${accentIndigo}`}>
              {formatMoney(balanceModel.exportRev, currencyMode)}
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              Non-CBI FX earned from NA/EU &amp; regional buyers
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Local Dominican SME Billing</div>
            <div className={`ansanm-heading text-lg font-extrabold mt-1 ${accentCoral}`}>
              {formatMoney(balanceModel.localRev, currencyMode)}
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              Kept affordable via reusable Dominica templates
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Dominican MSMEs Upgraded / Qtr</div>
            <div className={`ansanm-heading text-lg font-extrabold mt-1 ${accentEmerald}`}>
              ~{balanceModel.localSprintsPerQuarter} Local Businesses
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
              Mahaut, Roseau &amp; DAIC members modernized per quarter
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-xs ${textMuted}`}>Combined Hub Gross Margin / Mo</div>
            <div className="ansanm-heading text-lg font-extrabold mt-1">
              {formatMoney(balanceModel.totalGrossProfit, currencyMode)}
            </div>
            <div className={`text-[11px] mt-1 ${textMuted}`}>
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
