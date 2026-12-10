import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function Chapter07TeamGovernance({
  cardSurface,
  elevatedSurface,
  textSecondary,
}) {
  return (
    <div className="space-y-6">
      {/* Team Grid */}
      <div className={`rounded-3xl border p-6 ${cardSurface}`}>
        <span className="text-[11px] font-bold uppercase text-[#FF8E72]">
          Complementary Strengths • Dominican Roots & Enterprise Execution
        </span>
        <h3 className="ansanm-heading text-xl font-extrabold mt-0.5 mb-4">
          Core Builders, Diaspora Leads & Strategic Allies
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              name: 'Dennis Augustine (Mahaut / Dominica & Canada)',
              role: 'Founder & Establishment Lead (USD 0 Phase 1 Draw)',
              bio: 'Mahaut roots; ~30 yrs enterprise software & regional digital policy; Founder, The DX Alliance; Co-Founder, CDFA; DRA founding subcommittee contributor. Intentional 24-month Managing Director succession plan.'
            },
            {
              name: 'Jovan Alleyne (Dominican Diaspora • Toronto)',
              role: 'Lead Solutions Architect & AI Craft Lead',
              bio: 'Toronto diaspora; 20+ yrs enterprise architecture & engineering leadership; architect of live ansanm.org & sovereign Matrix stack.'
            },
            {
              name: 'Ayodele "Ayo" Andrew (Resident in Dominica)',
              role: 'Local Coordination, Community & Cultural Voice',
              bio: 'Dominica resident; 25+ yrs national cultural & multilateral UN/GIZ project leadership; active iT.NETWORK contributor. Fluent Kwéyòl.'
            },
            {
              name: 'Tye Bernard (Dominican Diaspora • London, UK)',
              role: 'Enterprise Agile & Fintech Program Delivery',
              bio: 'London diaspora; 19+ yrs leading complex enterprise Agile/PMP digital & cloud delivery programs up to GBP 41M.'
            },
            {
              name: 'Ross Cadastre & David Mathurin (St. Lucian Diaspora • Canada)',
              role: 'Diaspora BD (CCAC) & Regulated FinServ Cloud Security',
              bio: 'Ross Cadastre (Brydon Gama / TalentBank Caribbean; past CCAC President) & David Mathurin (20+ yrs financial-services cloud & cybersecurity architecture).'
            },
            {
              name: 'Tony Edwards, Peter L. Thompson, Niel Harper & John West',
              role: 'Local Fintech, Welcome-Stamp & Global Cyber/Tech Allies',
              bio: 'Tony Edwards (local fintech mentor, Shop DM Pay); Peter L. Thompson (creator of Barbados Welcome Stamp); Niel Harper (ICANN Board; former Global CISO INTERPOL/UNOPS); John West (co-founder/former CTO, Sitecore).'
            }
          ].map((m, idx) => (
            <div key={idx} className={`rounded-2xl p-4 border ${elevatedSurface}`}>
              <div className="ansanm-heading font-bold text-sm sm:text-base">{m.name}</div>
              <div className="text-xs font-bold text-[#FF8E72] mt-0.5">{m.role}</div>
              <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Governance & Three Audited Day-90 KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`rounded-3xl border p-6 ${cardSurface}`}>
          <span className="text-[11px] font-bold uppercase text-[#10B981]">
            Non-Partisan & Conflict-Free
          </span>
          <h4 className="ansanm-heading text-lg font-extrabold mt-0.5 mb-3">
            Strict Governance & Balance-Sheet Hygiene
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span className={textSecondary}>
                <strong>Independent 3-Person Selection Panel:</strong> 1 Mahaut
                educator/community rep, 1 local private-sector rep, and 1 Ansanm technical
                rep scoring a published merit-and-need rubric—zero political favoritism.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span className={textSecondary}>
                <strong>Ring-Fenced Pilot Cash:</strong> Zero Phase 1 pilot funds touch
                founder living expenses, spousal vendors, or private family charitable
                properties.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span className={textSecondary}>
                <strong>Broad Youth &amp; Builder Co-Ownership:</strong> Transparent Dynamic
                Equity (Slicing Pie) risk tracking plus a dedicated{' '}
                <strong>12%–15% Secretariat &amp; Youth Builder Ownership Carve-Out</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span className={textSecondary}>
                <strong>Personal Conviction Disclosure:</strong> Dennis and his sister Deborah
                Augustine’s combined 2/3 stake (~XCD 133,333 / USD 49,383) in their late mother
                Pastor Lena Augustine’s appraised XCD 200,000 River Street, Roseau estate property
                (currently awaiting Letters of Administration) is disclosed candidly solely as a
                marker of personal conviction behind the recommended non-dilutive grant path.
              </span>
            </li>
          </ul>
        </div>

        <div className={`rounded-3xl border p-6 ${cardSurface}`}>
          <span className="text-[11px] font-bold uppercase text-[#8B7FFF]">
            June 1–15, 2027 Independent Audit Gate
          </span>
          <h4 className="ansanm-heading text-lg font-extrabold mt-0.5 mb-3">
            Three Non-Negotiable Day-90 KPIs Before Scaling
          </h4>
          <div className="space-y-3">
            <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
              <div className="text-xs font-bold text-[#10B981]">
                KPI 1 • &gt;=75% Youth Paid Income Conversion
              </div>
              <p className={`text-xs mt-1 ${textSecondary}`}>
                At least 6 of 8 (or 8 of 10) Mahaut graduates earn &gt;=XCD 2,500 (~USD
                926) across sprint stipends + pre-sold Month-4 retainers/Squads or place
                into paid contracts within 30 days.
              </p>
            </div>
            <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
              <div className="text-xs font-bold text-[#FF8E72]">
                KPI 2 • &gt;=80% Verified Client ROI Sign-Off
              </div>
              <p className={`text-xs mt-1 ${textSecondary}`}>
                At least 4 of 5 pilot clients (including &gt;=1 export client) sign off on
                live ROI-verified deployments and commit to an ongoing retainer or case
                study.
              </p>
            </div>
            <div className={`rounded-2xl p-3.5 border ${elevatedSurface}`}>
              <div className="text-xs font-bold text-[#8B7FFF]">
                KPI 3 • Clean Independent Financial & Unit-Economics Audit
              </div>
              <p className={`text-xs mt-1 ${textSecondary}`}>
                Published audit confirming net cost per graduate, 53.3% export Squads
                margin, and conflict-free governance before unlocking Phase 2.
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
