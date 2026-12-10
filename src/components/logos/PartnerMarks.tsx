import React from 'react';

// ============================================================================
// Official Partner Asset Registry (Strict Brand Directive #2 Compliance)
// Zero artificial/constructed SVG emblems: uses verified official image files
// in /images/ or WCAG 2.1 AA compliant [LOGO PLACEHOLDER] containers.
// ============================================================================
interface PartnerAssetMeta {
  src?: string;
  alt: string;
  surface: 'light' | 'dark' | 'placeholder';
  scale?: number;
}

const PARTNER_ASSETS: Record<string, PartnerAssetMeta> = {
  CEDA: {
    src: '/images/ceda.png',
    alt: 'Caribbean Export Development Agency (CEDA)',
    surface: 'light',
  },
  IDB: {
    src: '/images/idb.png',
    alt: 'Inter-American Development Bank (IDB)',
    surface: 'light',
  },
  CTU: {
    src: '/images/ctu.png',
    alt: 'Caribbean Telecommunications Union (CTU)',
    surface: 'light',
    scale: 1.12,
  },
  CLOUD_CARIB: {
    src: '/images/cloud carib.png',
    alt: 'Cloud Carib',
    surface: 'light',
    scale: 1.18,
  },
  DX_ALLIANCE: {
    src: '/images/dx-alliance-logo.png',
    alt: 'The DX Alliance',
    surface: 'light',
    scale: 1.12,
  },
  FIX27: {
    src: '/images/fix27-logo.png',
    alt: 'FiX27 FinTech Islands',
    surface: 'light',
  },
  FINTECH_ISLANDS: {
    src: '/images/fintech-islands-fix27-logo.png',
    alt: 'FinTech Islands FiX27',
    surface: 'dark',
  },
  STUDIO_6IX: {
    src: '/images/studio-6ix-logo-white.png',
    alt: 'Studio 6ix (6ix.studio)',
    surface: 'dark',
    scale: 0.92,
  },
  BCCI: {
    src: '/images/bcci-logo.png',
    alt: 'Barbados Chamber of Commerce & Industry (BCCI)',
    surface: 'light',
    scale: 1.12,
  },
  DAIC: {
    src: '/images/daic-logo.png',
    alt: 'Dominica Association of Industry & Commerce (DAIC)',
    surface: 'light',
  },
  DSC: {
    src: '/images/dominica-state-college-logo.png',
    alt: 'Dominica State College (DSC)',
    surface: 'light',
    scale: 1.18,
  },
  CARICOM: {
    src: '/images/caricom-logo.png',
    alt: 'CARICOM Caribbean Community',
    surface: 'light',
  },
  OECS: {
    src: '/images/oecs-logo.png',
    alt: 'Organisation of Eastern Caribbean States (OECS)',
    surface: 'light',
    scale: 0.85,
  },
  ORBTRONICS: {
    src: '/images/orbtronics.png',
    alt: 'Orbtronics',
    surface: 'light',
    scale: 0.95,
  },
  UWI: {
    src: '/images/uwi.jpeg',
    alt: 'The University of the West Indies (UWI)',
    surface: 'light',
    scale: 1.2,
  },
  MATRIX: {
    src: '/images/matrix-logo-white.svg',
    alt: 'Matrix Open Protocol',
    surface: 'dark',
    scale: 0.85,
  },
  SLICING_PIE: {
    src: '/images/slicing-pie-logo.png',
    alt: 'Slicing Pie Dynamic Equity',
    surface: 'light',
    scale: 0.9,
  },
  CCAC: {
    src: '/images/ccac-logo.svg',
    alt: 'Council of Caribbean Associations – Canada (CCAC)',
    surface: 'light',
  },
};

export function OfficialPartnerMark({ partnerKey, height = 34 }) {
  const asset = PARTNER_ASSETS[partnerKey];
  if (!asset || !asset.src) {
    return (
      <span className="text-[11px] font-bold tracking-wide text-[#0F172A] whitespace-nowrap">
        [LOGO PLACEHOLDER: {asset ? asset.alt : partnerKey}]
      </span>
    );
  }

  const finalHeight = Math.round(height * (asset.scale || 1));
  return (
    <img
      src={asset.src}
      alt={asset.alt}
      style={{ height: finalHeight, width: 'auto', maxWidth: Math.round(finalHeight * 4.4) }}
      className="object-contain"
      loading="lazy"
    />
  );
}

// High-Contrast Pill Wrapper (Guarantees WCAG 2.1 AA >= 4.5:1 on Dark & Light Surfaces)
export function PartnerPill({ partnerKey, height = 30 }) {
  const asset = PARTNER_ASSETS[partnerKey];

  if (!asset || asset.surface === 'placeholder') {
    return (
      <div
        className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl border border-dashed bg-[#F8FAFC] border-[#64748B] text-[#0F172A] shadow-xs select-none"
        title="Official vector mark pending integration"
      >
        <span className="text-[11px] font-bold tracking-wide whitespace-nowrap">
          [LOGO PLACEHOLDER: {asset ? asset.alt : partnerKey}]
        </span>
      </div>
    );
  }

  const pillClasses =
    asset.surface === 'dark'
      ? 'bg-[#181C2A] border-[#373755]'
      : 'bg-white border-[#E2E8F0]';

  return (
    <div
      className={`inline-flex items-center justify-center px-3.5 py-2 rounded-xl border shadow-xs select-none ${pillClasses}`}
    >
      <OfficialPartnerMark partnerKey={partnerKey} height={height} />
    </div>
  );
}

// ============================================================================
// Partner Coalition Card (Renders Official Asset if Available, or Clean WCAG AA Placeholder)
// ============================================================================
export function PartnerCard({ name, partnerKey, role, status, isDark }) {
  const asset = partnerKey ? PARTNER_ASSETS[partnerKey] : undefined;
  const hasImage = Boolean(asset && asset.src);
  const badgeSurface =
    asset?.surface === 'dark'
      ? 'bg-[#181C2A] border-[#373755]'
      : 'bg-white border-[#E2E8F0]';

  return (
    <div
      className={`rounded-2xl p-4 border flex flex-col justify-between transition-all ${
        isDark
          ? 'bg-[#1E1E36]/85 border-[#373755] text-[#F8FAFC]'
          : 'bg-white border-[#E2E8F0] text-[#0F172A] shadow-sm'
      }`}
    >
      <div>
        {hasImage ? (
          <div
            className={`mb-3 flex items-center justify-center px-3 py-2.5 rounded-xl border shadow-xs min-h-[54px] ${badgeSurface}`}
          >
            <OfficialPartnerMark partnerKey={partnerKey} height={34} />
          </div>
        ) : (
          <div
            className={`text-[11px] font-semibold px-2.5 py-3.5 rounded-xl border border-dashed text-center tracking-wide mb-3 min-h-[54px] flex items-center justify-center ${
              isDark
                ? 'border-[#4A4A6A] bg-[#1A1A2E] text-[#E2E8F0]'
                : 'border-[#94A3B8] bg-[#F1F5F9] text-[#0F172A]'
            }`}
          >
            [LOGO PLACEHOLDER: {name}]
          </div>
        )}
        {status && (
          <span
            className={`inline-block text-[10px] font-bold uppercase tracking-wider mb-1 ${
              isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]'
            }`}
          >
            {status}
          </span>
        )}
      </div>
      <p className={`text-xs leading-relaxed ${isDark ? 'text-[#CBD5E1]' : 'text-[#334155]'}`}>
        {role}
      </p>
    </div>
  );
}
