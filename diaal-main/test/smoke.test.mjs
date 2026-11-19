import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('web app key files exist', () => {
  for (const p of [
    'package.json',
    'server.ts',
    'src/App.tsx',
    'src/screens/HomeScreen.tsx',
    'src/screens/DealTrackerScreen.tsx',
    'README.md',
  ]) {
    assert.ok(fs.existsSync(new URL('../' + p, import.meta.url)), `missing ${p}`);
  }
});

test('server exposes admin settings endpoints', () => {
  const src = fs.readFileSync(new URL('../server.ts', import.meta.url), 'utf8');
  assert.match(src, /app\.get\('\/api\/admin\/settings'/);
  assert.match(src, /app\.put\('\/api\/admin\/settings'/);
});
