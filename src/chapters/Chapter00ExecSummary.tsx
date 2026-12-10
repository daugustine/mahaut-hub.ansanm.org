import { ArrowRight } from 'lucide-react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerPill } from '../components/logos/PartnerMarks';
import { formatMoney } from '../utils/currency';

export function Chapter00ExecSummary({
  isDark,
  elevatedSurface,
  textMuted,
  currencyMode,
  phase1Budget,
  includeIdealModule,
  setIncludeIdealModule,
  goToChapter,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';

  return withGlossaryTerms(
    <div className="space-y-7">
      <div
        className={`rounded-3xl border p-6 sm:p-9 relative overflow-hidden ${
          isDark
            ? 'bg-[#15182C]/92 border-[#2A2E4D] shadow-lg'
            : 'bg-white border-[#E2E8F0] shadow-[0_2px_14px_rgba(15,23,42,0.04)]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.09em] ${accentIndigo}`}>
              Executive Snapshot • Phase 1 Key Metrics
            </div>
            <h2 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              90-Day Mahaut Pilot at a Glance
            </h2>
          </div>
          <button
            type="button"
            aria-pressed={includeIdealModule}
            onClick={() => setIncludeIdealModule(!includeIdealModule)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
              includeIdealModule
                ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                : isDark
                ? 'bg-[#101324] text-[#CBD5E1] border-[#2A2E4D] hover:border-[#8B7FFF]'
                : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:border-[#5B4BCC]'
            }`}
          >
            {includeIdealModule ? 'Optional +USD 25k Module: ON' : 'Optional +USD 25k Module: OFF'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="dossier-kpi-card dossier-kpi-card--coral p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              {includeIdealModule ? 'Ideal Full Net Ask' : 'Lean Core Net Ask'}
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              {includeIdealModule
                ? `${formatMoney(phase1Budget.totalGross, currencyMode, true)} gross ceiling (incl. optional +USD 25k capacity module) minus ${formatMoney(phase1Budget.clientOffset, currencyMode, true)} in pre-signed client revenue.`
                : `${formatMoney(phase1Budget.coreGross, currencyMode, true)} core ceiling minus ${formatMoney(phase1Budget.clientOffset, currencyMode, true)} locked client revenue (optional +${formatMoney(25000, currencyMode, true)} module available).`}
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--emerald p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentEmerald}`}>
              Early Mahaut Wins (90 Days)
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              8–10 Youth • 5 Clients
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              3 independent Mahaut SMEs on 2-step co-pays + 2 Payment-Ops &amp; RegTech export sprints.
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--magenta p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentMagenta}`}>
              2027 Dominica Tax &amp; Skills Edge
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              10% Flat PIT • 1:3 Understudy
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              Effective Jan 1, 2027 (&gt;XCD 30k) + Oct 2026 EU Whitelist + mandatory local skill transfer.
            </p>
          </div>

          <div className="dossier-kpi-card dossier-kpi-card--indigo p-5 sm:p-6">
            <div className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentIndigo}`}>
              Export Cross-Subsidy Engine
            </div>
            <div className="ansanm-heading text-2xl sm:text-[1.65rem] font-extrabold mt-1.5">
              53.3% Squads Margin
            </div>
            <p className={`text-sm leading-relaxed mt-2 ${textMuted}`}>
              USD 75/hr international Payment-Ops &amp; RegTech pods keep local Dominican SME kits affordable.
            </p>
          </div>
        </div>

        {/* Clean Two-Row Partner Summary (Core/Launch Coalition vs. Chamber/Talent Allies) */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-[#2A2E4D] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs font-extrabold uppercase tracking-[0.08em] ${textMuted}`}>
              Verified Ecosystem Backbone • Two Clear Layers
            </span>
            <button
              type="button"
              onClick={() => goToChapter('coalition-eso-deals')}
              className={`text-sm font-bold hover:underline inline-flex items-center gap-1.5 ${accentCoral}`}
            >
              See Full Partner Roles <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <div className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${accentIndigo}`}>
              Layer 1 • Core Anchors, Committed Regional Launch Campaign &amp; Free CARIBEquity ESO
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <PartnerPill partnerKey="DX_ALLIANCE" height={26} />
              <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
                <CdfaLogo variant="secondary" isDark={false} size={24} />
              </div>
              <PartnerPill partnerKey="CEDA" height={26} />
              <PartnerPill partnerKey="IDB" height={26} />
              <PartnerPill partnerKey="CTU" height={26} />
              <PartnerPill partnerKey="CLOUD_CARIB" height={26} />
              <PartnerPill partnerKey="UWI" height={26} />
              <PartnerPill partnerKey="ORBTRONICS" height={24} />
            </div>
          </div>

          <div className={`rounded-2xl p-5 border ${elevatedSurface}`}>
            <div className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${accentEmerald}`}>
              Layer 2 • Chamber Demand (Inside-Out), Local Graduate Pipeline &amp; Regional Mobility
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <PartnerPill partnerKey="DSC" height={26} />
              <PartnerPill partnerKey="DAIC" height={26} />
              <PartnerPill partnerKey="BCCI" height={26} />
              <PartnerPill partnerKey="CCAC" height={26} />
              <PartnerPill partnerKey="FIX27" height={26} />
              <PartnerPill partnerKey="OECS" height={24} />
              <PartnerPill partnerKey="CARICOM" height={26} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
