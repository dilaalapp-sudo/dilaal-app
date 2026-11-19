import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('admin app shell and key screens exist', () => {
  for (const p of [
    'App.tsx',
    'screens/AdminDashboardScreen.tsx',
    'screens/AdminSettingsScreen.tsx',
    'screens/AdminListingsScreen.tsx',
    'screens/AdminUsersScreen.tsx',
    'README.md',
  ]) {
    assert.ok(fs.existsSync(new URL('../' + p, import.meta.url)), `missing ${p}`);
  }
});

test('admin settings screen includes save action', () => {
  const src = fs.readFileSync(new URL('../screens/AdminSettingsScreen.tsx', import.meta.url), 'utf8');
  assert.match(src, /Save settings/);
  assert.match(src, /\/api\/admin\/settings/);
});
