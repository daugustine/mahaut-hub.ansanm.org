import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PartnerPill } from '../components/logos/PartnerMarks';

const TEAM_MEMBERS = [
  {
    name: 'Dennis Augustine (Mahaut / Dominica & Canada)',
    initials: 'DA',
    role: 'Founder & Establishment Lead (USD 125/hr Parity • Dynamic Equity)',
    bio: 'Mahaut roots; ~30 yrs enterprise software & regional digital policy; Founder, The DX Alliance; Co-Founder, CDFA; DRA founding subcommittee contributor. USD 0 draw in Lean Core mode (or capped partial support under the optional +USD 25k module at identical USD 125/hr notional FMV parity with Jovan Alleyne, contributing maximum unpaid hours to retain Dynamic Equity). 24-month Managing Director succession plan.',
  },
  {
    name: 'Jovan Alleyne (Dominican Diaspora • Toronto)',
    initials: 'JA',
    role: 'Lead Solutions Architect & AI Craft Lead (USD 125/hr Notional Parity)',
    bio: 'Toronto diaspora; 20+ yrs enterprise architecture & engineering leadership; architect of live ansanm.org & sovereign Matrix stack at USD 125/hr notional FMV parity under Slicing Pie, paired with an On-Island Resident Senior Technical Floor Lead (>=20–25 hrs/wk in Mahaut).',
  },
  {
    name: 'Ayodele "Ayo" Andrew (Resident in Dominica)',
    initials: 'AA',
    role: 'Local Coordination, Community & Cultural Voice',
    bio: 'Dominica resident; 25+ yrs national cultural & multilateral UN/GIZ project leadership; active iT.NETWORK contributor. Fluent Kwéyòl.',
  },
  {
    name: 'Tye Bernard (Dominican Diaspora • London, UK)',
    initials: 'TB',
    role: 'Enterprise Agile & Fintech Program Delivery',
    bio: 'London diaspora; 19+ yrs leading complex enterprise Agile/PMP digital & cloud delivery programs up to GBP 41M.',
  },
  {
    name: 'Ross Cadastre & David Mathurin (St. Lucian Diaspora • Canada)',
    initials: 'RC',
    photo: '/images/ross-cadastre.jpg',
    photoAlt: 'Ross Cadastre',
    role: 'Diaspora BD (CCAC) & Regulated FinServ Cloud Security',
    bio: 'Ross Cadastre (Brydon Gama / TalentBank Caribbean; past CCAC President) & David Mathurin (20+ yrs financial-services cloud & cybersecurity architecture).',
  },
  {
    name: 'Tony Edwards, Peter L. Thompson, Niel Harper & John West',
    initials: 'NH',
    photos: [
      { src: '/images/niel-harper.png', alt: 'Niel Harper' },
      { src: '/images/john-west.jpg', alt: 'John West' },
    ],
    role: 'Local Fintech, Welcome-Stamp & Global Cyber/Tech Allies',
    bio: 'Tony Edwards (local fintech mentor, Shop DM Pay); Peter L. Thompson (creator of Barbados Welcome Stamp); Niel Harper (ICANN Board; former Global CISO INTERPOL/UNOPS); John West (co-founder/former CTO, Sitecore).',
  },
];

