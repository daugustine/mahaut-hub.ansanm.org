import { createHmac, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import { Readable } from 'node:stream';
import { get as getBlob, list as listBlobs } from '@vercel/blob';
import { next } from '@vercel/functions';

export const config = { runtime: 'nodejs' };

export const SESSION_COOKIE_NAME = 'mahaut_dossier_session';
export const DOSSIER_PDF_FILENAME = 'Ansanm Mahaut - MVP - Dossier.pdf';
export const DOSSIER_PDF_ASCII_FILENAME = 'Ansanm Mahaut - MVP - Dossier.pdf';
export const DOSSIER_PDF_BLOB_PATHNAME = 'Ansanm Mahaut - MVP - Dossier.pdf';
const LEGACY_DOSSIER_PDF_BLOB_PATHNAME =
  'dossier/From-Mahaut-With-Love-Master-White-Paper-2027-2028.pdf';

export const OVERVIEW_VIDEO_FILENAME = 'Ansanm Mahaut - MVP - Video.mp4';
export const OVERVIEW_VIDEO_BLOB_PATHNAME = 'Ansanm Mahaut - MVP - Video.mp4';

export const PRESENTATION_PDF_FILENAME = 'Ansanm Mahaut - MVP - Presentation.pdf';
export const PRESENTATION_PDF_BLOB_PATHNAME = 'Ansanm Mahaut - MVP - Presentation.pdf';

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const DEFAULT_USERS_FILE = new URL('./users.json', import.meta.url);
const LOCAL_DOSSIER_CANDIDATES = [
  new URL(
    `../docs/interactive-dossier-digital-assets/${encodeURIComponent(DOSSIER_PDF_FILENAME)}`,
    import.meta.url
  ),
  new URL(
    `../docs/${encodeURIComponent(
      'From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf'
    )}`,
    import.meta.url
  ),
];
const LOCAL_VIDEO_CANDIDATES = [
  new URL(
    `../docs/interactive-dossier-digital-assets/${encodeURIComponent(OVERVIEW_VIDEO_FILENAME)}`,
    import.meta.url
  ),
  new URL('../docs/interactive-dossier-digital-assets/Master.mp4', import.meta.url),
];
const LOCAL_PRESENTATION_CANDIDATES = [
  new URL(
    `../docs/interactive-dossier-digital-assets/${encodeURIComponent(PRESENTATION_PDF_FILENAME)}`,
    import.meta.url
  ),
  new URL(
    '../docs/interactive-dossier-digital-assets/Ansanm_DXM_Strategic_Roadmap.pdf',
    import.meta.url
  ),
];
const PUBLIC_LOGIN_BRAND_PATHS = new Set([
  '/images/ansanm-logo-full.svg',
  '/images/ansanm-logo-full-white-text.svg',
]);

export const privateHeaders = { 'Cache-Control': 'private, no-store' };

/**
 * Normalizes flexible JSON shapes into `{ username, password, displayName }[]`.
 * Supports `{ users: [...] }`, `[...]`, or `{ username: "password" }`.
 * @param {unknown} raw
 */
export function normalizeUsers(raw) {
  if (!raw) return [];
  /** @type {Array<{ username: string; password: string; displayName: string }>} */
  const list = [];

  if (Array.isArray(raw)) {
    for (const entry of raw) {
      if (entry && typeof entry === 'object') {
        const username = String(entry.username ?? '').trim();
        const password = String(entry.password ?? '').trim();
        const displayName = String(entry.displayName ?? entry.name ?? username).trim();
        if (username && password) list.push({ username, password, displayName });
      }
    }
    return list;
  }

  if (typeof raw === 'object') {
    const obj = /** @type {Record<string, any>} */ (raw);
    if (Array.isArray(obj.users)) {
      return normalizeUsers(obj.users);
    }
    for (const [key, val] of Object.entries(obj)) {
      const username = key.trim();
      if (!username) continue;
      if (typeof val === 'string' && val.trim()) {
        list.push({ username, password: val.trim(), displayName: username });
      } else if (val && typeof val === 'object' && typeof val.password === 'string' && val.password.trim()) {
        const displayName = String(val.displayName ?? val.name ?? username).trim();
        list.push({ username, password: val.password.trim(), displayName });
      }
    }
  }

  return list;
}

/**
 * Resolves configured users from explicit options, `users.json`, `SITE_USERS_JSON`, or `SITE_PASSWORD`.
 * Fails closed (`[]`) if the JSON source is malformed or empty.
 * @param {{
 *   users?: unknown;
 *   usersFilePath?: string | URL | null;
 *   siteUsersJson?: string;
 *   sitePassword?: string;
 * }} [options]
 */
export function resolveUsers(options = {}) {
  if (options.users !== undefined) {
    return normalizeUsers(options.users);
  }

  const filePath = options.usersFilePath === undefined ? DEFAULT_USERS_FILE : options.usersFilePath;
  if (filePath && fs.existsSync(filePath)) {
    try {
      const text = fs.readFileSync(filePath, 'utf8');
      return normalizeUsers(JSON.parse(text));
    } catch {
      return [];
    }
  }

  const envJson = options.siteUsersJson ?? process.env.SITE_USERS_JSON;
  if (envJson?.trim()) {
    try {
      return normalizeUsers(JSON.parse(envJson));
    } catch {
      return [];
    }
  }

  const fallbackPassword = options.sitePassword ?? process.env.SITE_PASSWORD;
  if (fallbackPassword?.trim()) {
    return [
      {
        username: 'viewer',
        password: fallbackPassword.trim(),
        displayName: 'Partner Reviewer',
      },
    ];
  }

  return [];
}

/**
 * @param {Array<{ username: string; password: string; displayName: string }>} users
 * @param {string} [secretOverride]
 */
function deriveSigningKey(users, secretOverride) {
  const seed =
    secretOverride ||
    process.env.SESSION_SECRET ||
    users.map((u) => `${u.username}:${u.password}`).join('|');
  return createHmac('sha256', 'ansanm-mahaut-dossier-session-v1').update(seed).digest();
}

/**
 * @param {Buffer} signingKey
 * @param {{ username: string; password: string }} user
 */
function userFingerprint(signingKey, user) {
  return createHmac('sha256', signingKey)
    .update(`${user.username}\0${user.password}`)
    .digest('base64url')
    .slice(0, 16);
}

/**
 * Constant-time lookup across all configured users.
 * @param {Array<{ username: string; password: string; displayName: string }>} users
 * @param {string} username
 * @param {string} password
 * @param {Buffer} signingKey
 */
export function authenticateCredentials(users, username, password, signingKey) {
  const cleanUser = String(username ?? '').trim();
  const cleanPass = String(password ?? '');
  if (!cleanUser || !cleanPass) return null;

  const suppliedUserDigest = createHmac('sha256', signingKey).update(cleanUser).digest();
  const suppliedPassDigest = createHmac('sha256', signingKey).update(cleanPass).digest();

  let matched = null;
  for (const candidate of users) {
    const expectedUserDigest = createHmac('sha256', signingKey).update(candidate.username).digest();
    const expectedPassDigest = createHmac('sha256', signingKey).update(candidate.password).digest();
    const userOk = timingSafeEqual(suppliedUserDigest, expectedUserDigest);
    const passOk = timingSafeEqual(suppliedPassDigest, expectedPassDigest);
    if (userOk && passOk) {
      matched = candidate;
    }
  }
  return matched;
}

/**
 * @param {{ username: string; password: string; displayName: string }} user
 * @param {Buffer} signingKey
 * @param {number} [now]
 */
export function createSessionToken(user, signingKey, now = Date.now()) {
  const payload = {
    u: user.username,
    n: user.displayName || user.username,
    exp: now + SESSION_TTL_MS,
    fp: userFingerprint(signingKey, user),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = createHmac('sha256', signingKey).update(encodedPayload).digest('base64url');
  return `${encodedPayload}.${signature}`;
}

/**
 * @param {string | null | undefined} cookieHeader
 * @param {string} name
 */
export function readCookie(cookieHeader, name) {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(eqIdx + 1).trim());
    }
  }
  return null;
}

