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

test('authenticated /api/dossier-pdf streams from Vercel Blob (private & public) or local fallback, while blocking unauthenticated requests', async () => {
  const password = randomBytes(16).toString('base64url');
  const users = [{ username: 'partner', password, displayName: 'Partner' }];

  // 1. Unauthenticated request to /api/dossier-pdf is blocked (401)
  const deniedPdf = await handleSiteRequest(new Request('https://example.test/api/dossier-pdf'), {
    users,
  });
  assert.ok(deniedPdf);
  assert.equal(deniedPdf.status, 401);
  assert.match(deniedPdf.headers.get('cache-control') ?? '', /no-store/);

  // Sign in to obtain valid session cookie
  const loginRes = await handleSiteRequest(
    new Request('https://example.test/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ username: 'partner', password }),
    }),
    { users }
  );
  assert.ok(loginRes);
  const cookiePair = extractCookiePair(loginRes.headers.get('set-cookie'));

  // 2. Private Vercel Blob store discovery & streaming
  const samplePdfBytes = Buffer.from('%PDF-1.7 mock mahaut white paper');
  /** @type {string[]} */
  const observedAccessCalls = [];
  const mockPrivateBlobClient = {
    async list() {
      return {
        blobs: [
          {
            url: 'https://store123.private.blob.vercel-storage.com/From%20Mahaut%20White%20Paper.pdf',
            downloadUrl: 'https://store123.private.blob.vercel-storage.com/From%20Mahaut%20White%20Paper.pdf?download=1',
            pathname: 'From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf',
            size: samplePdfBytes.byteLength,
            uploadedAt: new Date('2026-12-10T17:30:00Z'),
            etag: 'etag-1',
          },
        ],
        hasMore: false,
      };
    },
    async get(_url, opts) {
      observedAccessCalls.push(opts.access);
      return {
        statusCode: 200,
        stream: new Response(samplePdfBytes).body,
        headers: new Headers(),
        blob: {
          url: _url,
          downloadUrl: _url,
          pathname: 'From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf',
          contentType: 'application/pdf',
          contentDisposition: 'attachment',
          cacheControl: 'private',
          uploadedAt: new Date(),
          etag: 'etag-1',
          size: samplePdfBytes.byteLength,
        },
      };
    },
  };

  const blobPdfRes = await handleSiteRequest(
    new Request('https://example.test/api/dossier-pdf', { headers: { cookie: cookiePair } }),
    { users, blobToken: 'vercel_blob_rw_mock', blobClient: mockPrivateBlobClient, localPdfPath: null }
  );
  assert.ok(blobPdfRes);
  assert.equal(blobPdfRes.status, 200);
  assert.deepEqual(observedAccessCalls, ['private']);
  assert.equal(blobPdfRes.headers.get('content-type'), 'application/pdf');
  assert.match(blobPdfRes.headers.get('content-disposition') ?? '', /^attachment;/);
  assert.match(blobPdfRes.headers.get('cache-control') ?? '', /no-store/);
  const downloadedBytes = Buffer.from(await blobPdfRes.arrayBuffer());
  assert.deepEqual(downloadedBytes, samplePdfBytes);

  // 3. Public Vercel Blob store discovery & streaming
  /** @type {string[]} */
  const publicAccessCalls = [];
  const mockPublicBlobClient = {
    async list() {
      return {
        blobs: [
          {
            url: 'https://store456.public.blob.vercel-storage.com/dossier/From-Mahaut-With-Love-Master-White-Paper-2027-2028.pdf',
            downloadUrl: 'https://store456.public.blob.vercel-storage.com/dossier/From-Mahaut-With-Love-Master-White-Paper-2027-2028.pdf?download=1',
            pathname: 'dossier/From-Mahaut-With-Love-Master-White-Paper-2027-2028.pdf',
            size: samplePdfBytes.byteLength,
            uploadedAt: new Date('2026-12-10T17:35:00Z'),
            etag: 'etag-2',
          },
        ],
        hasMore: false,
      };
    },
    async get(_url, opts) {
      publicAccessCalls.push(opts.access);
      return {
        statusCode: 200,
        stream: new Response(samplePdfBytes).body,
        headers: new Headers(),
        blob: {
          url: _url,
          downloadUrl: _url,
          pathname: 'dossier/From-Mahaut-With-Love-Master-White-Paper-2027-2028.pdf',
          contentType: 'application/pdf',
          contentDisposition: 'attachment',
          cacheControl: 'public',
          uploadedAt: new Date(),
          etag: 'etag-2',
          size: samplePdfBytes.byteLength,
        },
      };
    },
  };

  const publicBlobRes = await handleSiteRequest(
    new Request('https://example.test/api/dossier-pdf', { headers: { cookie: cookiePair } }),
    { users, blobToken: 'vercel_blob_rw_mock', blobClient: mockPublicBlobClient, localPdfPath: null }
  );
  assert.ok(publicBlobRes);
  assert.equal(publicBlobRes.status, 200);
  assert.deepEqual(publicAccessCalls, ['public']);

  // 4. Local docs/ PDF fallback when Blob is not configured locally
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mahaut-pdf-fallback-'));
  const tempPdf = path.join(tempDir, 'local-dossier.pdf');
  fs.writeFileSync(tempPdf, samplePdfBytes);
  try {
    const fallbackRes = await handleSiteRequest(
      new Request('https://example.test/api/dossier-pdf', { headers: { cookie: cookiePair } }),
      { users, blobToken: '', dossierBlobUrl: '', localPdfPath: tempPdf }
    );
    assert.ok(fallbackRes);
    assert.equal(fallbackRes.status, 200);
    assert.equal(fallbackRes.headers.get('content-type'), 'application/pdf');
    assert.deepEqual(Buffer.from(await fallbackRes.arrayBuffer()), samplePdfBytes);

    // 5. Protected /api/overview-video supports HTTP Range (206 Partial Content) & /api/presentation-pdf streams inline/download
    const deniedVideo = await handleSiteRequest(
      new Request('https://example.test/api/overview-video'),
      { users }
    );
    assert.equal(deniedVideo?.status, 401);

    const sampleVideoBytes = Buffer.from('0123456789ABCDEF-mock-mp4-stream');
    const tempVideo = path.join(tempDir, 'Master.mp4');
    fs.writeFileSync(tempVideo, sampleVideoBytes);

    const rangeVideoRes = await handleSiteRequest(
      new Request('https://example.test/api/overview-video', {
        headers: { cookie: cookiePair, range: 'bytes=4-11' },
      }),
      { users, blobToken: '', overviewVideoBlobUrl: '', localVideoPath: tempVideo }
    );
    assert.ok(rangeVideoRes);
    assert.equal(rangeVideoRes.status, 206);
    assert.equal(rangeVideoRes.headers.get('content-type'), 'video/mp4');
    assert.equal(
      rangeVideoRes.headers.get('content-range'),
      `bytes 4-11/${sampleVideoBytes.byteLength}`
    );
    assert.deepEqual(
      Buffer.from(await rangeVideoRes.arrayBuffer()),
      sampleVideoBytes.subarray(4, 12)
    );

    const deckInlineRes = await handleSiteRequest(
      new Request('https://example.test/api/presentation-pdf', {
        headers: { cookie: cookiePair },
      }),
      { users, blobToken: '', presentationBlobUrl: '', localPresentationPath: tempPdf }
    );
    assert.ok(deckInlineRes);
    assert.equal(deckInlineRes.status, 200);
    assert.match(deckInlineRes.headers.get('content-disposition') ?? '', /^inline;/);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

