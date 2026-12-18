import { useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { withGlossaryTerms } from '../components/GlossaryText';
import { AnsanmLogo } from '../components/logos/AnsanmLogo';
import { CdfaLogo } from '../components/logos/CdfaLogo';
import { PartnerPill } from '../components/logos/PartnerMarks';
import { ALLIANCE_BENCH } from '../data/coalitionAndDeals';

const PILLAR_FILTERS = [
  ['ALL', 'All 4 Consortium Pillars'],
  ['STRATEGY', 'Pillar 1: Force Four Strategy'],
  ['TRAVEL_TRADE', 'Pillar 2: Immedia PR Travel Trade'],
  ['CULTURE_LOCAL', 'Pillar 3: Local Culture & Trust'],
  ['TECH_FINTECH', 'Pillar 4: Sovereign Tech & Rails'],
] as const;

export function Chapter07TeamGovernance({
  isDark = true,
  cardSurface,
  elevatedSurface,
  textSecondary,
  textMuted,
}) {
  const [pillarFilter, setPillarFilter] = useState<string>('ALL');
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const variants = ['coral', 'emerald', 'indigo', 'magenta', 'emerald', 'indigo'] as const;

  const visibleMembers =
    pillarFilter === 'ALL'
      ? ALLIANCE_BENCH
      : ALLIANCE_BENCH.filter((m) => m.pillar === pillarFilter);

  return withGlossaryTerms(
    <div className="space-y-7">
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <div>
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
              Ansanm × Force Four Management × Immedia PR × Dominican Cultural &amp; Fintech Leaders
            </span>
            <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
              The Four-Pillar Consortium &amp; Pan-Caribbean Advisory Bench
            </h3>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter alliance pillars">
            {PILLAR_FILTERS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={pillarFilter === key}
                onClick={() => setPillarFilter(key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  pillarFilter === key
                    ? 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs'
                    : isDark
                    ? 'bg-[#101324] border-[#2A2E4D] text-[#CBD5E1] hover:border-[#8B7FFF]'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {visibleMembers.map((m, idx) => (
            <div
              key={m.name}
              className={`dossier-item-card dossier-item-card--${variants[idx % variants.length]}`}
            >
              <div className="flex items-start gap-3.5">
                {m.photos ? (
                  <div className="flex -space-x-2 shrink-0">
                    {m.photos.map((p) => (
                      <img
                        key={p.src}
                        src={p.src}
                        alt={p.alt}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#5B4BCC]"
                        loading="lazy"
                      />
                    ))}
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-full bg-[#5B4BCC] text-white font-extrabold text-xs flex items-center justify-center shrink-0"
                  >
                    {m.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <span
                    className={`inline-block text-[10.5px] font-extrabold uppercase tracking-wider ${accentIndigo}`}
                  >
                    {m.pillarLabel}
                  </span>
                  <div className="ansanm-heading font-extrabold text-base sm:text-[1.06rem] leading-snug mt-0.5">
                    {m.name}
                  </div>
                  <div className={`text-xs font-bold mt-0.5 ${accentCoral}`}>{m.role}</div>
                </div>
              </div>
              <p className={`text-sm mt-3 leading-[1.74] ${textSecondary}`}>{m.bio}</p>
            </div>
          ))}
        </div>

        {/* Institutional Coalition & Blended-Capital Continuity */}
        <div className={`rounded-2xl p-5 sm:p-6 border mt-7 ${elevatedSurface}`}>
          <div className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${accentEmerald}`}>
            Ansanm Brand Continuity • Foundational Institutional Champions &amp; Chamber Allies
          </div>
          <p className={`text-sm leading-[1.7] mb-4 ${textMuted}`}>
            Maintaining the <strong>Ansanm</strong> name inside our standalone operating and equity
            entity preserves published institutional alignment (<code>ansanm.org/partners</code>)
            across <strong>CEDA, IDB, UWI, and CTU</strong>—unlocking blended private investment
            alongside NGO, national development bank, and regional development bank co-funding.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-white dark:bg-[#181C2A] border border-[#E2E8F0] dark:border-[#373755]">
              <AnsanmLogo isDark={isDark} size={22} />
            </div>
            <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0]">
              <CdfaLogo variant="secondary" isDark={false} size={22} />
            </div>
            <PartnerPill partnerKey="CEDA" height={24} />
            <PartnerPill partnerKey="IDB" height={24} />
            <PartnerPill partnerKey="CTU" height={24} />
            <PartnerPill partnerKey="UWI" height={24} />
            <PartnerPill partnerKey="CLOUD_CARIB" height={24} />
            <PartnerPill partnerKey="ORBTRONICS" height={22} />
            <PartnerPill partnerKey="DAIC" height={24} />
            <PartnerPill partnerKey="BCCI" height={24} />
            <PartnerPill partnerKey="CCAC" height={24} />
            <PartnerPill partnerKey="CARICOM" height={24} />
            <PartnerPill partnerKey="OECS" height={22} />
          </div>
        </div>

        {/* Governance & Communications Independence Firewalls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-5">
          <div className="dossier-item-card dossier-item-card--emerald flex items-start gap-3">
            <ShieldCheck className={`w-5 h-5 shrink-0 mt-0.5 ${accentEmerald}`} />
            <div className={`text-sm leading-[1.72] ${textSecondary}`}>
              <strong>1. Communications Distinct From Political Streams:</strong> All
              economic-development and destination communications remain strictly separate from
              partisan or constituency political streams—protecting{' '}
              <strong>Credibility</strong> (with tour operators, media &amp; dev-bank funders),{' '}
              <strong>Durability</strong> (across election cycles), and <strong>Inclusion</strong>{' '}
              (so businesses &amp; residents of every political view feel ownership).
            </div>
          </div>

          <div className="dossier-item-card dossier-item-card--coral flex items-start gap-3">
            <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${accentCoral}`} />
            <div className={`text-sm leading-[1.72] ${textSecondary}`}>
              <strong>2. Universal Sponsor &amp; Partner Conflict Firewall:</strong> Any enterprise
              owned by or affiliated with an investor, funding partner, corporate sponsor, or public
              officeholder participates strictly as a full-rate commercial buyer or uncompensated
              mentor—never occupying subsidized XCD 2,700 local MSME pilot slots.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