/**
 * @param {string | null | undefined} token
 * @param {Array<{ username: string; password: string; displayName: string }>} users
 * @param {Buffer} signingKey
 * @param {number} [now]
 */
export function verifySessionToken(token, users, signingKey, now = Date.now()) {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx !== token.lastIndexOf('.')) return null;

  const encodedPayload = token.slice(0, dotIdx);
  const suppliedSig = Buffer.from(token.slice(dotIdx + 1), 'utf8');
  const expectedSig = Buffer.from(
    createHmac('sha256', signingKey).update(encodedPayload).digest('base64url'),
    'utf8'
  );
  if (suppliedSig.length !== expectedSig.length || !timingSafeEqual(suppliedSig, expectedSig)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!payload || typeof payload.u !== 'string' || typeof payload.exp !== 'number') return null;
    if (payload.exp <= now) return null;

    const activeUser = users.find((u) => u.username === payload.u);
    if (!activeUser) return null;
    if (payload.fp !== userFingerprint(signingKey, activeUser)) return null;

    return {
      username: activeUser.username,
      displayName: activeUser.displayName || activeUser.username,
    };
  } catch {
    return null;
  }
}

/**
 * @param {string} token
 * @param {boolean} isSecure
 * @param {number} maxAgeSec
 */
function formatSessionCookie(token, isSecure, maxAgeSec) {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isSecure) parts.push('Secure');
  return parts.join('; ');
}

/**
 * @param {string} value
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders the Ansanm-branded Modal Login Page (zero confidential dossier payload exposed prior to login).
 * @param {string} [errorMessage]
 * @param {string} [prefillUsername]
 */