export function Chapter07TeamGovernance({
  isDark = true,
  cardSurface,
  elevatedSurface,
  textSecondary,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]';
  const accentEmerald = isDark ? 'text-[#34D399]' : 'text-[#047857]';
  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';

  return (
    <div className="space-y-6">
      {/* Team Grid with Integrated Portraits & Monogram Avatars */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <span className={`text-[11px] font-bold uppercase ${accentCoral}`}>
          Complementary Strengths • Dominican Roots, Resident Floor Lead &amp; Global Allies
        </span>
        <h3 className="ansanm-heading text-xl font-extrabold mt-0.5 mb-4">
          Core Builders, Diaspora Leads &amp; Strategic Allies
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TEAM_MEMBERS.map((m, idx) => (
            <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <div className="flex items-start gap-3">
                {m.photos ? (
                  <div className="flex -space-x-2 shrink-0">
                    {m.photos.map((p) => (
                      <img
                        key={p.src}
                        src={p.src}
                        alt={p.alt}
                        className="w-11 h-11 rounded-full object-cover border-2 border-[#5B4BCC]"
                        loading="lazy"
                      />
                    ))}
                  </div>
                ) : m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.photoAlt || m.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#5B4BCC] shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full bg-[#5B4BCC] text-white font-extrabold text-xs flex items-center justify-center shrink-0"
                  >
                    {m.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="ansanm-heading font-bold text-sm sm:text-base">{m.name}</div>
                  <div className={`text-xs font-bold mt-0.5 ${accentCoral}`}>{m.role}</div>
                </div>
              </div>
              <p className={`text-xs mt-2.5 leading-relaxed ${textSecondary}`}>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Governance & Three Audited Day-90 KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`rounded-3xl border p-6 ${cardSurface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <span className={`text-[11px] font-bold uppercase ${accentEmerald}`}>
                Non-Partisan &amp; Conflict-Free
              </span>
              <h4 className="ansanm-heading text-lg font-extrabold mt-0.5">
                Strict Governance &amp; Balance-Sheet Hygiene
              </h4>
            </div>
            <PartnerPill partnerKey="SLICING_PIE" height={24} />
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className={`w-4 h-4 shrink-0 mt-0.5 ${accentEmerald}`} />
              <span className={textSecondary}>
                <strong>Independent 3-Person Selection Panel:</strong> 1 Mahaut
                educator/community rep, 1 local private-sector rep, and 1 Ansanm technical
                rep scoring a published merit-and-need rubric—zero political favoritism.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className={`w-4 h-4 shrink-0 mt-0.5 ${accentEmerald}`} />
              <span className={textSecondary}>
                <strong>Ring-Fenced Pilot Cash &amp; Partner Firewall:</strong> Zero Phase 1
                pilot funds touch off-island conference lodging, spousal vendors, or private family
                properties, and zero subsidized SME slots go to funding-partner or sponsor
                affiliates.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className={`w-4 h-4 shrink-0 mt-0.5 ${accentEmerald}`} />
              <span className={textSecondary}>
                <strong>Architect–Founder Parity &amp; Youth Co-Ownership:</strong> Dennis
                Augustine &amp; Jovan Alleyne share identical <strong>USD 125/hr</strong> notional
                FMV under Slicing Pie Dynamic Equity (where any partial cash draw reduces unpaid
                2x equity slices dollar-for-dollar, rewarding maximum unpaid sweat), alongside a{' '}
                <strong>12%–15% Secretariat &amp; Youth Builder Ownership Carve-Out</strong>.
              </span>
            </li>
          </ul>
        </div>

        <div className={`rounded-3xl border p-6 ${cardSurface}`}>
          <span className={`text-[11px] font-bold uppercase ${accentIndigo}`}>
            June 16–30, 2027 Independent Audit Gate
          </span>
          <h4 className="ansanm-heading text-lg font-extrabold mt-0.5 mb-3">
            Three Non-Negotiable Day-90 KPIs Before Scaling
          </h4>
          <div className="space-y-3">
            <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
              <div className={`text-xs font-bold ${accentEmerald}`}>
                KPI 1 • &gt;=75% Pure Market-Earned Income Conversion
              </div>
              <p className={`text-xs mt-1 ${textSecondary}`}>
                Within 30 days of Demo Day, at least 6 of 8 (or 8 of 10) Mahaut graduates earn{' '}
                <strong>&gt;=XCD 1,350/mo (USD 500/mo)</strong> strictly from{' '}
                <em>customer-funded</em> Month-4+ SME retainers, export Squad billings, or formal
                fintech/tech contracts (excluding Phase 1 training stipends).
              </p>
            </div>
            <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
              <div className={`text-xs font-bold ${accentCoral}`}>
                KPI 2 • &gt;=80% Verified Client ROI Sign-Off
              </div>
              <p className={`text-xs mt-1 ${textSecondary}`}>
                At least 4 of 5 pilot clients (including &gt;=2 independent Mahaut SMEs and &gt;=1
                export client) sign off on live ROI-verified deployments and commit to an ongoing
                retainer or published case study.
              </p>
            </div>
            <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
              <div className={`text-xs font-bold ${accentIndigo}`}>
                KPI 3 • 100% Clean Independent Financial &amp; Conflict Audit
              </div>
              <p className={`text-xs mt-1 ${textSecondary}`}>
                Published third-party audit confirming net cost per graduate, &gt;=50% export
                Squads gross margin, and 100% non-partisan, conflict-free governance before
                unlocking Phase 2.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Closing Covenant Banner */}
      <div className="rounded-3xl p-6 sm:p-8 ansanm-grad-bg text-white shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs font-bold uppercase tracking-widest opacity-90">
            The Mahaut Proof-First Covenant
          </div>
          <h3 className="ansanm-heading text-2xl sm:text-3xl font-extrabold">
            "Can two walk together, except they be agreed?" (Amos 3:3)
          </h3>
          <p className="text-sm sm:text-base opacity-95 leading-relaxed">
            Neither Mahaut nor Dominica is asked to take a sweeping regional vision on
            faith. Hold two listening clinics, lock five paying clients, empower 8 to 10
            Mahaut young people over 90 disciplined days, and publish an independently
            audited scorecard. From that honest foundation, Mahaut leads Dominica—and
            Dominica leads the region.
          </p>
        </div>
      </div>
    </div>
  );
}
