import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('admin settings screen persists to /api/admin/settings', () => {
  const src = fs.readFileSync(new URL('../screens/AdminSettingsScreen.tsx', import.meta.url), 'utf8');
  assert.match(src, /\/api\/admin\/settings/);
  assert.match(src, /save/);
});

test('admin app settings endpoint references system_settings in server', () => {
  const serverSrc = fs.readFileSync(new URL('../../diaal-main/server.ts', import.meta.url), 'utf8');
  assert.match(serverSrc, /system_settings/);
  assert.match(serverSrc, /app\.put\('\/api\/admin\/settings'/);
  assert.match(serverSrc, /app\.get\('\/api\/admin\/settings'/);
});
