import React from 'react';
import { BookOpen, Menu, Moon, Sun } from 'lucide-react';
import { AnsanmLogo } from '../logos/AnsanmLogo';
import { GLOSSARY_ITEMS } from '../../data/glossary';

export function TopExecutiveBar({
  isDark,
  setIsDark,
  currencyMode,
  setCurrencyMode,
  mobileNavOpen,
  setMobileNavOpen,
  setGlossaryOpen,
  goToChapter,
}) {
  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
        isDark ? 'bg-[#0F0F1A]/85 border-[#2D2D4A]' : 'bg-white/90 border-[#E2E8F0]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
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
            className="text-left"
            aria-label="Ansanm — Return to Executive Summary"
          >
            <AnsanmLogo isDark={isDark} size={34} />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs font-medium">
          <span
            className={`px-3 py-1 rounded-full border ${
              isDark
                ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1]'
                : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]'
            }`}
          >
            From Mahaut, With Love • Prepared for Mr. Gregor Nassief &amp; Advisors (Dec 2026)
          </span>
        </div>

        {/* Right Controls: Currency, Glossary, Light/Dark */}
        <div className="flex items-center gap-2">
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
        </div>
      </div>
    </header>
  );
}
