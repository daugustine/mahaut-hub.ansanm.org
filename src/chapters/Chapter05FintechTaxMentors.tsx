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
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';

  return (
    <div className="space-y-6">
      {/* Market Validation Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
            Fintech Payment-Ops &amp; RegTech Demand
          </span>
          <div className="ansanm-heading text-2xl font-extrabold mt-1">
            25.9% Compliance Tags
          </div>
          <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
            Late-2026 hiring data (<em>Finjobsly</em> Oct 2026; <em>Find Web3</em> Dec 2026) shows
            compliance appearing in <strong>25.9%</strong> of fintech job postings (behind payments
            at 47%) and regulated digital-asset compliance paying a{' '}
            <strong>USD 162,000/yr median</strong> amid EU MiCA &amp; U.S. GENIUS Act bottlenecks.
          </p>
        </div>

        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
            EU Whitelist + 10% Flat PIT
          </span>
          <div className="ansanm-heading text-2xl font-extrabold mt-1">
            Oct 9, 2026 Green Tier
          </div>
          <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
            Council of the EU confirmed Dominica has zero pending tax commitments—so European
            enterprise &amp; MiCA clients face <strong>zero EU tax-haven withholding</strong> while
            residents pay a <strong>10% flat PIT</strong> from Jan 1, 2027.
          </p>
        </div>

        <div className={`rounded-3xl border p-5 ${cardSurface}`}>
          <span className={`text-[11px] font-bold uppercase ${accentIndigo}`}>
            Mandatory Local Skill Transfer
          </span>
          <div className="ansanm-heading text-2xl font-extrabold mt-1">
            1:3 Understudy Mandate
          </div>
          <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
            Every foreign Specialist Work Permit sponsored by Ansanm requires a formal{' '}
            <strong>1:3 Dominican Youth Understudy Plan</strong> graduating local Pod Leads within
            18–24 months while boosting year-round eco-hospitality stays.
          </p>
        </div>
      </div>

      {/* Interactive Foreign Mentor Tax & Immigration Simulator */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
              Phase 2 Skills-Transfer &amp; 2027 10% Flat-Tax Talent Magnet
            </span>
            <h3 className="ansanm-heading text-xl font-extrabold mt-0.5">
              2027 10% Flat-Tax &amp; Understudy Mentor Relocation Simulator
            </h3>
          </div>

          {/* Visa Door Switch */}
          <div
            role="group"
            aria-label="Relocation pathway"
            className={`inline-flex rounded-2xl p-1 border text-xs font-bold ${
              isDark ? 'bg-[#1A1A2E] border-[#373755]' : 'bg-[#F1F5F9] border-[#CBD5E1]'
            }`}
          >
            <button
              type="button"
              aria-pressed={visaMode === 'WORK_PERMIT'}
              onClick={() => setVisaMode('WORK_PERMIT')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                visaMode === 'WORK_PERMIT' ? 'bg-[#5B4BCC] text-white shadow-xs' : ''
              }`}
            >
              Door 1: Specialist Work Permit (~USD 295/yr)
            </button>
            <button
              type="button"
              aria-pressed={visaMode === 'WIN_VISA'}
              onClick={() => setVisaMode('WIN_VISA')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                visaMode === 'WIN_VISA' ? 'bg-[#5B4BCC] text-white shadow-xs' : ''
              }`}
            >
              Door 2: WIN 18-Mo Sabbatical
            </button>
          </div>
        </div>

        {/* Non-Negotiable 1:3 Understudy Policy Badge */}
        <div
          className={`rounded-2xl p-3.5 border mb-5 text-xs ${
            isDark
              ? 'bg-[#1A1A2E] border-[#10B981]/40 text-[#E2E8F0]'
              : 'bg-[#ECFDF5] border-[#10B981] text-[#0F172A]'
          }`}
        >
          <strong className={accentEmerald}>Non-Negotiable Hub Policy:</strong> Every Specialist
          Work Permit sponsored by the Ansanm Hub carries a contractual{' '}
          <strong>1:3 Dominican Youth Understudy Plan</strong>—ensuring relocating North American
          and European Team Leads directly train local Dominican engineers and compliance analysts
          into senior Pod Lead roles within 18–24 months.
        </div>

        {visaMode === 'WIN_VISA' ? (
          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <h4 className={`ansanm-heading font-bold text-base ${accentCoral}`}>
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
            <div className="flex flex-wrap gap-2" role="group" aria-label="Team lead origin jurisdiction">
              {Object.entries(TAX_JURISDICTIONS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selectedJurisdiction === key}
                  onClick={() => setSelectedJurisdiction(key)}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all ${
                    selectedJurisdiction === key
                      ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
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
                <span className={accentCoral}>
                  {formatMoney(mentorCompUsd, currencyMode)}
                </span>
              </div>
              <input
                type="range"
                aria-label="Annual compensation in USD"
                min={24000}
                max={220000}
                step={2000}
                value={mentorCompUsd}
                onChange={(e) => setMentorCompUsd(Number(e.target.value))}
                className="w-full accent-[#5B4BCC] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
                  <div className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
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
                    <div className={`ansanm-heading font-extrabold text-base mt-1 ${accentEmerald}`}>
                      {taxSim.effectiveRate.toFixed(1)}%
                    </div>
                  </div>

                  <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
                    <div className={`text-[11px] ${textMuted}`}>Annual Net Tax Saved</div>
                    <div className={`ansanm-heading font-extrabold text-base mt-1 ${accentCoral}`}>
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
