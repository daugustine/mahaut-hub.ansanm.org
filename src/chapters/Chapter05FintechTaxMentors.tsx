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
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';

  return withGlossaryTerms(
    <div className="space-y-7">

      {/* Interactive Foreign Mentor Tax & Immigration Simulator */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Appendix C • Phase 2 Skills-Transfer &amp; Dominica’s 2027 10% Flat-Tax Talent Advantage
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              2027 10% Flat-Tax, Local Retention &amp; 1:3 Understudy Simulator
            </h3>
          </div>

          {/* Visa Door Switch */}
          <div
            role="group"
            aria-label="Relocation pathway"
            className={`inline-flex flex-wrap rounded-2xl p-1.5 border text-xs font-bold self-start xl:self-auto ${
              isDark ? 'bg-[#101324] border-[#2A2E4D]' : 'bg-[#F8FAFC] border-[#CBD5E1]'
            }`}
          >
            <button
              type="button"
              aria-pressed={visaMode === 'WORK_PERMIT'}
              onClick={() => setVisaMode('WORK_PERMIT')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                visaMode === 'WORK_PERMIT' ? 'bg-[#5B4BCC] text-white shadow-xs' : ''
              }`}
            >
              Door 1: Specialist Work Permit (~USD 295/yr)
            </button>
            <button
              type="button"
              aria-pressed={visaMode === 'WIN_VISA'}
              onClick={() => setVisaMode('WIN_VISA')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                visaMode === 'WIN_VISA' ? 'bg-[#5B4BCC] text-white shadow-xs' : ''
              }`}
            >
              Door 2: WIN 18-Mo Sabbatical
            </button>
          </div>
        </div>

        {/* Non-Negotiable 1:3 Understudy Policy Badge */}
        <div className="dossier-item-card dossier-item-card--emerald mb-6 text-sm leading-[1.72]">
          <strong className={accentEmerald}>Non-Negotiable Hub Policy:</strong> Every Specialist
          Work Permit sponsored by the Ansanm Hub carries a contractual{' '}
          <strong>1:3 Dominican Youth Understudy Plan</strong>—ensuring relocating North American
          and European Team Leads directly train local Dominican engineers and compliance analysts
          into senior Pod Lead roles within 18–24 months.
        </div>

        {visaMode === 'WIN_VISA' ? (
          <div className="dossier-item-card dossier-item-card--coral">
            <h4 className={`ansanm-heading font-extrabold text-base sm:text-lg ${accentCoral}`}>
              Door 2: Work in Nature (WIN) 18-Month Extended Stay Visa — Best for Visiting
              Sabbatical Mentors
            </h4>
            <p className={`text-sm sm:text-[0.96rem] mt-2.5 leading-[1.76] ${textSecondary}`}>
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
          <div className="space-y-6">
            {/* Origin Selector */}
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Team lead origin jurisdiction">
              {Object.entries(TAX_JURISDICTIONS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selectedJurisdiction === key}
                  onClick={() => setSelectedJurisdiction(key)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                    selectedJurisdiction === key
                      ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                      : isDark
                      ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1] hover:border-[#8B7FFF]'
                      : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Compensation Slider */}
            <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
              <div className="flex justify-between text-sm font-bold mb-2.5">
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

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-center">
              <div className="xl:col-span-7 space-y-4">
                <div className="dossier-item-card dossier-item-card--indigo">
                  <div className={`text-xs font-extrabold uppercase tracking-wider ${accentEmerald}`}>
                    Verdict: {taxSim.jur.canBeDominicaOnly}
                  </div>
                  <p className={`text-sm mt-2 leading-[1.72] ${textSecondary}`}>
                    <strong>Required Legal Step:</strong> {taxSim.jur.mechanism}
                  </p>
                  <p className={`text-sm mt-2 leading-[1.72] ${textMuted}`}>
                    <strong>Advisor Guardrail:</strong> {taxSim.jur.caveat}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="dossier-kpi-card dossier-kpi-card--indigo">
                    <div className={`text-xs font-semibold ${textMuted}`}>Dominica 10% PIT + SS</div>
                    <div className="ansanm-heading font-extrabold text-xl mt-1.5">
                      {formatMoney(
                        taxSim.domPitUsd + taxSim.domSocSecUsd,
                        currencyMode === 'XCD' ? 'XCD' : 'USD',
                        true
                      )}
                    </div>
                  </div>

                  <div className="dossier-kpi-card dossier-kpi-card--emerald">
                    <div className={`text-xs font-semibold ${textMuted}`}>All-In Effective Rate</div>
                    <div className={`ansanm-heading font-extrabold text-xl mt-1.5 ${accentEmerald}`}>
                      {taxSim.effectiveRate.toFixed(1)}%
                    </div>
                  </div>

                  <div className="dossier-kpi-card dossier-kpi-card--coral">
                    <div className={`text-xs font-semibold ${textMuted}`}>Annual Net Tax Saved</div>
                    <div className={`ansanm-heading font-extrabold text-xl mt-1.5 ${accentCoral}`}>
                      +{formatMoney(
                        taxSim.annualSavings,
                        currencyMode === 'XCD' ? 'XCD' : 'USD',
                        true
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="xl:col-span-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={taxSim.chartData}
                    margin={{ top: 10, right: 16, left: 8, bottom: 8 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={isDark ? '#2A2E4D' : '#E2E8F0'}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: isDark ? '#E2E8F0' : '#1E293B', fontSize: 12 }}
                    />
                    <YAxis
                      tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                    />
                    <Tooltip
                      formatter={(val) => [formatMoney(val, currencyMode), 'Annual Tax']}
                      contentStyle={{
                        backgroundColor: isDark ? '#14182E' : '#FFFFFF',
                        borderColor: isDark ? '#373755' : '#CBD5E1',
                        borderRadius: '12px',
                        fontSize: '13px'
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