export function renderLoginModalPage(errorMessage = '', prefillUsername = '') {
  const safeError = errorMessage ? escapeHtml(errorMessage) : '';
  const safeUsername = prefillUsername ? escapeHtml(prefillUsername) : '';

  return `<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#F4F6FB" id="login-theme-meta" />
    <title>Sign In | From Mahaut, With Love — Interactive Partner Dossier</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Nunito:wght@600;700;800&display=swap"
      rel="stylesheet"
    />
    <script>
      (function () {
        try {
          var saved = localStorage.getItem('ansanm-theme');
          if (saved === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            var meta = document.getElementById('login-theme-meta');
            if (meta) meta.setAttribute('content', '#0C0E1A');
          }
        } catch (e) {}
      })();
    </script>
    <style>
      :root {
        --bg-canvas: #FAFAFA;
        --bg-shell: #FFFFFF;
        --bg-subtle: #F1F5F9;
        --bg-modal: rgba(255, 255, 255, 0.96);
        --bg-input: #F8FAFC;
        --border-subtle: #E2E8F0;
        --border-strong: #CBD5E1;
        --text-primary: #0F172A;
        --text-secondary: #334155;
        --text-muted: #64748B;
        --badge-bg: #EEF2FF;
        --badge-text: #4338CA;
        --backdrop-scrim: rgba(15, 23, 42, 0.36);
        --error-bg: #FEE2E2;
        --error-border: #FCA5A5;
        --error-text: #991B1B;
        --dot-color: rgba(91, 75, 204, 0.22);
      }
      html[data-theme="dark"] {
        --bg-canvas: #0F0F1A;
        --bg-shell: #1A1A2E;
        --bg-subtle: #23233E;
        --bg-modal: rgba(30, 30, 54, 0.92);
        --bg-input: #0F0F1A;
        --border-subtle: #2D2D4A;
        --border-strong: #373755;
        --text-primary: #F8FAFC;
        --text-secondary: #E2E8F0;
        --text-muted: #94A3B8;
        --badge-bg: rgba(91, 75, 204, 0.22);
        --badge-text: #A59BFF;
        --backdrop-scrim: rgba(8, 8, 18, 0.68);
        --error-bg: rgba(239, 68, 68, 0.16);
        --error-border: rgba(248, 113, 113, 0.45);
        --error-text: #FCA5A5;
        --dot-color: rgba(139, 127, 255, 0.22);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        background: var(--bg-canvas);
        color: var(--text-primary);
        overflow-x: hidden;
        transition: background-color 0.25s ease, color 0.25s ease;
      }
      .heading-font {
        font-family: 'Nunito', system-ui, sans-serif;
      }
      .orb {
        position: fixed;
        width: 55vw;
        height: 55vw;
        max-width: 680px;
        max-height: 680px;
        border-radius: 9999px;
        filter: blur(90px);
        pointer-events: none;
        z-index: 0;
      }
      .orb-a {
        top: -16%;
        left: -10%;
        background: radial-gradient(circle, rgba(91, 75, 204, 0.24), transparent 70%);
        animation: floatA 20s ease-in-out infinite;
      }
      .orb-b {
        bottom: -18%;
        right: -10%;
        background: radial-gradient(circle, rgba(255, 142, 114, 0.22), rgba(201, 85, 165, 0.14), transparent 72%);
        animation: floatB 25s ease-in-out infinite;
      }
      .dot-grid {
        position: fixed;
        inset: 0;
        background-image: radial-gradient(var(--dot-color) 1px, transparent 1px);
        background-size: 24px 24px;
        pointer-events: none;
        z-index: 0;
        animation: pulseDots 8s ease-in-out infinite;
      }
      @keyframes floatA {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50% { transform: translate(24px, -18px) scale(1.04); }
      }
      @keyframes floatB {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50% { transform: translate(-20px, 20px) scale(1.05); }
      }
      @keyframes pulseDots {
        0%, 100% { opacity: 0.45; }
        50% { opacity: 0.85; }
      }
      /* Background blurred dossier shell so login genuinely acts as a modal page */
      .preview-shell {
        position: fixed;
        inset: 0;
        z-index: 1;
        padding: 20px 32px;
        filter: blur(7px);
        opacity: 0.55;
        pointer-events: none;
        user-select: none;
      }
      .preview-topbar {
        height: 56px;
        border-radius: 18px;
        background: var(--bg-shell);
        border: 1px solid var(--border-subtle);
        margin-bottom: 24px;
      }
      .preview-grid {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 260px 1fr;
        gap: 24px;
      }
      .preview-sidebar {
        height: 460px;
        border-radius: 24px;
        background: var(--bg-shell);
        border: 1px solid var(--border-subtle);
      }
      .preview-stage {
        display: grid;
        gap: 20px;
      }
      .preview-card {
        height: 210px;
        border-radius: 24px;
        background: var(--bg-shell);
        border: 1px solid var(--border-subtle);
      }
      @media (max-width: 800px) {
        .preview-grid { grid-template-columns: 1fr; }
        .preview-sidebar { display: none; }
      }
      /* Modal Overlay */
      .modal-backdrop {
        position: relative;
        z-index: 10;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px 16px;
        background: var(--backdrop-scrim);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }
      .modal-card {
        width: 100%;
        max-width: 460px;
        border-radius: 28px;
        padding: 32px 28px;
        background: var(--bg-modal);
        border: 1px solid var(--border-strong);
        box-shadow: 0 24px 60px rgba(15, 15, 26, 0.28);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
      }
      .modal-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 20px;
      }
      .brand-logo {
        height: 36px;
        width: auto;
        display: block;
      }
      html[data-theme="dark"] .logo-light { display: none; }
      html:not([data-theme="dark"]) .logo-dark { display: none; }
      .theme-btn {
        appearance: none;
        background: var(--bg-subtle);
        color: var(--text-secondary);
        border: 1px solid var(--border-strong);
        border-radius: 9999px;
        padding: 7px 12px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s ease;
      }
      .theme-btn:hover {
        border-color: #5B4BCC;
      }
      .pill-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        background: var(--badge-bg);
        color: var(--badge-text);
      }
      h1 {
        margin: 12px 0 8px;
        font-size: 24px;
        line-height: 1.25;
        font-weight: 800;
      }
      .subtitle {
        margin: 0 0 22px;
        font-size: 13.5px;
        line-height: 1.55;
        color: var(--text-secondary);
      }
      .field-group {
        margin-bottom: 16px;
      }
      label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        margin-bottom: 6px;
        color: var(--text-secondary);
      }
      .input-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }
      input[type="text"],
      input[type="password"] {
        width: 100%;
        padding: 12px 14px;
        border-radius: 14px;
        border: 1px solid var(--border-strong);
        background: var(--bg-input);
        color: var(--text-primary);
        font-family: inherit;
        font-size: 14px;
        transition: border-color 0.15s ease;
      }
      .password-input {
        padding-right: 68px !important;
      }
      input:focus {
        border-color: #5B4BCC;
      }
      button:focus-visible,
      input:focus-visible {
        outline: 3px solid #FF8E72;
        outline-offset: 2px;
      }
      .toggle-pw {
        position: absolute;
        right: 8px;
        padding: 5px 10px;
        border-radius: 10px;
        border: 1px solid var(--border-strong);
        background: var(--bg-subtle);
        color: var(--text-secondary);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }
      .error-box {
        margin-bottom: 16px;
        padding: 11px 14px;
        border-radius: 14px;
        background: var(--error-bg);
        border: 1px solid var(--error-border);
        color: var(--error-text);
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1.45;
      }
      .error-box[hidden] {
        display: none;
      }
      .submit-btn {
        width: 100%;
        margin-top: 6px;
        padding: 13px 18px;
        border: none;
        border-radius: 9999px;
        background: linear-gradient(135deg, #FF8E72 0%, #C955A5 50%, #5B4BCC 100%);
        color: #FFFFFF;
        font-family: 'Nunito', system-ui, sans-serif;
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 10px 24px rgba(91, 75, 204, 0.28);
        transition: transform 0.15s ease, opacity 0.15s ease;
      }
      .submit-btn:hover:not(:disabled) {
        transform: translateY(-1px);
      }
      .submit-btn:disabled {
        opacity: 0.7;
        cursor: wait;
      }
      .footer-note {
        margin-top: 18px;
        padding-top: 14px;
        border-top: 1px solid var(--border-subtle);
        font-size: 11.5px;
        line-height: 1.5;
        color: var(--text-muted);
        text-align: center;
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    </style>
  </head>
  <body>
    <div class="orb orb-a" aria-hidden="true"></div>
    <div class="orb orb-b" aria-hidden="true"></div>
    <div class="dot-grid" aria-hidden="true"></div>

    <div class="preview-shell" aria-hidden="true">
      <div class="preview-topbar"></div>
      <div class="preview-grid">
        <div class="preview-sidebar"></div>
        <div class="preview-stage">
          <div class="preview-card"></div>
          <div class="preview-card"></div>
        </div>
      </div>
    </div>

    <main class="modal-backdrop">
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
        aria-describedby="login-modal-desc"
      >
        <div class="modal-topbar">
          <div>
            <img
              src="/images/ansanm-logo-full.svg"
              alt="The Ansanm Movement"
              class="brand-logo logo-light"
            />
            <img
              src="/images/ansanm-logo-full-white-text.svg"
              alt="The Ansanm Movement"
              class="brand-logo logo-dark"
            />
          </div>
          <button type="button" class="theme-btn" id="theme-toggle-btn" aria-label="Toggle color theme">
            Dark / Light
          </button>
        </div>

        <span class="pill-badge">Partner &amp; Co-Investment Access</span>
        <h1 id="login-modal-title" class="heading-font">
          Ansanm DXM &amp; The Mahaut Experience
        </h1>
        <p id="login-modal-desc" class="subtitle">
          Sign in to explore the 120-day strategic dossier, Phase 0 discovery proposal,
          ring-fenced Hub budgets, and underwriting simulators.
        </p>

        <div
          id="login-error"
          role="alert"
          class="error-box"
          ${safeError ? '' : 'hidden'}
        >${safeError}</div>

        <form id="login-form" method="POST" action="/api/auth/login">
          <div class="field-group">
            <label for="username-input">Username</label>
            <div class="input-wrap">
              <input
                id="username-input"
                name="username"
                type="text"
                required
                autocomplete="username"
                autofocus
                placeholder="Enter username (e.g., viewer)"
                value="${safeUsername}"
              />
            </div>
          </div>

          <div class="field-group">
            <label for="password-input">Password</label>
            <div class="input-wrap">
              <input
                id="password-input"
                name="password"
                type="password"
                required
                autocomplete="current-password"
                placeholder="Enter password"
                class="password-input"
              />
              <button
                type="button"
                id="toggle-pw-btn"
                class="toggle-pw"
                aria-label="Show password"
                aria-pressed="false"
              >
                Show
              </button>
            </div>
          </div>

          <button type="submit" id="submit-btn" class="submit-btn">
            Unlock Interactive Dossier
          </button>
        </form>

        <div class="footer-note">
          Confidential partner review edition &bull; Prepared by The Ansanm Movement &amp; CDFA
        </div>
      </div>
    </main>

    <script>
      (function () {
        var htmlEl = document.documentElement;
        var themeBtn = document.getElementById('theme-toggle-btn');
        var metaEl = document.getElementById('login-theme-meta');
        function syncThemeLabel() {
          var isDark = htmlEl.getAttribute('data-theme') === 'dark';
          if (themeBtn) themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
          if (metaEl) metaEl.setAttribute('content', isDark ? '#0C0E1A' : '#F4F6FB');
        }
        syncThemeLabel();

        if (themeBtn) {
          themeBtn.addEventListener('click', function () {
            var next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', next);
            try { localStorage.setItem('ansanm-theme', next); } catch (e) {}
            syncThemeLabel();
          });
        }

        var pwInput = document.getElementById('password-input');
        var pwBtn = document.getElementById('toggle-pw-btn');
        if (pwInput && pwBtn) {
          pwBtn.addEventListener('click', function () {
            var showing = pwInput.type === 'text';
            pwInput.type = showing ? 'password' : 'text';
            pwBtn.textContent = showing ? 'Show' : 'Hide';
            pwBtn.setAttribute('aria-pressed', showing ? 'false' : 'true');
            pwBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
          });
        }

        var form = document.getElementById('login-form');
        var errorBox = document.getElementById('login-error');
        var submitBtn = document.getElementById('submit-btn');
        var userInput = document.getElementById('username-input');

        if (form) {
          form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (errorBox) {
              errorBox.hidden = true;
              errorBox.textContent = '';
            }
            if (submitBtn) {
              submitBtn.disabled = true;
              submitBtn.textContent = 'Verifying Credentials...';
            }
            fetch('/api/auth/login', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              credentials: 'same-origin',
              body: JSON.stringify({
                username: userInput ? userInput.value : '',
                password: pwInput ? pwInput.value : '',
              }),
            })
              .then(function (res) {
                return res.json().then(function (data) {
                  return { ok: res.ok, data: data };
                });
              })
              .then(function (result) {
                if (result.ok && result.data && result.data.authenticated) {
                  window.location.reload();
                  return;
                }
                if (errorBox) {
                  errorBox.textContent =
                    (result.data && result.data.error) ||
                    'Invalid username or password. Please verify your partner credentials.';
                  errorBox.hidden = false;
                }
                if (submitBtn) {
                  submitBtn.disabled = false;
                  submitBtn.textContent = 'Unlock Interactive Dossier';
                }
              })
              .catch(function () {
                if (errorBox) {
                  errorBox.textContent = 'Unable to reach authentication service. Please try again.';
                  errorBox.hidden = false;
                }
                if (submitBtn) {
                  submitBtn.disabled = false;
                  submitBtn.textContent = 'Unlock Interactive Dossier';
                }
              });
          });
        }
      })();
    </script>
  </body>
</html>`;
}

