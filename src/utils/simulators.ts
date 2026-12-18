import { XCD_PEG } from './currency';
import { TAX_JURISDICTIONS } from '../data/phasesAndTax';

// ============================================================================
// Interactive Financial, Phase 0 Discovery, Portfolio, Tax & Unit Economics
// Synchronized with Ansanm DXM & The Mahaut Experience (Dec 17, 2026 Dossier)
// ============================================================================

export interface Phase0DiscoveryModel {
  gregFeeUsd: number;
  dennisFeeUsd: number;
  fixedConsultingTotalUsd: number;
  cashConsultingFeesUsd: number;
  equityOrCreditConvertedUsd: number;
  cappedExpensesUsd: number;
  kickoffTrancheUsd: number;
  completionTrancheUsd: number;
  totalCashOutlayUsd: number;
  allInCeilingUsd: number;
  phase2ArchitectureCreditUsd: number;
}

export function calculatePhase0Discovery(
  convertDennisFeeToEquity = false,
  estimatedExpensesUsd = 4500
): Phase0DiscoveryModel {
  const gregFeeUsd = 6000; // USD 100/hr * 60 hrs fixed (Force Four Management)
  const dennisFeeUsd = 6000; // USD 100/hr * 60 hrs fixed (cash or Dynamic Equity / Phase 2 credit)
  const fixedConsultingTotalUsd = gregFeeUsd + dennisFeeUsd; // USD 12,000
  const cashConsultingFeesUsd = convertDennisFeeToEquity
    ? gregFeeUsd
    : fixedConsultingTotalUsd;
  const equityOrCreditConvertedUsd = convertDennisFeeToEquity ? dennisFeeUsd : 0;
  const cappedExpensesUsd = Math.max(0, Math.min(4500, Math.round(estimatedExpensesUsd)));
  const kickoffTrancheUsd = Math.round(cashConsultingFeesUsd * 0.5);
  const completionTrancheUsd =
    cashConsultingFeesUsd - kickoffTrancheUsd + cappedExpensesUsd;
  const totalCashOutlayUsd = cashConsultingFeesUsd + cappedExpensesUsd;
  const allInCeilingUsd = 16500; // USD 12,000 fixed fee + up to USD 4,500 capped receipted expenses
  const phase2ArchitectureCreditUsd = 3000; // 25% of USD 12,000 consulting fees if Phase 2 authorized within 60 days of Phase 1 audit

  return {
    gregFeeUsd,
    dennisFeeUsd,
    fixedConsultingTotalUsd,
    cashConsultingFeesUsd,
    equityOrCreditConvertedUsd,
    cappedExpensesUsd,
    kickoffTrancheUsd,
    completionTrancheUsd,
    totalCashOutlayUsd,
    allInCeilingUsd,
    phase2ArchitectureCreditUsd,
  };
}

export interface Phase1Budget {
  coreGross: number;
  idealModuleAddon: number;
  founderSupportCap: number;
  curriculumDevBudget: number;
  extraContingencyBudget: number;
  notionalHourlyRateUsd: number;
  clientOffset: number;
  totalGross: number;
  totalNet: number;
  leanNet: number;
  idealNet: number;
}

export function calculatePhase1Budget(includeIdealModule = false): Phase1Budget {
  const coreGross = 28000;
  const founderSupportCap = 10000;
  const curriculumDevBudget = 9000;
  const extraContingencyBudget = 6000;
  const idealModuleAmount =
    founderSupportCap + curriculumDevBudget + extraContingencyBudget; // 25,000
  const idealModuleAddon = includeIdealModule ? idealModuleAmount : 0;
  const notionalHourlyRateUsd = 125; // Shared FMV parity for Lead Architect Jovan Alleyne & Founder Dennis Augustine
  const clientOffset = 8000; // 3 local SMEs @ $1k (2-Step XCD 2,700 Charter Co-Pay) + 2 export Proof Sprints @ $2.5k
  const totalGross = coreGross + idealModuleAddon;
  const totalNet = totalGross - clientOffset;
  return {
    coreGross,
    idealModuleAddon,
    founderSupportCap,
    curriculumDevBudget,
    extraContingencyBudget,
    notionalHourlyRateUsd,
    clientOffset,
    totalGross,
    totalNet,
    leanNet: coreGross - clientOffset,
    idealNet: coreGross + idealModuleAmount - clientOffset,
  };
}

