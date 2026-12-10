import { withGlossaryTerms } from '../components/GlossaryText';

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
  textSecondary,
}) {
  const accentCoral = isDark ? 'text-[#FF8E72]' : 'text-[#C2410C]';
  const variants = ['indigo', 'coral', 'emerald', 'magenta', 'indigo', 'emerald'] as const;

  return withGlossaryTerms(
    <div className="space-y-7">
      {/* Team Grid with Integrated Portraits & Monogram Avatars */}
      <div className={`rounded-3xl border p-6 sm:p-9 ${cardSurface}`}>
        <div className="pb-5 mb-6 border-b border-slate-200/80 dark:border-[#2A2E4D]">
          <span className={`text-[11px] font-extrabold uppercase tracking-[0.08em] ${accentCoral}`}>
            Complementary Strengths • Dominican Roots, Resident Floor Lead &amp; Global Allies
          </span>
          <h3 className="ansanm-heading text-xl sm:text-2xl font-extrabold mt-1">
            Core Builders, Diaspora Leads &amp; Strategic Allies
          </h3>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {TEAM_MEMBERS.map((m, idx) => (
            <div
              key={idx}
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
                ) : m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.photoAlt || m.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#5B4BCC] shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-full bg-[#5B4BCC] text-white font-extrabold text-xs flex items-center justify-center shrink-0"
                  >
                    {m.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="ansanm-heading font-extrabold text-base sm:text-[1.06rem] leading-snug">
                    {m.name}
                  </div>
                  <div className={`text-xs font-bold mt-1 ${accentCoral}`}>{m.role}</div>
                </div>
              </div>
              <p className={`text-sm mt-3 leading-[1.74] ${textSecondary}`}>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
