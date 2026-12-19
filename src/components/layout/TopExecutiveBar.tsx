import React from 'react';
import { BookOpen, FileDown, LogOut, Menu, Moon, Sun, UserCheck } from 'lucide-react';
import { AnsanmLogo } from '../logos/AnsanmLogo';
import { GLOSSARY_ITEMS } from '../../data/glossary';
import { DOSSIER_PDF_DOWNLOAD_URL, DOSSIER_PDF_FILENAME } from '../../data/mediaAssets';
import type { AuthSession } from './LoginModal';

export function TopExecutiveBar({
  isDark,
  setIsDark,
  currencyMode,
  setCurrencyMode,
  mobileNavOpen,
  setMobileNavOpen,
  setGlossaryOpen,
  goToChapter,
  authSession,
  onSignOut,
}: {
  isDark: boolean;
  setIsDark: (next: boolean) => void;
  currencyMode: string;
  setCurrencyMode: (mode: string) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  setGlossaryOpen: (open: boolean) => void;
  goToChapter: (id: string) => void;
  authSession?: AuthSession;
  onSignOut?: () => void;
}) {
  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
        isDark ? 'bg-[#0C0E1A]/90 border-[#2A2E4D]' : 'bg-white/92 border-[#E2E8F0]'
      }`}
    >
      <div className="max-w-[88rem] mx-auto px-3.5 sm:px-6 lg:px-10 h-16 sm:h-[4.25rem] flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-expanded={mobileNavOpen}
            className={`lg:hidden p-2 rounded-xl border ${
              isDark ? 'border-[#373755] text-[#E2E8F0]' : 'border-[#CBD5E1] text-[#334155]'
            }`}
            aria-label="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => goToChapter('exec-summary')}
            className="text-left shrink-0"
            aria-label="Ansanm — Return to Executive Summary"
          >
            <AnsanmLogo isDark={isDark} size={32} />
          </button>
        </div>

        <div className="hidden xl:flex items-center gap-2 text-xs font-medium">
          <span
            className={`px-3.5 py-1.5 rounded-full border ${
              isDark
                ? 'bg-[#15182C] border-[#2A2E4D] text-[#CBD5E1]'
                : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155]'
            }`}
          >
            Ansanm DXM &amp; The Mahaut Experience • 120-Day Launch Dossier
          </span>
        </div>

        {/* Right Controls: Persistent Dossier PDF Download, Currency, Glossary, Light/Dark & Partner Session */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={DOSSIER_PDF_DOWNLOAD_URL}
            download={DOSSIER_PDF_FILENAME}
            aria-label={`Download Dossier PDF (${DOSSIER_PDF_FILENAME})`}
            title={`Download ${DOSSIER_PDF_FILENAME}`}
            className="inline-flex items-center gap-1.5 p-2 min-[440px]:px-3 sm:px-3.5 sm:py-1.5 rounded-full text-xs font-extrabold text-white bg-[#5B4BCC] hover:bg-[#4B3CB8] border border-[#5B4BCC] shadow-sm transition-all shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Download Dossier</span>
            <span className="hidden min-[440px]:inline sm:hidden">Dossier</span>
          </a>

          <div
            role="group"
            aria-label="Currency display mode"
            className={`hidden sm:inline-flex rounded-full p-0.5 border text-xs font-semibold ${
              isDark ? 'bg-[#1A1A2E] border-[#373755]' : 'bg-[#F1F5F9] border-[#CBD5E1]'
            }`}
          >
            {['DUAL', 'USD', 'XCD'].map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={currencyMode === mode}
                onClick={() => setCurrencyMode(mode)}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  currencyMode === mode
                    ? 'bg-[#5B4BCC] text-white shadow-xs'
                    : isDark
                    ? 'text-[#94A3B8] hover:text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {mode === 'DUAL' ? 'USD + XCD' : mode}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setGlossaryOpen(true)}
            aria-label={`Open glossary (${GLOSSARY_ITEMS.length} terms)`}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isDark
                ? 'bg-[#1E1E36] border-[#373755] text-[#E2E8F0] hover:border-[#8B7FFF]'
                : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
            }`}
          >
            <BookOpen className={`w-3.5 h-3.5 ${isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]'}`} />
            <span className="hidden sm:inline">Glossary ({GLOSSARY_ITEMS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-pressed={!isDark}
            className={`p-2 rounded-full border transition-all ${
              isDark
                ? 'bg-[#1E1E36] border-[#373755] text-[#FF8E72] hover:bg-[#2A2A48]'
                : 'bg-white border-[#CBD5E1] text-[#5B4BCC] hover:bg-[#F1F5F9]'
            }`}
            aria-label={isDark ? 'Switch to Reading Light Mode' : 'Switch to Keynote Dark Mode'}
            title={isDark ? 'Switch to Reading Light Mode' : 'Switch to Keynote Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {authSession?.authenticated && onSignOut && (
            <button
              type="button"
              onClick={onSignOut}
              title={`Signed in as ${authSession.displayName || authSession.username} — Click to sign out`}
              aria-label={`Signed in as ${authSession.displayName || authSession.username}. Sign out`}
              className={`inline-flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-full text-xs font-semibold border transition-all shrink-0 ${
                isDark
                  ? 'bg-[#15182C] border-[#373755] text-[#CBD5E1] hover:border-[#FF8E72]'
                  : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]'
              }`}
            >
              <UserCheck className={`hidden sm:block w-3.5 h-3.5 ${isDark ? 'text-[#34D399]' : 'text-[#047857]'}`} />
              <span className="hidden md:inline max-w-24 truncate">
                {authSession.username}
              </span>
              <LogOut className="w-3.5 h-3.5 opacity-80" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
