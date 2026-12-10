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
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const accentMagenta = isDark ? 'text-[#E879C0]' : 'text-[#9D174D]';

  return withGlossaryTerms(
    <div className="space-y-6">
      <div
        className={`rounded-3xl border p-6 sm:p-7 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-[#1A1A2E] via-[#1E1E36] to-[#23233E] border-[#4A4A6A]'
            : 'bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF2FF] border-[#CBD5E1]'
        }`}
      >

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="flex items-center justify-between gap-1.5">
              <div className={`text-[11px] font-bold uppercase ${accentCoral}`}>
                {includeIdealModule ? 'Ideal Full Net Ask' : 'Lean Core Net Ask'}
                  </div>
              <button
                type="button"
                aria-pressed={includeIdealModule}
                onClick={() => setIncludeIdealModule(!includeIdealModule)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-all ${
                  includeIdealModule
                    ? 'bg-[#5B4BCC] text-white border-[#5B4BCC]'
                    : isDark
                    ? 'bg-[#1E1E36] text-[#CBD5E1] border-[#373755] hover:border-[#8B7FFF]'
                    : 'bg-white text-[#334155] border-[#CBD5E1] hover:border-[#5B4BCC]'
                }`}
              >
                {includeIdealModule ? '+USD 25k ON' : '+USD 25k Opt.'}
              </button>
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              {formatMoney(phase1Budget.totalNet, currencyMode)}
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              {includeIdealModule
                ? `${formatMoney(phase1Budget.totalGross, currencyMode, true)} gross (incl. optional +USD 25k founder/curriculum/contingency) minus ${formatMoney(phase1Budget.clientOffset, currencyMode, true)} locked revenue`
                : `${formatMoney(phase1Budget.coreGross, currencyMode, true)} core cap minus ${formatMoney(phase1Budget.clientOffset, currencyMode, true)} locked revenue (optional +${formatMoney(25000, currencyMode, true)} ideal module)`}
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
              Early Mahaut Wins (90 Days)
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              8–10 Youth • 5 Clients
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              3 independent Mahaut SMEs + 2 Payment-Ops/RegTech export sprints
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-[11px] font-bold uppercase ${accentMagenta}`}>
              2027 Dominica Tax &amp; Skills Edge
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              10% Flat PIT • 1:3 Understudy
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              Jan 1, 2027 (&gt;XCD 30k) + Oct 2026 EU Whitelist + local skill transfer
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className={`text-[11px] font-bold uppercase ${accentIndigo}`}>
              Export Cross-Subsidy
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              53.3% Squads Margin
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              USD 75/hr Payment-Ops &amp; RegTech pods keep local SME kits affordable
            </div>
          </div>
        </div>

        {/* Clean Two-Row Partner Summary (Core/Launch Coalition vs. Chamber/Talent Allies) */}
        <div className="mt-6 pt-5 border-t border-current/10 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${textMuted}`}>
              Verified Ecosystem Backbone (Organized into Two Clear Layers)
            </span>
            <button
              type="button"
              onClick={() => goToChapter('coalition-eso-deals')}
              className={`text-xs font-bold hover:underline inline-flex items-center gap-1 ${accentCoral}`}
            >
              See Partner Roles <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
            <div className={`text-[11px] font-bold mb-2 ${accentIndigo}`}>
              Row 1 • Core Anchors, Committed Regional Launch Campaign &amp; Free CARIBEquity ESO:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PartnerPill partnerKey="DX_ALLIANCE" height={24} />
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
                <CdfaLogo variant="secondary" isDark={false} size={22} />
              </div>
              <PartnerPill partnerKey="CEDA" height={24} />
              <PartnerPill partnerKey="IDB" height={24} />
              <PartnerPill partnerKey="CTU" height={24} />
              <PartnerPill partnerKey="CLOUD_CARIB" height={24} />
              <PartnerPill partnerKey="UWI" height={24} />
              <PartnerPill partnerKey="ORBTRONICS" height={22} />
            </div>
          </div>

          <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
            <div className={`text-[11px] font-bold mb-2 ${accentEmerald}`}>
              Row 2 • Chamber Demand (Inside-Out), Local Graduate Pipeline &amp; Regional Mobility:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PartnerPill partnerKey="DSC" height={24} />
              <PartnerPill partnerKey="DAIC" height={24} />
              <PartnerPill partnerKey="BCCI" height={24} />
              <PartnerPill partnerKey="CCAC" height={24} />
              <PartnerPill partnerKey="FIX27" height={24} />
              <PartnerPill partnerKey="OECS" height={22} />
              <PartnerPill partnerKey="CARICOM" height={24} />
            </div>
          </div>
        </div>
      </div>

</div>
  );
}
