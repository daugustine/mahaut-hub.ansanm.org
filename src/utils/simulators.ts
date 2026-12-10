import { XCD_PEG } from './currency';
import { TAX_JURISDICTIONS } from '../data/phasesAndTax';

// ============================================================================
// Interactive Financial, Portfolio, Tax & Unit Economics Engines
// Extracted from App() in ansanm_interactive_proposal_dossier.tsx
// ============================================================================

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
  const idealModuleAmount = founderSupportCap + curriculumDevBudget + extraContingencyBudget; // 25,000
  const idealModuleAddon = includeIdealModule ? idealModuleAmount : 0;
  const notionalHourlyRateUsd = 125; // Shared FMV rate for Lead Architect Jovan Alleyne & Founder Dennis Augustine
  const clientOffset = 8000; // 3 local SMEs @ $1k (2-Step Charter Co-Pay) + 2 export sprints @ $2.5k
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
  // ~1,000 productive builder-hours/mo across 3 pods = 333 blended 3-person Squad-hours/mo
  const totalProductiveSquadHrs = 333;
  const totalProductiveBuilderHrs = 1000;
  const exportHrs = Math.round(totalProductiveSquadHrs * (exportHoursShare / 100));
  const localHrs = totalProductiveSquadHrs - exportHrs;
  const localBuilderHrs = Math.round(totalProductiveBuilderHrs * ((100 - exportHoursShare) / 100));

  // Export 3-person Squads billed @ USD 75/hr against USD 35/hr blended pod delivery cost (53.3% margin)
  const exportRev = exportHrs * 75;
  const exportDirectCost = exportHrs * 35;

  // Local Dominican MSMEs (~30%–35% capacity -> ~8–10 local USD 1,000 upgrades/quarter + XCD 500–1,350/mo SLAs)
  const localRev = localHrs * 48;
  const localDirectCost = localHrs * 25;

  const totalRev = exportRev + localRev;
  const totalGrossProfit = exportRev - exportDirectCost + (localRev - localDirectCost);
  const leanFixedHubOverhead = 11300;
  const localSprintsPerQuarter = Math.max(2, Math.round((localBuilderHrs * 3) / 115)); // ~8–10 local upgrades/quarter at 30%–35% local share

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
  const jur = TAX_JURISDICTIONS[selectedJurisdiction];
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

export function calculateEconSim(
  activeExportPods: number,
  podUtilization: number,
  localRetainerCount: number
) {
  // Each 3-person Squad represents 160 Squad-hours/mo billed at the blended USD 75/hr Squad rate
  // (matching USD 6,000–12,000/mo per Squad and ~USD 21,940/mo [XCD 59,238/mo] break-even at 2 pods @ 68% + local SME baseline)
  const squadHoursPerPodAt100 = 160;
  const rawExportSquadHrs = activeExportPods * squadHoursPerPodAt100 * (podUtilization / 100);
  const billableExportHrs = Math.round(rawExportSquadHrs);
  const exportRevenue = Math.round(rawExportSquadHrs * 75);
  const exportDeliveryCost = Math.round(rawExportSquadHrs * 35);
  const exportGrossMargin = exportRevenue - exportDeliveryCost;

  // Local Dominican SME baseline: ~8 local XCD 2,700 (USD 1,000) sprints/quarter (~USD 2,620/mo)
  // plus active monthly local support retainers (blended USD 300/mo [XCD 810/mo] across XCD 500–1,350/mo tiers)
  const localSprintBaselineRev = 2620;
  const localSprintBaselineMargin = 749;
  const localRetainerRev = localRetainerCount * 300;
  const localRetainerMargin = Math.round(localRetainerRev * 0.62);

  const totalRevenue = exportRevenue + localSprintBaselineRev + localRetainerRev;
  const totalGrossMargin = exportGrossMargin + localSprintBaselineMargin + localRetainerMargin;
  const leanFixedHubOverhead = 11300; // Reconciled Ring 2 lean monthly hub overhead (hits ~USD 21,940/mo break-even at 2 pods, 68%, 10 SLAs)
  const netOperatingSurplus = totalGrossMargin - leanFixedHubOverhead;
  const youthCredentialPool = netOperatingSurplus > 0 ? Math.round(netOperatingSurplus * 0.22) : 0;

  return {
    billableExportHrs,
    exportRevenue,
    exportGrossMargin,
    localRetainerRev,
    localSprintBaselineRev,
    totalRevenue,
    totalGrossMargin,
    leanFixedHubOverhead,
    netOperatingSurplus,
    youthCredentialPool,
  };
}
