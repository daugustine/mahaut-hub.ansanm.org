import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { test } from 'node:test';
import middleware from '../middleware.js';

test('the site gate covers the page and direct assets and fails closed', () => {
  const previous = process.env.SITE_PASSWORD;
  const password = randomBytes(24).toString('base64url');
  const login = (value) => `Basic ${Buffer.from(`viewer:${value}`).toString('base64')}`;
  const request = (path, authorization) => middleware(new Request(`https://example.test${path}`, {
    headers: authorization ? { authorization } : {},
  }));

  try {
    delete process.env.SITE_PASSWORD;
    assert.equal(request('/', login(password)).status, 503);

    process.env.SITE_PASSWORD = password;
    for (const path of ['/', '/assets/app.js', '/images/ccac-logo.svg']) {
      for (const authorization of [undefined, 'Bearer invalid', login(`${password}!`)]) {
        const denied = request(path, authorization);
        assert.equal(denied.status, 401);
        assert.match(denied.headers.get('www-authenticate'), /^Basic /);
        assert.match(denied.headers.get('cache-control'), /no-store/);
      }

      const allowed = request(path, login(password));
      assert.equal(allowed.headers.get('x-middleware-next'), '1');
      assert.match(allowed.headers.get('cache-control'), /no-store/);
    }
  } finally {
    if (previous === undefined) delete process.env.SITE_PASSWORD;
    else process.env.SITE_PASSWORD = previous;
  }
});