export function calculateBalanceModel(exportHoursShare: number) {
  const totalProductiveSquadHrs = 333;
  const totalProductiveBuilderHrs = 1000;
  const exportHrs = Math.round(totalProductiveSquadHrs * (exportHoursShare / 100));
  const localHrs = totalProductiveSquadHrs - exportHrs;
  const localBuilderHrs = Math.round(
    totalProductiveBuilderHrs * ((100 - exportHoursShare) / 100)
  );

  // Export 3-person Squads billed @ USD 75/hr against USD 35/hr blended pod delivery cost (53.3% margin)
  const exportRev = exportHrs * 75;
  const exportDirectCost = exportHrs * 35;

  // Local Dominican MSMEs (blended USD 48/Squad-hr vs. USD 25/Squad-hr direct cost)
  const localRev = localHrs * 48;
  const localDirectCost = localHrs * 25;

  const totalRev = exportRev + localRev;
  const totalGrossProfit = exportRev - exportDirectCost + (localRev - localDirectCost);
  const leanFixedHubOverhead = 11300;
  const localSprintsPerQuarter = Math.max(2, Math.round((localBuilderHrs * 3) / 115));

  return {
    exportHrs,
    localHrs,
    localBuilderHrs,
    exportRev,
    localRev,
    totalRev,
    totalGrossProfit,
    leanFixedHubOverhead,
    localSprintsPerQuarter,
  };
}

export function calculateTaxSim(selectedJurisdiction: string, mentorCompUsd: number) {
  const jur = TAX_JURISDICTIONS[selectedJurisdiction as keyof typeof TAX_JURISDICTIONS] ?? TAX_JURISDICTIONS.CANADA;
  const thresholdUsd = 30000 / XCD_PEG; // USD 11,111.11
  const domPitUsd = Math.max(0, (mentorCompUsd - thresholdUsd) * 0.1);
  const domSocSecUsd = Math.min(mentorCompUsd * 0.0675, (7000 * 0.0675 * 12) / XCD_PEG); // capped ~USD 2,100/yr

  let residualHomeTax = 0;
  if (selectedJurisdiction === 'US') {
    const feieCap2027 = 137300;
    if (mentorCompUsd > feieCap2027) {
      const excess = mentorCompUsd - feieCap2027;
      const usGrossOnExcess = excess * 0.28;
      const ftc = excess * 0.1;
      residualHomeTax = Math.max(0, usGrossOnExcess - ftc);
    }
  }

  const totalDomPathTax = domPitUsd + domSocSecUsd + residualHomeTax;
  const homeBaselineTax = mentorCompUsd * jur.homeMarginalRate;
  const annualSavings = Math.max(0, homeBaselineTax - totalDomPathTax);
  const effectiveRate = mentorCompUsd > 0 ? (totalDomPathTax / mentorCompUsd) * 100 : 0;

  return {
    jur,
    domPitUsd,
    domSocSecUsd,
    residualHomeTax,
    totalDomPathTax,
    homeBaselineTax,
    annualSavings,
    effectiveRate,
    chartData: [
      {
        name: selectedJurisdiction === 'LOCAL' ? 'Pre-2027 Dominica Tax' : 'Home Onshore Tax',
        amount: Math.round(homeBaselineTax),
        fill: '#C955A5',
      },
      {
        name: '2027 Dominica 10% Path',
        amount: Math.round(totalDomPathTax),
        fill: '#10B981',
      },
    ],
  };
}

export type NepMode = 'NONE' | 'SPLIT_50_50' | 'MAX_BUFFER';

