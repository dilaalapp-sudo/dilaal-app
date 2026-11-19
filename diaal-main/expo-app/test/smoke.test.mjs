import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('expo app key files exist', () => {
  for (const p of [
    'package.json',
    'App.tsx',
    'src/screens/HomeScreen.tsx',
    'src/components/BottomNav.tsx',
    'src/components/Header.tsx',
    'README.md',
  ]) {
    assert.ok(fs.existsSync(new URL('../' + p, import.meta.url)), `missing ${p}`);
  }
});

test('expo home screen shows matchmaker and near you sections', () => {
  const src = fs.readFileSync(new URL('../src/screens/HomeScreen.tsx', import.meta.url), 'utf8');
  assert.match(src, /Broker Matchmaker|brokerMatchmaker/);
  assert.match(src, /Near You|nearYou/);
});
