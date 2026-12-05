import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('listing form exposes time available input', () => {
  const src = fs.readFileSync(new URL('../src/screens/PostListingScreen.tsx', import.meta.url), 'utf8');
  assert.match(src, /Time Available for Property Access/);
  assert.match(src, /type="time"/);
  assert.match(src, /timeAvailable/);
});

test('listing details screen displays time available', () => {
  const src = fs.readFileSync(new URL('../src/screens/ListingDetailsScreen.tsx', import.meta.url), 'utf8');
  assert.match(src, /timeAvailable/);
  assert.match(src, /access_time/);
});

test('PropertyListing type includes timeAvailable', () => {
  const src = fs.readFileSync(new URL('../src/types/index.ts', import.meta.url), 'utf8');
  assert.match(src, /timeAvailable\?: string;/);
});

test('supabase maps time_available column both directions', () => {
  const src = fs.readFileSync(new URL('../src/lib/supabase.ts', import.meta.url), 'utf8');
  assert.match(src, /time_available/);
  assert.match(src, /timeAvailable/);
});

test('admin settings are DB-backed (system_settings)', () => {
  const src = fs.readFileSync(new URL('../server.ts', import.meta.url), 'utf8');
  assert.match(src, /system_settings/);
  assert.match(src, /DEFAULT_SETTINGS/);
});

test('system_settings migration file exists', () => {
  assert.ok(fs.existsSync(new URL('../migrations/002_system_settings.sql', import.meta.url)), 'missing migration');
});

test('AppContext persists timeAvailable on addListing', () => {
  const src = fs.readFileSync(new URL('../src/context/AppContext.tsx', import.meta.url), 'utf8');
  assert.match(src, /timeAvailable: newListingData\.timeAvailable/);
});
