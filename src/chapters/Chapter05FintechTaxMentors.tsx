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
import { TAX_JURISDICTIONS } from '../data/phasesAndTax';
import { formatMoney } from '../utils/currency';

export function Chapter05FintechTaxMentors({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
  currencyMode,
  visaMode,
  setVisaMode,
  selectedJurisdiction,
  setSelectedJurisdiction,
  mentorCompUsd,
  setMentorCompUsd,
  taxSim,
}) {
  return (
    <div className="space-y-6">
      {/* Market Validation Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className="text-[11px] font-bold uppercase text-[#FF8E72]">
            Late-2026 Fintech Demand
          </span>
          <div className="ansanm-heading text-2xl font-extrabold mt-1">
            25.9% Compliance Tags
          </div>
          <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
            Late-2026 hiring data (<em>Finjobsly</em> Oct 2026; <em>Find Web3</em> Dec 2026) shows
            compliance appearing in <strong>25.9%</strong> of fintech job postings and remote Web3
            compliance paying a <strong>USD 162,000/yr median</strong> amid EU MiCA &amp; U.S.
            GENIUS Act bottlenecks.
          </p>
        </div>

        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className="text-[11px] font-bold uppercase text-[#10B981]">
            EU Whitelist + 10% Flat PIT
          </span>
          <div className="ansanm-heading text-2xl font-extrabold mt-1">
            Oct 9, 2026 Green Tier
          </div>
          <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
            Council of the EU confirmed Dominica has zero pending tax commitments—so European
            MiCA clients face <strong>zero EU tax-haven withholding</strong> while residents
            pay a <strong>10% flat PIT</strong> from Jan 1, 2027.
          </p>
        </div>

        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className="text-[11px] font-bold uppercase text-[#8B7FFF]">
            Eco-Hospitality Synergy
          </span>
          <div className="ansanm-heading text-2xl font-extrabold mt-1">
            Long-Stay Team Leads
          </div>
          <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
            Relocating 3–10 North American & European Squad Leads supplies senior local
            mentorship for Mahaut youth while generating year-round residential & boutique
            hospitality demand.
          </p>
        </div>
      </div>

      {/* Interactive Foreign Mentor Tax & Immigration Simulator */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <div>
            <span className="text-[11px] font-bold uppercase text-[#FF8E72]">
              Legal & Tax Reality Check • "Taxable Only in Dominica?"
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              2027 10% Flat-Tax & Foreign Mentor Relocation Simulator
            </h3>
          </div>

          {/* Visa Door Switch */}
          <div
            className={`inline-flex rounded-2xl p-1 border text-xs font-bold ${
              isDark ? 'bg-[#1A1A2E] border-[#373755]' : 'bg-[#F1F5F9] border-[#CBD5E1]'
            }`}
          >
            <button
              onClick={() => setVisaMode('WORK_PERMIT')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                visaMode === 'WORK_PERMIT' ? 'ansanm-grad-bg text-white' : ''
              }`}
            >
              Door 1: Specialist Work Permit (~USD 295/yr)
            </button>
            <button
              onClick={() => setVisaMode('WIN_VISA')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                visaMode === 'WIN_VISA' ? 'ansanm-grad-bg text-white' : ''
              }`}
            >
              Door 2: WIN 18-Mo Sabbatical
            </button>
          </div>
        </div>

        {visaMode === 'WIN_VISA' ? (
          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <h4 className="ansanm-heading font-bold text-base text-[#FF8E72]">
              Door 2: Work in Nature (WIN) 18-Month Extended Stay Visa — Best for Visiting
              Sabbatical Mentors
            </h4>
            <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${textSecondary}`}>
              WIN (USD 800 single / USD 1,200 family) grants a{' '}
              <strong>100% Dominica income tax waiver on foreign-source remote income</strong>,
              making it ideal for senior diaspora or NA/EU fintech executives taking a 3-to-18
              month sabbatical on their existing overseas salary while mentoring Mahaut youth
              pro bono. <strong>Crucial legal boundary:</strong> WIN holders cannot draw local
              Dominican payroll and rarely qualify to exit home-country tax residency on a
              temporary nomad visa alone. For full-time Hub Team Leads seeking{' '}
              <strong>10% Dominica-only taxation</strong>, switch to{' '}
              <strong>Door 1 (Specialist Annual Work Permit)</strong>.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Origin Selector */}
            <div className="flex flex-wrap gap-2">
              {Object.entries(TAX_JURISDICTIONS).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => setSelectedJurisdiction(key)}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all ${
                    selectedJurisdiction === key
                      ? 'ansanm-grad-bg text-white border-transparent shadow'
                      : isDark
                      ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1]'
                      : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Compensation Slider */}
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span>Annual Hub Lead / Builder Compensation</span>
                <span className="text-[#FF8E72]">
                  {formatMoney(mentorCompUsd, currencyMode)}
                </span>
              </div>
              <input
                type="range"
                min={24000}
                max={220000}
                step={2000}
                value={mentorCompUsd}
                onChange={(e) => setMentorCompUsd(Number(e.target.value))}
                className="w-full accent-[#FF8E72] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
                  <div className="text-[11px] font-bold uppercase text-[#10B981]">
                    Verdict: {taxSim.jur.canBeDominicaOnly}
                  </div>
                  <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                    <strong>Required Legal Step:</strong> {taxSim.jur.mechanism}
                  </p>
                  <p className={`text-xs mt-1.5 leading-relaxed ${textMuted}`}>
                    <strong>Advisor Guardrail:</strong> {taxSim.jur.caveat}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
                    <div className={`text-[11px] ${textMuted}`}>Dominica 10% PIT + SS</div>
                    <div className="ansanm-heading font-extrabold text-base mt-1">
                      {formatMoney(
                        taxSim.domPitUsd + taxSim.domSocSecUsd,
                        currencyMode === 'XCD' ? 'XCD' : 'USD',
                        true
                      )}
                    </div>
                  </div>

                  <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
                    <div className={`text-[11px] ${textMuted}`}>All-In Effective Rate</div>
                    <div className="ansanm-heading font-extrabold text-base mt-1 text-[#10B981]">
                      {taxSim.effectiveRate.toFixed(1)}%
                    </div>
                  </div>

                  <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
                    <div className={`text-[11px] ${textMuted}`}>Annual Net Tax Saved</div>
                    <div className="ansanm-heading font-extrabold text-base mt-1 text-[#FF8E72]">
                      +{formatMoney(
                        taxSim.annualSavings,
                        currencyMode === 'XCD' ? 'XCD' : 'USD',
                        true
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={taxSim.chartData}
                    margin={{ top: 10, right: 16, left: 8, bottom: 8 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={isDark ? '#2D2D4A' : '#E2E8F0'}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: isDark ? '#E2E8F0' : '#334155', fontSize: 11 }}
                    />
                    <YAxis
                      tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 11 }}
                    />
                    <Tooltip
                      formatter={(val) => [formatMoney(val, currencyMode), 'Annual Tax']}
                      contentStyle={{
                        backgroundColor: isDark ? '#1A1A2E' : '#FFFFFF',
                        borderColor: isDark ? '#373755' : '#CBD5E1',
                        borderRadius: '12px',
                        fontSize: '12px'
                      }}
                    />
                    <Bar dataKey="amount" radius={[10, 10, 0, 0]}>
                      {taxSim.chartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