/**
 * @param {string} pathname
 * @param {string | null} acceptHeader
 */
function isHtmlDocumentRequest(pathname, acceptHeader) {
  if (pathname === '/' || pathname === '/index.html') return true;
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/images/') ||
    pathname.startsWith('/src/') ||
    pathname.startsWith('/@') ||
    pathname.startsWith('/node_modules/')
  ) {
    return false;
  }
  const lastSegment = pathname.split('/').pop() ?? '';
  if (lastSegment.includes('.')) return false;
  return !acceptHeader || acceptHeader.includes('text/html') || acceptHeader.includes('*/*');
}

/**
 * @param {number | null | undefined} [size]
 */
function buildPdfDownloadHeaders(size) {
  /** @type {Record<string, string>} */
  const headers = {
    ...privateHeaders,
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename="${DOSSIER_PDF_ASCII_FILENAME}"; filename*=UTF-8''${encodeURIComponent(DOSSIER_PDF_FILENAME)}`,
  };
  if (typeof size === 'number' && size > 0) {
    headers['Content-Length'] = String(size);
  }
  return headers;
}

/**
 * Selects the canonical or best matching PDF blob from `list()` results.
 * @param {Array<{ url: string; pathname: string; uploadedAt?: Date | string }>} blobs
 */
export function pickBestPdfBlob(blobs) {
  if (!Array.isArray(blobs) || blobs.length === 0) return null;
  const pdfs = blobs.filter(
    (b) => b && typeof b.pathname === 'string' && b.pathname.toLowerCase().endsWith('.pdf')
  );
  if (pdfs.length === 0) return null;

  const exact = pdfs.find(
    (b) =>
      b.pathname === DOSSIER_PDF_BLOB_PATHNAME ||
      b.pathname === LEGACY_DOSSIER_PDF_BLOB_PATHNAME
  );
  if (exact) return exact;

  const nonDeckPdfs = pdfs.filter((b) => !/presentation|slide|deck/i.test(b.pathname));
  const pool = nonDeckPdfs.length > 0 ? nonDeckPdfs : pdfs;

  const byNewest = [...pool].sort((a, b) => {
    const tA = a.uploadedAt ? new Date(a.uploadedAt).getTime() : 0;
    const tB = b.uploadedAt ? new Date(b.uploadedAt).getTime() : 0;
    return tB - tA;
  });

  const named = byNewest.find((b) =>
    /dossier|white[\s_-]*paper|mahaut/i.test(b.pathname)
  );
  return named || byNewest[0];
}

/**
 * Streams the Master White Paper PDF from Vercel Blob Storage (supporting both
 * private and public Blob stores), with local `../docs/*.pdf` fallback in dev.
 * @param {Request} request
 * @param {{
 *   blobToken?: string;
 *   dossierBlobUrl?: string;
 *   localPdfPath?: string | URL | null;
 *   blobClient?: {
 *     list: typeof listBlobs;
 *     get: typeof getBlob;
 *   };
 * }} [options]
 */
export async function serveDossierPdf(request, options = {}) {
  const blobToken = (options.blobToken ?? process.env.BLOB_READ_WRITE_TOKEN ?? '').trim();
  const explicitBlobUrl = (options.dossierBlobUrl ?? process.env.DOSSIER_PDF_BLOB_URL ?? '').trim();
  const hasVercelOidcStore = Boolean(
    process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID
  );
  const client = options.blobClient ?? { list: listBlobs, get: getBlob };

  if (explicitBlobUrl || blobToken || hasVercelOidcStore || options.blobClient) {
    try {
      let targetUrl = explicitBlobUrl;
      if (!targetUrl) {
        const listed = await client.list(blobToken ? { token: blobToken } : undefined);
        const best = pickBestPdfBlob(listed?.blobs ?? []);
        if (best?.url) targetUrl = best.url;
      }

      if (targetUrl) {
        /** @type {Array<'private' | 'public'>} */
        const accessOrder = targetUrl.includes('.public.blob.vercel-storage.com')
          ? ['public', 'private']
          : ['private', 'public'];

        for (const access of accessOrder) {
          try {
            const blobRes = await client.get(targetUrl, {
              access,
              ...(blobToken ? { token: blobToken } : {}),
            });
            if (blobRes && blobRes.statusCode === 200 && blobRes.stream) {
              return new Response(request.method === 'HEAD' ? null : blobRes.stream, {
                status: 200,
                headers: buildPdfDownloadHeaders(blobRes.blob?.size),
              });
            }
          } catch {
            // Try fallback access mode if store access differs
          }
        }
      }
    } catch {
      // Fall through to local file fallback (dev) or 404 message
    }
  }

  const localPdfPath =
    options.localPdfPath === undefined
      ? LOCAL_DOSSIER_CANDIDATES.find((candidate) => fs.existsSync(candidate)) ?? null
      : options.localPdfPath;
  if (localPdfPath && fs.existsSync(localPdfPath)) {
    const stat = fs.statSync(localPdfPath);
    if (request.method === 'HEAD') {
      return new Response(null, {
        status: 200,
        headers: buildPdfDownloadHeaders(stat.size),
      });
    }
    const webStream = /** @type {ReadableStream<Uint8Array>} */ (
      Readable.toWeb(fs.createReadStream(localPdfPath))
    );
    return new Response(webStream, {
      status: 200,
      headers: buildPdfDownloadHeaders(stat.size),
    });
  }

  return new Response(
    'Dossier PDF has not been uploaded to Vercel Blob Storage yet. Upload it in Vercel Dashboard -> Storage -> Blob or run "npm run upload:pdf".',
    {
      status: 404,
      headers: privateHeaders,
    }
  );
}

/**
 * Streams a local media file with HTTP Range (206 Partial Content) support for smooth MP4 playback and PDF viewing.
 * @param {Request} request
 * @param {string | URL} filePath
 * @param {string} contentType
 * @param {string} asciiFilename
 * @param {boolean} asAttachment
 */
export function streamLocalMediaFile(
  request,
  filePath,
  contentType,
  asciiFilename,
  asAttachment = false
) {
  const stat = fs.statSync(filePath);
  const totalSize = stat.size;
  const disposition = `${asAttachment ? 'attachment' : 'inline'}; filename="${asciiFilename}"`;
  const rangeHeader = request.headers.get('range');

  if (rangeHeader && request.method === 'GET') {
    const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
    if (!match) {
      return new Response(null, {
        status: 416,
        headers: {
          ...privateHeaders,
          'Content-Range': `bytes */${totalSize}`,
        },
      });
    }
    const startStr = match[1];
    const endStr = match[2];
    let start = startStr ? Number.parseInt(startStr, 10) : 0;
    let end = endStr ? Number.parseInt(endStr, 10) : totalSize - 1;
    if (!startStr && endStr) {
      const suffixLen = Number.parseInt(endStr, 10);
      start = Math.max(0, totalSize - suffixLen);
      end = totalSize - 1;
    }
    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      start >= totalSize ||
      end < start
    ) {
      return new Response(null, {
        status: 416,
        headers: {
          ...privateHeaders,
          'Content-Range': `bytes */${totalSize}`,
        },
      });
    }
    end = Math.min(end, totalSize - 1);
    const chunkSize = end - start + 1;
    const nodeStream = fs.createReadStream(filePath, { start, end });
    const webStream = /** @type {ReadableStream<Uint8Array>} */ (Readable.toWeb(nodeStream));
    return new Response(webStream, {
      status: 206,
      headers: {
        ...privateHeaders,
        'Content-Type': contentType,
        'Content-Disposition': disposition,
        'Accept-Ranges': 'bytes',
        'Content-Range': `bytes ${start}-${end}/${totalSize}`,
        'Content-Length': String(chunkSize),
      },
    });
  }

  /** @type {Record<string, string>} */
  const headers = {
    ...privateHeaders,
    'Content-Type': contentType,
    'Content-Disposition': disposition,
    'Accept-Ranges': 'bytes',
    'Content-Length': String(totalSize),
  };

  if (request.method === 'HEAD') {
    return new Response(null, { status: 200, headers });
  }
  const webStream = /** @type {ReadableStream<Uint8Array>} */ (
    Readable.toWeb(fs.createReadStream(filePath))
  );
  return new Response(webStream, { status: 200, headers });
}

/**
 * @param {Array<{ url: string; downloadUrl?: string; pathname: string; uploadedAt?: Date | string }>} blobs
 * @param {string} canonicalPathname
 * @param {string} extension
 * @param {RegExp} preferredPattern
 */
export function pickBestMediaBlob(blobs, canonicalPathname, extension, preferredPattern) {
  if (!Array.isArray(blobs) || blobs.length === 0) return null;
  const matchingExt = blobs.filter(
    (b) => b && typeof b.pathname === 'string' && b.pathname.toLowerCase().endsWith(extension)
  );
  if (matchingExt.length === 0) return null;

  const exact = matchingExt.find((b) => b.pathname === canonicalPathname);
  if (exact) return exact;

  const byNewest = [...matchingExt].sort((a, b) => {
    const tA = a.uploadedAt ? new Date(a.uploadedAt).getTime() : 0;
    const tB = b.uploadedAt ? new Date(b.uploadedAt).getTime() : 0;
    return tB - tA;
  });

  return byNewest.find((b) => preferredPattern.test(b.pathname)) || null;
}

/**
 * Serves Overview Video or Slide Deck PDF from Vercel Blob (redirecting to CDN for public stores,
 * streaming for private stores) or local `../docs/interactive-dossier-digital-assets/*` fallback.
 * @param {Request} request
 * @param {{
 *   kind: 'video' | 'presentation';
 *   explicitBlobUrl?: string;
 *   localFilePath?: string | URL | null;
 *   blobToken?: string;
 *   blobClient?: {
 *     list: typeof listBlobs;
 *     get: typeof getBlob;
 *   };
 * }} cfg
 */
export async function serveProtectedMediaAsset(request, cfg) {
  const reqUrl = new URL(request.url);
  const asAttachment = reqUrl.searchParams.get('download') === '1';
  const isVideo = cfg.kind === 'video';
  const contentType = isVideo ? 'video/mp4' : 'application/pdf';
  const asciiFilename = isVideo ? OVERVIEW_VIDEO_FILENAME : PRESENTATION_PDF_FILENAME;
  const canonicalPathname = isVideo
    ? OVERVIEW_VIDEO_BLOB_PATHNAME
    : PRESENTATION_PDF_BLOB_PATHNAME;
  const ext = isVideo ? '.mp4' : '.pdf';
  const preferredPattern = isVideo
    ? /video|dxm|master|overview/i
    : /presentation|strategic[\s_-]*roadmap|ansanm[\s_-]*dxm/i;

  const blobToken = (cfg.blobToken ?? process.env.BLOB_READ_WRITE_TOKEN ?? '').trim();
  const explicitUrl = (cfg.explicitBlobUrl ?? '').trim();
  const hasVercelOidcStore = Boolean(
    process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID
  );
  const client = cfg.blobClient ?? { list: listBlobs, get: getBlob };

  if (explicitUrl || blobToken || hasVercelOidcStore || cfg.blobClient) {
    try {
      let targetUrl = explicitUrl;
      let targetDownloadUrl = '';
      if (!targetUrl) {
        const listed = await client.list(blobToken ? { token: blobToken } : undefined);
        const best = pickBestMediaBlob(
          listed?.blobs ?? [],
          canonicalPathname,
          ext,
          preferredPattern
        );
        if (best?.url) {
          targetUrl = best.url;
          targetDownloadUrl = best.downloadUrl || '';
        }
      }

      if (targetUrl) {
        if (targetUrl.includes('.public.blob.vercel-storage.com')) {
          const redirectTarget = asAttachment
            ? targetDownloadUrl ||
              `${targetUrl}${targetUrl.includes('?') ? '&' : '?'}download=1`
            : targetUrl;
          return new Response(null, {
            status: 307,
            headers: {
              ...privateHeaders,
              Location: redirectTarget,
            },
          });
        }

        for (const access of /** @type {const} */ (['private', 'public'])) {
          try {
            const blobRes = await client.get(targetUrl, {
              access,
              ...(blobToken ? { token: blobToken } : {}),
            });
            if (blobRes && blobRes.statusCode === 200 && blobRes.stream) {
              /** @type {Record<string, string>} */
              const headers = {
                ...privateHeaders,
                'Content-Type': contentType,
                'Content-Disposition': `${
                  asAttachment ? 'attachment' : 'inline'
                }; filename="${asciiFilename}"`,
              };
              if (typeof blobRes.blob?.size === 'number' && blobRes.blob.size > 0) {
                headers['Content-Length'] = String(blobRes.blob.size);
              }
              return new Response(request.method === 'HEAD' ? null : blobRes.stream, {
                status: 200,
                headers,
              });
            }
          } catch {
            // Try fallback access mode
          }
        }
      }
    } catch {
      // Fall through to local file fallback
    }
  }

  const localPath =
    cfg.localFilePath === undefined
      ? (isVideo ? LOCAL_VIDEO_CANDIDATES : LOCAL_PRESENTATION_CANDIDATES).find((candidate) =>
          fs.existsSync(candidate)
        ) ?? null
      : cfg.localFilePath;
  if (localPath && fs.existsSync(localPath)) {
    return streamLocalMediaFile(request, localPath, contentType, asciiFilename, asAttachment);
  }

  return new Response(
    `${asciiFilename} has not been uploaded to Vercel Blob Storage yet. Upload it in Vercel Dashboard -> Storage -> Blob or run "npm run upload:assets".`,
    {
      status: 404,
      headers: privateHeaders,
    }
  );
}

/**
 * @param {Request} request
 */
async function parseCredentialsBody(request) {
  const contentType = (request.headers.get('content-type') ?? '').toLowerCase();
  const rawBody = await request.text();
  if (!rawBody) return { username: '', password: '' };

  if (contentType.includes('application/json')) {
    try {
      const parsed = JSON.parse(rawBody);
      return {
        username: String(parsed?.username ?? ''),
        password: String(parsed?.password ?? ''),
      };
    } catch {
      return { username: '', password: '' };
    }
  }

  const params = new URLSearchParams(rawBody);
  return {
    username: params.get('username') ?? '',
    password: params.get('password') ?? '',
  };
}

/**
 * Evaluates a Web Standard `Request`. Returns a `Response` when handled/denied,
 * or `null` when the request is authenticated (or a public login brand logo) and should pass through.
 * @param {Request} request
 * @param {{
 *   users?: unknown;
 *   usersFilePath?: string | URL | null;
 *   siteUsersJson?: string;
 *   sitePassword?: string;
 *   sessionSecret?: string;
 * }} [options]
 * @returns {Promise<Response | null>}
 */
export async function handleSiteRequest(request, options = {}) {
  const url = new URL(request.url);
  const { pathname } = url;
  const users = resolveUsers(options);

  if (users.length === 0) {
    if (pathname.startsWith('/api/auth/')) {
      return new Response(
        JSON.stringify({ authenticated: false, error: 'Site user credentials are not configured.' }),
        {
          status: 503,
          headers: { ...privateHeaders, 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }
    return new Response('Site user credentials are not configured.', {
      status: 503,
      headers: privateHeaders,
    });
  }

  const signingKey = deriveSigningKey(users, options.sessionSecret);
  const isSecure =
    url.protocol === 'https:' ||
    (request.headers.get('x-forwarded-proto') ?? '').split(',')[0].trim() === 'https';
  const sessionToken = readCookie(request.headers.get('cookie'), SESSION_COOKIE_NAME);
  const session = verifySessionToken(sessionToken, users, signingKey);

  if (pathname === '/api/auth/session' && request.method === 'GET') {
    if (session) {
      return new Response(
        JSON.stringify({
          authenticated: true,
          username: session.username,
          displayName: session.displayName,
        }),
        {
          status: 200,
          headers: { ...privateHeaders, 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }
    return new Response(JSON.stringify({ authenticated: false }), {
      status: 401,
      headers: { ...privateHeaders, 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  if (pathname === '/api/auth/login' && request.method === 'POST') {
    const { username, password } = await parseCredentialsBody(request);
    const matched = authenticateCredentials(users, username, password, signingKey);
    const prefersJson =
      (request.headers.get('accept') ?? '').includes('application/json') ||
      (request.headers.get('content-type') ?? '').includes('application/json');

    if (matched) {
      const newToken = createSessionToken(matched, signingKey);
      const setCookie = formatSessionCookie(newToken, isSecure, SESSION_TTL_MS / 1000);
      if (prefersJson) {
        return new Response(
          JSON.stringify({
            authenticated: true,
            username: matched.username,
            displayName: matched.displayName,
          }),
          {
            status: 200,
            headers: {
              ...privateHeaders,
              'Content-Type': 'application/json; charset=utf-8',
              'Set-Cookie': setCookie,
            },
          }
        );
      }
      return new Response(null, {
        status: 303,
        headers: {
          ...privateHeaders,
          Location: '/',
          'Set-Cookie': setCookie,
        },
      });
    }

    const errorMsg = 'Invalid username or password. Please verify your partner credentials.';
    if (prefersJson) {
      return new Response(JSON.stringify({ authenticated: false, error: errorMsg }), {
        status: 401,
        headers: { ...privateHeaders, 'Content-Type': 'application/json; charset=utf-8' },
      });
    }
    return new Response(renderLoginModalPage(errorMsg, username), {
      status: 401,
      headers: { ...privateHeaders, 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  if (pathname === '/api/auth/logout' && request.method === 'POST') {
    const clearCookie = formatSessionCookie('', isSecure, 0);
    const prefersJson =
      (request.headers.get('accept') ?? '').includes('application/json') ||
      (request.headers.get('content-type') ?? '').includes('application/json');
    if (prefersJson) {
      return new Response(JSON.stringify({ authenticated: false }), {
        status: 200,
        headers: {
          ...privateHeaders,
          'Content-Type': 'application/json; charset=utf-8',
          'Set-Cookie': clearCookie,
        },
      });
    }
    return new Response(null, {
      status: 303,
      headers: {
        ...privateHeaders,
        Location: '/',
        'Set-Cookie': clearCookie,
      },
    });
  }

  if ((request.method === 'GET' || request.method === 'HEAD') && PUBLIC_LOGIN_BRAND_PATHS.has(pathname)) {
    return null;
  }

  if (session) {
    if (request.method === 'GET' || request.method === 'HEAD') {
      if (pathname === '/api/dossier-pdf') {
        return serveDossierPdf(request, options);
      }
      if (pathname === '/api/overview-video') {
        return serveProtectedMediaAsset(request, {
          kind: 'video',
          explicitBlobUrl:
            options.overviewVideoBlobUrl ?? process.env.OVERVIEW_VIDEO_BLOB_URL,
          localFilePath: options.localVideoPath,
          blobToken: options.blobToken,
          blobClient: options.blobClient,
        });
      }
      if (pathname === '/api/presentation-pdf') {
        return serveProtectedMediaAsset(request, {
          kind: 'presentation',
          explicitBlobUrl:
            options.presentationBlobUrl ?? process.env.PRESENTATION_PDF_BLOB_URL,
          localFilePath: options.localPresentationPath,
          blobToken: options.blobToken,
          blobClient: options.blobClient,
        });
      }
    }
    return null;
  }

  if (
    (request.method === 'GET' || request.method === 'HEAD') &&
    isHtmlDocumentRequest(pathname, request.headers.get('accept'))
  ) {
    return new Response(request.method === 'HEAD' ? null : renderLoginModalPage(), {
      status: 401,
      headers: { ...privateHeaders, 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  return new Response('Sign in via the modal login page to access the dossier.', {
    status: 401,
    headers: privateHeaders,
  });
}

/** @param {Request} request */
export default async function middleware(request) {
  const response = await handleSiteRequest(request);
  return response ?? next({ headers: privateHeaders });
}

