import React, { useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from './data/chapters';
import { MASTER_ORG_DIRECTORY } from './data/coalitionAndDeals';
import { GLOSSARY_ITEMS } from './data/glossary';
import { getSurfaceTheme } from './styles/surfaceTokens';
import {
  calculateBalanceModel,
  calculateEconSim,
  calculatePhase1Budget,
  calculateTaxSim,
} from './utils/simulators';

import { AmbientBackdrop } from './components/layout/AmbientBackdrop';
import { TopExecutiveBar } from './components/layout/TopExecutiveBar';
import { ChapterSidebar } from './components/layout/ChapterSidebar';
import { ChapterHeroHeader } from './components/layout/ChapterHeroHeader';
import { ChapterStepper } from './components/layout/ChapterStepper';
import { GlossaryDrawer } from './components/layout/GlossaryDrawer';
import { LoginModal, type AuthSession } from './components/layout/LoginModal';

import { DossierArticle } from './components/DossierArticle';
import { OverviewVideoSection } from './components/OverviewVideoSection';
import { PresentationDeckViewer } from './components/PresentationDeckViewer';
import { Chapter00ExecSummary } from './chapters/Chapter00ExecSummary';
import { Chapter01MsmeRemoteBalance } from './chapters/Chapter01MsmeRemoteBalance';
import { Chapter02CoalitionEsoDeals } from './chapters/Chapter02CoalitionEsoDeals';
import { Chapter03DualCurriculum } from './chapters/Chapter03DualCurriculum';
import { Chapter04PhasesDatesBudget } from './chapters/Chapter04PhasesDatesBudget';
import { Chapter05FintechTaxMentors } from './chapters/Chapter05FintechTaxMentors';
import { Chapter06UnitEconomics } from './chapters/Chapter06UnitEconomics';
import { Chapter07TeamGovernance } from './chapters/Chapter07TeamGovernance';
import { Chapter08ExecutiveGlossary } from './chapters/Chapter08ExecutiveGlossary';

export type ChapterViewMode = 'video' | 'deck' | 'read' | 'tool' | 'economics';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState('exec-summary');
  const [chapterView, setChapterView] = useState<ChapterViewMode>('video');
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('ansanm-theme') === 'dark';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#0C0E1A' : '#F4F6FB');
    try {
      localStorage.setItem('ansanm-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions in private contexts
    }
  }, [isDark]);

  const [authSession, setAuthSession] = useState<AuthSession>({ authenticated: true });
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/session', {
      headers: { Accept: 'application/json' },
      credentials: 'same-origin',
    })
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) {
          setAuthSession({ authenticated: false });
          setLoginModalOpen(true);
          return;
        }
        if (res.ok) {
          const data = await res.json().catch(() => null);
          if (!cancelled && data?.authenticated) {
            setAuthSession({
              authenticated: true,
              username: data.username,
              displayName: data.displayName || data.username,
            });
            setLoginModalOpen(false);
          }
        }
      })
      .catch(() => {
        // Keep view accessible if running as a pure static preview without /api/auth
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
      });
    } catch {
      // Proceed to lock UI behind modal even if network request fails
    }
    setAuthSession({ authenticated: false });
    setLoginModalOpen(true);
  };

  const [currencyMode, setCurrencyMode] = useState('DUAL'); // 'DUAL' | 'USD' | 'XCD'
  const [includeIdealModule, setIncludeIdealModule] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState('ALL');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Chapter 01 Interactive Balance Slider (% of steady-state pod hours on Export vs Local MSMEs)
  const [exportHoursShare, setExportHoursShare] = useState(65);

  // Chapter 02 Concentric Deal Circle selector ('ALL' shows all 5 circles upfront)
  const [selectedCircleIdx, setSelectedCircleIdx] = useState<string | number>('ALL');
  const [orgCategoryFilter, setOrgCategoryFilter] = useState('ALL');
  const [orgSearchQuery, setOrgSearchQuery] = useState('');

  // Chapter 03 Dual Curriculum Tab ('BOTH' | 'BUILDERS' | 'CLIENTS')
  const [curriculumView, setCurriculumView] = useState('BOTH');

  // Chapter 05 Tax & Relocation Simulator state
  const [selectedJurisdiction, setSelectedJurisdiction] = useState('CANADA');
  const [mentorCompUsd, setMentorCompUsd] = useState(115000);
  const [visaMode, setVisaMode] = useState('WORK_PERMIT');

  // Chapter 06 Unit Economics Simulator state
  const [activeExportPods, setActiveExportPods] = useState(2);
  const [podUtilization, setPodUtilization] = useState(68);
  const [localRetainerCount, setLocalRetainerCount] = useState(10);

  const activeIndex = CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const currentChapter = CHAPTERS[activeIndex] || CHAPTERS[0];

  const goToChapter = (id: string) => {
    setActiveChapterId(id);
    setChapterView(id === 'exec-summary' ? 'video' : 'read');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Memoized Simulators & Search Filters
  const phase1Budget = useMemo(
    () => calculatePhase1Budget(includeIdealModule),
    [includeIdealModule]
  );
  const balanceModel = useMemo(() => calculateBalanceModel(exportHoursShare), [exportHoursShare]);
  const taxSim = useMemo(
    () => calculateTaxSim(selectedJurisdiction, mentorCompUsd),
    [selectedJurisdiction, mentorCompUsd]
  );
  const econSim = useMemo(
    () => calculateEconSim(activeExportPods, podUtilization, localRetainerCount),
    [activeExportPods, podUtilization, localRetainerCount]
  );

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((g) => {
      const catMatch = glossaryCategory === 'ALL' || g.category === glossaryCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        g.term.toLowerCase().includes(q) ||
        g.def.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [glossaryQuery, glossaryCategory]);

  const filteredOrgs = useMemo(() => {
    const q = orgSearchQuery.trim().toLowerCase();
    return MASTER_ORG_DIRECTORY.filter((org) => {
      const catMatch = orgCategoryFilter === 'ALL' || org.category === orgCategoryFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        org.name.toLowerCase().includes(q) ||
        org.summary.toLowerCase().includes(q) ||
        org.dealRole.toLowerCase().includes(q) ||
        org.status.toLowerCase().includes(q)
      );
    });
  }, [orgCategoryFilter, orgSearchQuery]);

  // Surface styling variables
  const { bgMain, cardSurface, elevatedSurface, textSecondary, textMuted } =
    getSurfaceTheme(isDark);

  return (
    <div
      data-theme={isDark ? 'dark' : 'light'}
      className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${bgMain}`}
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      <a href="#main-stage" className="skip-link">
        Skip to main content
      </a>

      <AmbientBackdrop isDark={isDark} />

      <TopExecutiveBar
        isDark={isDark}
        setIsDark={setIsDark}
        currencyMode={currencyMode}
        setCurrencyMode={setCurrencyMode}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
        setGlossaryOpen={setGlossaryOpen}
        goToChapter={goToChapter}
        authSession={authSession}
        onSignOut={handleSignOut}
      />

      {loginModalOpen ? (
        <LoginModal
          isOpen={loginModalOpen}
          isDark={isDark}
          setIsDark={setIsDark}
          onAuthenticated={(session) => {
            setAuthSession(session);
            setLoginModalOpen(false);
          }}
        />
      ) : (
        <>
          {/* Main Layout: Left Chapter Sidebar + Right Interactive Stage */}
          <div className="relative z-10 max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10 flex flex-col lg:flex-row gap-7 lg:gap-9">
            <ChapterSidebar
              isDark={isDark}
              cardSurface={cardSurface}
              textMuted={textMuted}
              mobileNavOpen={mobileNavOpen}
              activeIndex={activeIndex}
              activeChapterId={activeChapterId}
              goToChapter={goToChapter}
              currencyMode={currencyMode}
              phase1Budget={phase1Budget}
              includeIdealModule={includeIdealModule}
              setIncludeIdealModule={setIncludeIdealModule}
            />

            <main id="main-stage" className="flex-1 min-w-0 space-y-7">
              <ChapterHeroHeader
                isDark={isDark}
                currentChapter={currentChapter}
                cardSurface={cardSurface}
                textSecondary={textSecondary}
                textMuted={textMuted}
              />

              {currentChapter.tool && (
                <div
                  role="radiogroup"
                  aria-label="Chapter view"
                  className={`inline-flex flex-wrap items-center gap-2 rounded-2xl border p-2 ${cardSurface}`}
                >
                  {(activeChapterId === 'exec-summary'
                    ? ([
                        ['video', 'Overview Video'],
                        ['deck', 'Slide Deck'],
                        ['read', 'Read Dossier'],
                        ['tool', currentChapter.tool],
                      ] as const)
                    : ([
                        ['read', 'Read Dossier'],
                        ['tool', currentChapter.tool],
                        ...(activeChapterId === 'phases-dates-budget'
                          ? [['economics', 'Unit Economics Lab'] as const]
                          : []),
                      ] as const)
                  ).map(([view, label]) => {
                    const selected = chapterView === view;
                    return (
                      <label
                        key={view}
                        className={`inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-bold cursor-pointer select-none border transition-all has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-[#FF8E72] has-[:focus-visible]:outline-offset-2 ${
                          selected
                            ? 'bg-[#5B4BCC] border-[#5B4BCC] text-white shadow-sm'
                            : isDark
                            ? 'bg-[#101324]/70 border-[#2A2E4D] text-[#CBD5E1] hover:border-[#8B7FFF] hover:text-white'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#1E293B] hover:border-[#5B4BCC] hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`chapter-view-${activeChapterId}`}
                          value={view}
                          checked={selected}
                          onChange={() => setChapterView(view)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                            selected
                              ? 'border-white'
                              : isDark
                              ? 'border-[#64748B]'
                              : 'border-[#94A3B8]'
                          }`}
                        >
                          {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                        </span>
                        <span>{label}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {activeChapterId === 'exec-summary' && chapterView === 'video' && (
                <OverviewVideoSection surface={cardSurface} />
              )}

              {activeChapterId === 'exec-summary' && chapterView === 'deck' && (
                <PresentationDeckViewer surface={cardSurface} />
              )}

              {chapterView === 'read' && activeChapterId !== 'executive-glossary' && activeChapterId !== 'dual-curriculum' && (
                <DossierArticle nodes={currentChapter.nodes} surface={cardSurface} />
              )}

              {activeChapterId === 'exec-summary' && chapterView === 'tool' && (
                <Chapter00ExecSummary
                  isDark={isDark}
                  elevatedSurface={elevatedSurface}
                  textMuted={textMuted}
                  currencyMode={currencyMode}
                  phase1Budget={phase1Budget}
                  includeIdealModule={includeIdealModule}
                  setIncludeIdealModule={setIncludeIdealModule}
                  goToChapter={goToChapter}
                />
              )}

              {activeChapterId === 'msme-remote-balance' && chapterView === 'tool' && (
                <Chapter01MsmeRemoteBalance
                  isDark={isDark}
                  cardSurface={cardSurface}
                  elevatedSurface={elevatedSurface}
                  textSecondary={textSecondary}
                  textMuted={textMuted}
                  currencyMode={currencyMode}
                  exportHoursShare={exportHoursShare}
                  setExportHoursShare={setExportHoursShare}
                  balanceModel={balanceModel}
                />
              )}

              {activeChapterId === 'coalition-eso-deals' && chapterView === 'tool' && (
                <Chapter02CoalitionEsoDeals
                  isDark={isDark}
                  cardSurface={cardSurface}
                  elevatedSurface={elevatedSurface}
                  textSecondary={textSecondary}
                  textMuted={textMuted}
                  selectedCircleIdx={selectedCircleIdx}
                  setSelectedCircleIdx={setSelectedCircleIdx}
                  orgCategoryFilter={orgCategoryFilter}
                  setOrgCategoryFilter={setOrgCategoryFilter}
                  orgSearchQuery={orgSearchQuery}
                  setOrgSearchQuery={setOrgSearchQuery}
                  filteredOrgs={filteredOrgs}
                />
              )}

              {activeChapterId === 'dual-curriculum' && (
                <Chapter03DualCurriculum
                  cardSurface={cardSurface}
                  nodes={currentChapter.nodes}
                  curriculumView={curriculumView}
                  setCurriculumView={setCurriculumView}
                />
              )}

              {activeChapterId === 'phases-dates-budget' && chapterView === 'tool' && (
                <Chapter04PhasesDatesBudget
                  isDark={isDark}
                  cardSurface={cardSurface}
                  textSecondary={textSecondary}
                  textMuted={textMuted}
                  currencyMode={currencyMode}
                  phase1Budget={phase1Budget}
                  includeIdealModule={includeIdealModule}
                  setIncludeIdealModule={setIncludeIdealModule}
                />
              )}

              {activeChapterId === 'fintech-tax-mentors' && chapterView === 'tool' && (
                <Chapter05FintechTaxMentors
                  isDark={isDark}
                  cardSurface={cardSurface}
                  elevatedSurface={elevatedSurface}
                  textSecondary={textSecondary}
                  textMuted={textMuted}
                  currencyMode={currencyMode}
                  visaMode={visaMode}
                  setVisaMode={setVisaMode}
                  selectedJurisdiction={selectedJurisdiction}
                  setSelectedJurisdiction={setSelectedJurisdiction}
                  mentorCompUsd={mentorCompUsd}
                  setMentorCompUsd={setMentorCompUsd}
                  taxSim={taxSim}
                />
              )}

              {activeChapterId === 'phases-dates-budget' && chapterView === 'economics' && (
                <Chapter06UnitEconomics
                  isDark={isDark}
                  cardSurface={cardSurface}
                  elevatedSurface={elevatedSurface}
                  textSecondary={textSecondary}
                  textMuted={textMuted}
                  currencyMode={currencyMode}
                  activeExportPods={activeExportPods}
                  setActiveExportPods={setActiveExportPods}
                  podUtilization={podUtilization}
                  setPodUtilization={setPodUtilization}
                  localRetainerCount={localRetainerCount}
                  setLocalRetainerCount={setLocalRetainerCount}
                  econSim={econSim}
                />
              )}

              {activeChapterId === 'team-governance' && chapterView === 'tool' && (
                <Chapter07TeamGovernance
                  isDark={isDark}
                  cardSurface={cardSurface}
                  textSecondary={textSecondary}
                />
              )}

              {activeChapterId === 'executive-glossary' && (
                <Chapter08ExecutiveGlossary
                  isDark={isDark}
                  cardSurface={cardSurface}
                  textSecondary={textSecondary}
                  textMuted={textMuted}
                  glossaryQuery={glossaryQuery}
                  setGlossaryQuery={setGlossaryQuery}
                  glossaryCategory={glossaryCategory}
                  setGlossaryCategory={setGlossaryCategory}
                  filteredGlossary={filteredGlossary}
                />
              )}

              <ChapterStepper
                isDark={isDark}
                cardSurface={cardSurface}
                activeIndex={activeIndex}
                goToChapter={goToChapter}
              />
            </main>
          </div>

          <GlossaryDrawer
            glossaryOpen={glossaryOpen}
            setGlossaryOpen={setGlossaryOpen}
            isDark={isDark}
            elevatedSurface={elevatedSurface}
            textSecondary={textSecondary}
            textMuted={textMuted}
            glossaryQuery={glossaryQuery}
            setGlossaryQuery={setGlossaryQuery}
            glossaryCategory={glossaryCategory}
            setGlossaryCategory={setGlossaryCategory}
            filteredGlossary={filteredGlossary}
          />
        </>
      )}
    </div>
  );
}
