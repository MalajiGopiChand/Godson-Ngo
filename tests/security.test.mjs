import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBlockedProbe } from '../lib/security.mjs';
test('secret-file and unused CMS probes are blocked, including encoded paths', () => {
  for (const path of ['/.env','/.env.local','/.git/config','/%2eenv','/WP-LOGIN.php','/wp-admin/install.php','/xmlrpc.php']) assert.equal(isBlockedProbe(path), true, path);
  for (const path of ['/','/admin/login','/auth/callback','/api/google-reviews','/api/media/archive.jpg','/news/environment-day','/services/a-greener-community']) assert.equal(isBlockedProbe(path), false, path);
});
