import React from 'react';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { AnsanmLogo } from '../components/logos/AnsanmLogo';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerPill } from '../components/logos/PartnerMarks';
import { formatMoney } from '../utils/currency';

export function Chapter00ExecSummary({
  isDark,
  cardSurface,
  elevatedSurface,
  textSecondary,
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

  return (
    <div className="space-y-6">
      {/* Primary Headline Banner: Anti-Boiling-the-Ocean Framing */}
      <div
        className={`rounded-3xl border p-6 sm:p-7 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-[#1A1A2E] via-[#1E1E36] to-[#23233E] border-[#4A4A6A]'
            : 'bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF2FF] border-[#CBD5E1]'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${accentEmerald}`}>
              <CheckCircle2 className="w-4 h-4" />
              Focused Mandate • Zero "Boiling the Ocean"
            </div>
            <h2 className="ansanm-heading text-xl sm:text-2xl font-extrabold">
              Start Small in Mahaut. Help Local Businesses Transact. Unlock Global USD
              Earnings Through Fintech Payment-Ops, RegTech &amp; Diaspora Allies.
            </h2>
            <p className={`text-sm leading-relaxed ${textSecondary}`}>
              Ahead of Dominica’s <strong>2029/2030 Post-CBI fiscal transition</strong> (with
              non-tax revenue representing <strong>54.1%</strong> of FY 2026/27 projected recurrent
              revenue and public debt at <strong>99.5% of GDP</strong>), young people in Mahaut and
              businesses across Dominica do not need another theoretical classroom lecture or a
              sprawling regional bureaucracy. We propose <strong>one tight, independently
              audited 90-day pilot in Mahaut</strong> for <strong>8–10 local youth</strong> and{' '}
              <strong>5 pre-committed paying clients</strong>—supervised in person on-island and
              unlocking national scale <em>only after</em> local results are verified on paper.
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-center p-4 rounded-2xl border border-dashed border-[#8B7FFF]/40 bg-[#5B4BCC]/10">
            <AnsanmLogo variant="stacked-org" isDark={isDark} size={62} />
          </div>
        </div>

        {/* 4 Top-Line KPI Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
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

      {/* 4-Step Anti-"Boiling the Ocean" Phase Strip */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="ansanm-heading text-lg font-extrabold">
              How We Keep Execution Simple: Four Strictly Gated Phases
            </h3>
            <p className={`text-xs ${textMuted}`}>
              Evaluators only underwrite Phase 1 today; Phases 2 and 3 must earn their way
              forward via audited results.
            </p>
          </div>
          <button
            type="button"
            onClick={() => goToChapter('phases-dates-budget')}
            className={`inline-flex items-center gap-1.5 text-xs font-bold hover:underline ${accentCoral}`}
          >
            Inspect Full Calendar &amp; Budget <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              tag: 'Phase 0 • Jan 5 – Mar 14, 2027',
              title: 'Demand Lock & Self-Funded FiX27',
              desc: 'Lock 5 paying Cohort 1 clients (incl. 2-Step SME Charter Co-Pays), seat Resident Floor Lead & Independent Panel, and host self-funded FiX27 Lounge.'
            },
            {
              tag: 'Phase 1 • Mar 15 – Jun 15, 2027',
              title: '90-Day Mahaut Pilot',
              desc: 'Mahaut Listening Clinics, 8–10 youth (with upland commute/meal buffer), Playbook 1 & 2 builds, 5 go-lives, funded 60-day warranty & Jun 16–30 Audit.'
            },
            {
              tag: 'Phase 2 • Jul – Dec 2027',
              title: 'Dominica & Diaspora Scale',
              desc: 'Cohort 2 island-wide (12–16 youth), DAIC/BCCI/CCAC pipelines, Orbtronics RocketShip, ACAMS/PCI-DSS certs & 1:3 understudy 10%-tax leads.'
            },
            {
              tag: 'Phase 3 • 2028+',
              title: 'Regional Allyship Moat',
              desc: 'Orbtronics MoonShot, conditional St. Lucia node, Sovereign Matrix B2G deployments, 24-mo Managing Director handoff & green compute.'
            }
          ].map((p, idx) => (
            <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
                {p.tag}
              </span>
              <h4 className="ansanm-heading font-bold text-base mt-1">{p.title}</h4>
              <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Linked Executive Map of the Entire Dossier */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <h3 className="ansanm-heading text-lg font-extrabold mb-1">
          Interactive Dossier Map — Click Any Pillar to Dive Deeper
        </h3>
        <p className={`text-xs mb-5 ${textMuted}`}>
          Designed for rigorous due diligence by prospective strategic, philanthropic,
          private-sector, institutional, and constituency partners.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              id: 'msme-remote-balance',
              num: '01',
              title: 'Balancing Remote USD Squads with Local MSMEs',
              summary:
                'CEDA’s 759 assessments show Processes at 4.68/100 and 80% lacking digital payments. See how USD 75/hr export Squads subsidize XCD 2,700 local SME upgrades.',
              cta: 'Open Balance Analysis & Slider'
            },
            {
              id: 'coalition-eso-deals',
              num: '02',
              title: 'Launch Coalition, Orbtronics ESO & 5 Deal Circles',
              summary:
                'CEDA, IDB, CTU, Cloud Carib & UWI launch campaign + free Orbtronics tracks + 2-Step Charter Co-Pays, arm’s-length sponsor firewall & collapsible 34-org audit.',
              cta: 'Explore Partners & Deal Circles'
            },
            {
              id: 'dual-curriculum',
              num: '03',
              title: 'Dual Curriculum & On-Island Floor Supervision',
              summary:
                'Synchronized 12-week Builder + MSME Owner tracks focused on two repeatable high-ROI playbooks under a Resident Senior Technical Floor Lead.',
              cta: 'Review Both Curricula'
            },
            {
              id: 'phases-dates-budget',
              num: '04',
              title: 'Two-Tier On-Island Budget & Post-Election Calendar',
              summary:
                'USD 20k net Lean Core pilot + optional +USD 25k Ideal Module (founder support at USD 125/hr Architect parity, curriculum dev & contingency; FiX27 self-funded).',
              cta: 'Inspect Two-Tier Budget & Dates'
            },
            {
              id: 'fintech-tax-mentors',
              num: '05',
              title: 'Fintech Payment-Ops, RegTech & 1:3 Understudy Magnet',
              summary:
                'Bank-friendly Payment-Ops & RegTech compliance demand + verified 10% flat-tax relocation simulator paired with a mandatory 1:3 local understudy ratio.',
              cta: 'Run 10% Tax & Understudy Simulator'
            },
            {
              id: 'unit-economics',
              num: '06',
              title: 'Unit Economics Lab & Governance Covenant',
              summary:
                'Stress-test utilization (45%–85%), ~USD 21,940/mo break-even, pure market-earned Day-90 KPIs, and the Independent Audit.',
              cta: 'Stress-Test Unit Economics'
            }
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => goToChapter(card.id)}
              className={`group text-left rounded-2xl p-5 border transition-all flex flex-col justify-between hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-[#1A1A2E]/90 border-[#373755] hover:border-[#FF8E72]'
                  : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#5B4BCC]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#5B4BCC]/15 ${accentIndigo}`}>
                    Chapter {card.num}
                  </span>
                  <ChevronRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${accentCoral}`} />
                </div>
                <h4 className="ansanm-heading font-bold text-base leading-snug">
                  {card.title}
                </h4>
                <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
                  {card.summary}
                </p>
              </div>
              <div className={`mt-4 pt-3 border-t border-dashed border-current/15 text-xs font-bold inline-flex items-center gap-1 ${accentCoral}`}>
                {card.cta} <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
