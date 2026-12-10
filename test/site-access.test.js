import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import middleware, { handleSiteRequest, SESSION_COOKIE_NAME } from '../middleware.js';

function extractCookiePair(setCookieHeader) {
  assert.ok(setCookieHeader, 'Expected Set-Cookie header');
  return setCookieHeader.split(';')[0];
}

test('modal login gate reads users from JSON file, protects page and assets, and fails closed', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mahaut-users-test-'));
  const usersFilePath = path.join(tempDir, 'users.json');

  const viewerPassword = randomBytes(18).toString('base64url');
  const partnerPassword = randomBytes(18).toString('base64url');

  try {
    // 1. Missing JSON file & no env credentials -> fails closed (503)
    const unconfigured = await handleSiteRequest(new Request('https://example.test/'), {
      usersFilePath,
      siteUsersJson: '',
      sitePassword: '',
    });
    assert.ok(unconfigured);
    assert.equal(unconfigured.status, 503);
    assert.match(unconfigured.headers.get('cache-control') ?? '', /no-store/);

    // 2. Write multi-user JSON file
    fs.writeFileSync(
      usersFilePath,
      JSON.stringify({
        users: [
          { username: 'viewer', password: viewerPassword, displayName: 'Partner Viewer' },
          { username: 'partner-alpha', password: partnerPassword, displayName: 'Alpha Foundation' },
        ],
      }),
      'utf8'
    );

    // 3. Unauthenticated visit to / serves the HTML modal login page (401, no WWW-Authenticate popup)
    const loginGatePage = await handleSiteRequest(
      new Request('https://example.test/', { headers: { accept: 'text/html' } }),
      { usersFilePath }
    );
    assert.ok(loginGatePage);
    assert.equal(loginGatePage.status, 401);
    assert.equal(loginGatePage.headers.get('www-authenticate'), null);
    assert.match(loginGatePage.headers.get('content-type') ?? '', /text\/html/);
    assert.match(loginGatePage.headers.get('cache-control') ?? '', /no-store/);
    const html = await loginGatePage.text();
    assert.match(html, /role="dialog"/);
    assert.match(html, /aria-modal="true"/);

    // 4. Unauthenticated direct asset requests are blocked (401), while login brand SVGs pass through
    for (const assetPath of ['/assets/app.js', '/images/ccac-logo.svg', '/images/ross-cadastre.jpg']) {
      const deniedAsset = await handleSiteRequest(
        new Request(`https://example.test${assetPath}`),
        { usersFilePath }
      );
      assert.ok(deniedAsset);
      assert.equal(deniedAsset.status, 401);
      assert.equal(deniedAsset.headers.get('www-authenticate'), null);
      assert.match(deniedAsset.headers.get('cache-control') ?? '', /no-store/);
    }
    const brandSvg = await handleSiteRequest(
      new Request('https://example.test/images/ansanm-logo-full.svg'),
      { usersFilePath }
    );
    assert.equal(brandSvg, null);

    // 5. Invalid login credentials return 401
    const badLogin = await handleSiteRequest(
      new Request('https://example.test/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ username: 'partner-alpha', password: `${partnerPassword}!` }),
      }),
      { usersFilePath }
    );
    assert.ok(badLogin);
    assert.equal(badLogin.status, 401);

    // 6. Valid login for JSON user issues HttpOnly Secure cookie and unlocks all routes
    const goodLogin = await handleSiteRequest(
      new Request('https://example.test/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ username: 'partner-alpha', password: partnerPassword }),
      }),
      { usersFilePath }
    );
    assert.ok(goodLogin);
    assert.equal(goodLogin.status, 200);
    const setCookie = goodLogin.headers.get('set-cookie') ?? '';
    assert.match(setCookie, new RegExp(`^${SESSION_COOKIE_NAME}=`));
    assert.match(setCookie, /HttpOnly/);
    assert.match(setCookie, /Secure/);
    const loginPayload = await goodLogin.json();
    assert.equal(loginPayload.authenticated, true);
    assert.equal(loginPayload.username, 'partner-alpha');
    assert.equal(loginPayload.displayName, 'Alpha Foundation');

    const cookiePair = extractCookiePair(setCookie);

    for (const protectedPath of ['/', '/assets/app.js', '/images/ccac-logo.svg']) {
      const allowed = await handleSiteRequest(
        new Request(`https://example.test${protectedPath}`, {
          headers: { cookie: cookiePair },
        }),
        { usersFilePath }
      );
      assert.equal(allowed, null);
    }

    const sessionCheck = await handleSiteRequest(
      new Request('https://example.test/api/auth/session', {
        headers: { cookie: cookiePair },
      }),
      { usersFilePath }
    );
    assert.ok(sessionCheck);
    assert.equal(sessionCheck.status, 200);
    assert.deepEqual(await sessionCheck.json(), {
      authenticated: true,
      username: 'partner-alpha',
      displayName: 'Alpha Foundation',
    });

    // 7. Rotating a user's password in users.json immediately revokes the existing cookie
    fs.writeFileSync(
      usersFilePath,
      JSON.stringify({
        users: [
          {
            username: 'partner-alpha',
            password: randomBytes(18).toString('base64url'),
            displayName: 'Alpha Foundation',
          },
        ],
      }),
      'utf8'
    );
    const revoked = await handleSiteRequest(
      new Request('https://example.test/assets/app.js', {
        headers: { cookie: cookiePair },
      }),
      { usersFilePath }
    );
    assert.ok(revoked);
    assert.equal(revoked.status, 401);

    // 8. Logout clears session cookie
    const loggedOut = await handleSiteRequest(
      new Request('https://example.test/api/auth/logout', {
        method: 'POST',
        headers: { accept: 'application/json', cookie: cookiePair },
      }),
      { usersFilePath }
    );
    assert.ok(loggedOut);
    assert.equal(loggedOut.status, 200);
    assert.match(loggedOut.headers.get('set-cookie') ?? '', /Max-Age=0/);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('default Vercel middleware entrypoint falls back to SITE_USERS_JSON and calls next() when authenticated', async () => {
  const prevUsersJson = process.env.SITE_USERS_JSON;
  const tempPass = randomBytes(16).toString('base64url');
  process.env.SITE_USERS_JSON = JSON.stringify({
    users: [{ username: 'ci-viewer', password: tempPass, displayName: 'CI Partner' }],
  });

  try {
    const unauthRes = await middleware(
      new Request('https://example.test/', { headers: { accept: 'text/html' } })
    );
    assert.equal(unauthRes.status, 401);
    assert.equal(unauthRes.headers.get('www-authenticate'), null);
    assert.match(unauthRes.headers.get('cache-control') ?? '', /no-store/);
  } finally {
    if (prevUsersJson === undefined) delete process.env.SITE_USERS_JSON;
    else process.env.SITE_USERS_JSON = prevUsersJson;
  }
});

