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
  goToChapter,
}) {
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
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10B981]">
              <CheckCircle2 className="w-4 h-4" />
              Focused Mandate • Zero "Boiling the Ocean"
            </div>
            <h2 className="ansanm-heading text-xl sm:text-2xl font-extrabold">
              Start Small in Mahaut. Help Local Businesses Transact. Unlock Global USD
              Earnings Through Our Diaspora & Fintech Allies.
            </h2>
            <p className={`text-sm leading-relaxed ${textSecondary}`}>
              Ahead of Dominica’s <strong>2029/2030 Post-CBI fiscal transition</strong> (with
              non-tax revenue representing <strong>54.1%</strong> of FY 2026/27 projected recurrent
              revenue and public debt at <strong>99.5% of GDP</strong>), young people in Mahaut and
              businesses across Dominica do not need another theoretical classroom lecture or a
              sprawling regional bureaucracy. We propose <strong>one tight, independently
              audited 90-day pilot in Mahaut</strong> for <strong>8–10 local youth</strong> and{' '}
              <strong>5 pre-committed paying clients</strong>—unlocking national scale and
              regional allyship <em>only after</em> local results are verified on paper.
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-center p-4 rounded-2xl border border-dashed border-[#8B7FFF]/40 bg-[#5B4BCC]/10">
            <AnsanmLogo variant="stacked-org" isDark={isDark} size={62} />
          </div>
        </div>

        {/* 4 Top-Line KPI Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="text-[11px] font-bold uppercase text-[#FF8E72]">
              Phase 1 Core Net Ask
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              {formatMoney(20000, currencyMode)}
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              {formatMoney(28000, currencyMode, true)} gross minus{' '}
              {formatMoney(8000, currencyMode, true)} locked client revenue
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="text-[11px] font-bold uppercase text-[#10B981]">
              Early Mahaut Wins (90 Days)
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              8–10 Youth • 5 Clients
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              3 Mahaut/Dominica MSMEs + 2 Diaspora/Fintech export sprints
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="text-[11px] font-bold uppercase text-[#C955A5]">
              2027 Dominica Tax Edge
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              10% Flat Income Tax
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              Effective Jan 1, 2027 (&gt;XCD 30k) + Oct 2026 EU Green-List status
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${elevatedSurface}`}>
            <div className="text-[11px] font-bold uppercase text-[#8B7FFF]">
              Export Cross-Subsidy
            </div>
            <div className="ansanm-heading text-xl font-extrabold mt-1">
              53.3% Squads Margin
            </div>
            <div className={`text-xs mt-1 ${textMuted}`}>
              USD 75/hr export pods keep local Dominican SME pricing affordable
            </div>
          </div>
        </div>

        {/* Official Ecosystem, Launch Coalition & Chamber Allies Logo Strip */}
        <div className="mt-6 pt-5 border-t border-current/10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${textMuted}`}>
              Institutional Launch Coalition, Local Talent & Private-Sector Demand Allies
            </span>
            <button
              onClick={() => goToChapter('coalition-eso-deals')}
              className="text-xs font-bold text-[#FF8E72] hover:underline inline-flex items-center gap-1"
            >
              See Partner Roles <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <PartnerPill partnerKey="DX_ALLIANCE" height={26} />
            <PartnerPill partnerKey="CEDA" height={26} />
            <PartnerPill partnerKey="IDB" height={26} />
            <PartnerPill partnerKey="CTU" height={26} />
            <PartnerPill partnerKey="CLOUD_CARIB" height={26} />
            <PartnerPill partnerKey="UWI" height={26} />
            <PartnerPill partnerKey="ORBTRONICS" height={24} />
            <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] shadow-xs">
              <CdfaLogo variant="secondary" isDark={false} size={26} />
            </div>
            <PartnerPill partnerKey="FIX27" height={26} />
            <PartnerPill partnerKey="DAIC" height={26} />
            <PartnerPill partnerKey="BCCI" height={26} />
            <PartnerPill partnerKey="CCAC" height={26} />
            <PartnerPill partnerKey="DSC" height={26} />
            <PartnerPill partnerKey="CARICOM" height={26} />
          </div>

          {/* Explicit Dual-Engine Partner Callout (Launch Backbone vs. Warm Deal-Flow BSOs) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 text-xs">
            <div className={`rounded-xl p-3 border ${elevatedSurface}`}>
              <span className="font-bold text-[#8B7FFF] block mb-0.5">
                Launch Campaign & ESO Backbone:
              </span>
              <span className={textSecondary}>
                CEDA, IDB / CARIBEquity, CTU, Cloud Carib & UWI (MOU renewal Q1 2027) +
                Orbtronics free <em>LaunchPad, RocketShip & MoonShot</em> tracks + DSC,
                OECS CARDTP & ECCB camps.
              </span>
            </div>
            <div className={`rounded-xl p-3 border ${elevatedSurface}`}>
              <span className="font-bold text-[#10B981] block mb-0.5">
                Warm Demand & Deal-Flow Channels (Inside-Out):
              </span>
              <span className={textSecondary}>
                Mahaut SMEs & Shop DM Pay &rarr; DAIC (Dominica Chamber) & GEMS supply chain
                &rarr; <strong>CCAC (Canada)</strong> & DRA &rarr; <strong>BCCI (Barbados)</strong>,
                CDFA & FiX27 Lounge &rarr; NA & EU Fintech/Web3 buyers.
              </span>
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
            onClick={() => goToChapter('phases-dates-budget')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF8E72] hover:underline"
          >
            Inspect Full Calendar & Budget <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              tag: 'Phase 0 • Jan–Feb 2027',
              title: 'Demand Lock & FiX27',
              desc: 'Sign 5 paying Cohort 1 clients, renew UWI MOU, launch CEDA/IDB/CTU/Cloud Carib campaign & host CDFA–Ansanm Lounge at FiX27 (Jan 27–29).'
            },
            {
              tag: 'Phase 1 • Mar–May 2027',
              title: '90-Day Mahaut Pilot',
              desc: 'Mahaut Listening Clinics, Independent 3-Person Panel selects 8–10 youth, dual Builder + SME training, 5 live go-lives & June 1–15 Audit.'
            },
            {
              tag: 'Phase 2 • Jun–Dec 2027',
              title: 'Dominica & Diaspora Scale',
              desc: 'Cohort 2 island-wide (12–16 youth), DAIC/BCCI/CCAC deal pipelines, Orbtronics RocketShip, ACAMS/PCI-DSS credentials & relocating 10%-tax leads.'
            },
            {
              tag: 'Phase 3 • 2028+',
              title: 'Regional Allyship Moat',
              desc: 'Orbtronics MoonShot, conditional St. Lucia node, Sovereign Matrix B2G deployments, 24-mo Managing Director handoff & green compute.'
            }
          ].map((p, idx) => (
            <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <span className="text-[11px] font-bold text-[#FF8E72] uppercase">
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
          Designed for rational scrutiny by Mr. Nassief, constituency leadership, and
          financial/legal reviewers.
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
                'CEDA, IDB, CTU, Cloud Carib & UWI launch campaign + free Orbtronics LaunchPad/RocketShip/MoonShot tracks + deals from Mahaut to DAIC, CCAC, BCCI & FiX27.',
              cta: 'Explore Partners & Deal Circles'
            },
            {
              id: 'dual-curriculum',
              num: '03',
              title: 'Dual Curriculum for Youth Builders & MSME Clients',
              summary:
                'Why software fails without owner readiness: view synchronized 12-week tracks for Mahaut youth builders AND local business owners.',
              cta: 'Review Both Curricula'
            },
            {
              id: 'phases-dates-budget',
              num: '04',
              title: 'Aligned Dates, Budget & Optional FiX27 Lounge',
              summary:
                'USD 28k gross / USD 20k net core pilot + optional USD 5k venue stay for Dennis & Galina Chernyshova (6ix.studio) with CDFA at FiX27.',
              cta: 'Toggle Budget & Dates'
            },
            {
              id: 'fintech-tax-mentors',
              num: '05',
              title: 'Web3 Fintech Arbitrage & 10% Flat-Tax Relocation',
              summary:
                'EU MiCA & U.S. GENIUS Act talent gaps + verified immigration/tax simulator for UK, Canadian, EU, and U.S. senior mentors moving to Dominica.',
              cta: 'Run 10% Tax Simulator'
            },
            {
              id: 'unit-economics',
              num: '06',
              title: 'Unit Economics Lab & Governance Covenant',
              summary:
                'Stress-test utilization (45%–85%), break-even (~USD 21,940/mo), conflict-of-interest guardrails, and the Independent Day-90 Audit.',
              cta: 'Stress-Test Unit Economics'
            }
          ].map((card) => (
            <button
              key={card.id}
              onClick={() => goToChapter(card.id)}
              className={`group text-left rounded-2xl p-5 border transition-all flex flex-col justify-between hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-[#1A1A2E]/90 border-[#373755] hover:border-[#FF8E72]'
                  : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#5B4BCC]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#5B4BCC]/20 text-[#8B7FFF]">
                    Chapter {card.num}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#FF8E72] group-hover:translate-x-1 transition-transform" />
                </div>
                <h4 className="ansanm-heading font-bold text-base leading-snug">
                  {card.title}
                </h4>
                <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
                  {card.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-dashed border-current/15 text-xs font-bold text-[#FF8E72] inline-flex items-center gap-1">
                {card.cta} <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
