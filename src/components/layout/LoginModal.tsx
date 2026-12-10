import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Moon, Sun } from 'lucide-react';
import { AnsanmLogo } from '../logos/AnsanmLogo';

export interface AuthSession {
  authenticated: boolean;
  username?: string;
  displayName?: string;
}

interface LoginModalProps {
  isOpen: boolean;
  isDark: boolean;
  setIsDark: (next: boolean) => void;
  onAuthenticated: (session: AuthSession) => void;
}

export function LoginModal({
  isOpen,
  isDark,
  setIsDark,
  onAuthenticated,
}: LoginModalProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const accentIndigo = isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]';
  const textSecondary = isDark ? 'text-[#E2E8F0]' : 'text-[#334155]';
  const textMuted = isDark ? 'text-[#94A3B8]' : 'text-[#64748B]';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        credentials: 'same-origin',
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.authenticated) {
        setPassword('');
        onAuthenticated({
          authenticated: true,
          username: data.username,
          displayName: data.displayName || data.username,
        });
      } else {
        setErrorMessage(
          data?.error || 'Invalid username or password. Please verify your partner credentials.'
        );
      }
    } catch {
      setErrorMessage('Unable to reach authentication service. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="react-login-modal-title"
      aria-describedby="react-login-modal-desc"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md ${
        isDark ? 'bg-[#080812]/75' : 'bg-[#0F172A]/40'
      }`}
    >
      <div
        className={`w-full max-w-md rounded-3xl border p-7 sm:p-8 shadow-2xl transition-colors ${
          isDark
            ? 'bg-[#1E1E36]/95 border-[#373755] text-[#F8FAFC]'
            : 'bg-white/95 border-[#CBD5E1] text-[#0F172A]'
        }`}
      >
        <div className="flex items-center justify-between gap-3 mb-5">
          <AnsanmLogo isDark={isDark} size={36} />
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isDark
                ? 'bg-[#1A1A2E] border-[#373755] text-[#FF8E72] hover:border-[#8B7FFF]'
                : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#5B4BCC] hover:border-[#5B4BCC]'
            }`}
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
            isDark ? 'bg-[#5B4BCC]/20 text-[#A59BFF]' : 'bg-[#EEF2FF] text-[#4338CA]'
          }`}
        >
          <Lock className="w-3 h-3" />
          Partner &amp; Co-Investment Access
        </span>

        <h2
          id="react-login-modal-title"
          className="ansanm-heading text-2xl font-extrabold mt-3 leading-tight"
        >
          From Mahaut, With Love — Interactive Dossier
        </h2>
        <p id="react-login-modal-desc" className={`text-xs sm:text-sm mt-2 leading-relaxed ${textSecondary}`}>
          Sign in with your partner credentials to inspect the 9-chapter interactive blueprint,
          two-tier budget options, and unit-economics simulators.
        </p>

        {errorMessage && (
          <div
            role="alert"
            className={`mt-4 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold ${
              isDark
                ? 'bg-[#EF4444]/15 border-[#F87171]/40 text-[#FCA5A5]'
                : 'bg-[#FEE2E2] border-[#FCA5A5] text-[#991B1B]'
            }`}
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="modal-username"
              className={`block text-xs font-bold mb-1.5 ${textSecondary}`}
            >
              Username
            </label>
            <input
              id="modal-username"
              name="username"
              type="text"
              required
              autoFocus
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username (e.g., viewer)"
              className={`w-full rounded-2xl border px-3.5 py-2.5 text-sm ${
                isDark
                  ? 'bg-[#0F0F1A] border-[#373755] text-white'
                  : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="modal-password"
              className={`block text-xs font-bold mb-1.5 ${textSecondary}`}
            >
              Password
            </label>
            <div className="relative flex items-center">
              <input
                id="modal-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className={`w-full rounded-2xl border pl-3.5 pr-16 py-2.5 text-sm ${
                  isDark
                    ? 'bg-[#0F0F1A] border-[#373755] text-white'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
                }`}
              />
              <button
                type="button"
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                  isDark
                    ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1]'
                    : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]'
                }`}
              >
                {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                <span>{showPassword ? 'Hide' : 'Show'}</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-5 rounded-full ansanm-grad-bg text-white ansanm-heading font-extrabold text-sm shadow-lg hover:opacity-95 disabled:opacity-70 transition-all cursor-pointer"
          >
            {submitting ? 'Verifying Credentials...' : 'Unlock Interactive Dossier'}
          </button>
        </form>

        <div className={`mt-5 pt-3.5 border-t border-current/10 text-center text-[11px] ${textMuted}`}>
          Confidential multi-partner review edition &bull;{' '}
          <span className={accentIndigo}>The Ansanm Movement &amp; CDFA</span>
        </div>
      </div>
    </div>
  );
}