export function calculateEconSim(
  activeExportPods: number,
  podUtilization: number,
  localRetainerCount: number,
  nepMode: NepMode = 'NONE'
) {
  // Appendix A.1: 2 pods @ 68% = 218 Squad-hrs/mo * USD 75/hr = USD 16,320/mo (53.3% margin = USD 8,704/mo)
  const squadHoursPerPodAt100 = 160;
  const rawExportSquadHrs = activeExportPods * squadHoursPerPodAt100 * (podUtilization / 100);
  const billableExportHrs = Math.round(rawExportSquadHrs);
  const exportRevenue = Math.round(rawExportSquadHrs * 75);
  const baseExportDeliveryCost = Math.round(rawExportSquadHrs * 35);

  // Appendix A.2: Optional NEP productive-sector apprentice co-funding (USD 1,500/mo [XCD 4,050/mo] per 3-person pod)
  const nepOffsetPerPod =
    nepMode === 'SPLIT_50_50' ? 750 : nepMode === 'MAX_BUFFER' ? 1500 : 0;
  const nepMonthlyUplift = activeExportPods * nepOffsetPerPod;
  const netExportDeliveryCost = Math.max(0, baseExportDeliveryCost - nepMonthlyUplift);
  const exportGrossMargin = exportRevenue - netExportDeliveryCost;
  const exportMarginPct =
    exportRevenue > 0 ? (exportGrossMargin / exportRevenue) * 100 : 0;
  const netPodCostPerSquadHr =
    rawExportSquadHrs > 0
      ? Math.max(0, 35 - nepMonthlyUplift / rawExportSquadHrs)
      : 35;

  // Appendix A.1 row 2: ~8 local upgrades/qtr (USD 2,620/mo billing, 28.6% margin = USD 749/mo)
  const localSprintBaselineRev = 2620;
  const localSprintBaselineMargin = 749;

  // Appendix A.1 row 3: active local retainers @ blended USD 300/mo (XCD 810/mo), 62.0% margin
  const localRetainerRev = localRetainerCount * 300;
  const localRetainerMargin = Math.round(localRetainerRev * 0.62);

  const totalRevenue = exportRevenue + localSprintBaselineRev + localRetainerRev;
  const totalGrossMargin =
    exportGrossMargin + localSprintBaselineMargin + localRetainerMargin;
  const blendedMarginPct =
    totalRevenue > 0 ? (totalGrossMargin / totalRevenue) * 100 : 0;
  const leanFixedHubOverhead = 11300; // Covers USD 11,300/mo (XCD 30,510/mo) lean fixed hub overhead
  const netOperatingSurplus = totalGrossMargin - leanFixedHubOverhead;
  const youthCredentialPool =
    netOperatingSurplus > 0 ? Math.round(netOperatingSurplus * 0.22) : 0;

  // Dynamic break-even utilization % across active export pods (68.0% baseline -> 56.2% 50/50 NEP -> 44.5% Max Buffer at 2 pods, 10 retainers)
  const requiredBaseExportMargin =
    leanFixedHubOverhead -
    localSprintBaselineMargin -
    localRetainerMargin -
    nepMonthlyUplift;
  const maxBaseMarginAllPods = activeExportPods * squadHoursPerPodAt100 * 40; // USD 6,400/mo per pod at 100%
  const breakEvenUtilizationPct =
    maxBaseMarginAllPods > 0
      ? Math.max(0, (requiredBaseExportMargin / maxBaseMarginAllPods) * 100)
      : 0;

  const youthTakeHomeSummary =
    nepMode === 'SPLIT_50_50'
      ? 'XCD 2,025–2,700/mo (USD 750–1,000/mo • 0% PIT)'
      : nepMode === 'MAX_BUFFER'
      ? 'XCD 1,350/mo + Bonuses & Margin-Funded Certs'
      : 'XCD 1,350–2,025/mo (USD 500–750/mo)';

  return {
    nepMode,
    nepMonthlyUplift,
    netPodCostPerSquadHr,
    exportMarginPct,
    breakEvenUtilizationPct,
    youthTakeHomeSummary,
    billableExportHrs,
    exportRevenue,
    exportGrossMargin,
    localRetainerRev,
    localRetainerMargin,
    localSprintBaselineRev,
    localSprintBaselineMargin,
    totalRevenue,
    totalGrossMargin,
    blendedMarginPct,
    leanFixedHubOverhead,
    netOperatingSurplus,
    youthCredentialPool,
  };
}
