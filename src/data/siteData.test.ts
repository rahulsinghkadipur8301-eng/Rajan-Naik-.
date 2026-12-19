import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JOURNEY_CHAPTERS } from './journey.ts';
import { DEVELOPMENT_PROJECTS } from './projects.ts';
import { HOME_STATS, ELECTION_HISTORY } from './profile.ts';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v as Record<string, unknown>, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

test('journey contains exactly 15 unique ordered chapters', () => {
  assert.equal(JOURNEY_CHAPTERS.length, 15);
  const ids = JOURNEY_CHAPTERS.map((c) => c.id);
  assert.equal(new Set(ids).size, 15);
  for (const chapter of JOURNEY_CHAPTERS) {
    assert.ok(chapter.title.en && chapter.title.mr && chapter.title.hi);
    assert.ok(chapter.description.en && chapter.description.mr && chapter.description.hi);
  }
});

test('development tracker contains exactly 13 verified records with unique slugs', () => {
  assert.equal(DEVELOPMENT_PROJECTS.length, 13);
  const slugs = DEVELOPMENT_PROJECTS.map((p) => p.slug);
  assert.equal(new Set(slugs).size, 13);
  for (const proj of DEVELOPMENT_PROJECTS) {
    assert.equal(proj.budget, null, `${proj.slug} should not fabricate budget`);
    assert.equal(proj.completionPercentage, null, `${proj.slug} should not fabricate completion %`);
    assert.ok(proj.title.en && proj.title.mr && proj.title.hi);
  }
});

test('verified homepage statistics and electoral history match records', () => {
  assert.equal(HOME_STATS.length, 4);
  assert.equal(HOME_STATS[0].value, 165113);
  assert.equal(HOME_STATS[1].value, 36875);
  assert.equal(HOME_STATS[2].value, 132);
  assert.equal(HOME_STATS[3].value, 2024);
  assert.ok(ELECTION_HISTORY.length >= 2);
});

test('EN, MR, and HI translation files have 100% key parity', () => {
  const en = JSON.parse(fs.readFileSync(path.resolve('src/locales/en.json'), 'utf8'));
  const mr = JSON.parse(fs.readFileSync(path.resolve('src/locales/mr.json'), 'utf8'));
  const hi = JSON.parse(fs.readFileSync(path.resolve('src/locales/hi.json'), 'utf8'));

  const enKeys = flattenKeys(en);
  const mrKeys = flattenKeys(mr);
  const hiKeys = flattenKeys(hi);

  assert.deepEqual(mrKeys, enKeys, 'mr.json keys differ from en.json');
  assert.deepEqual(hiKeys, enKeys, 'hi.json keys differ from en.json');
});

test('Manogat PDF and local PDF.js worker assets exist in public/', () => {
  assert.ok(fs.existsSync(path.resolve('public/documents/Rajan_Naik_Manogat.pdf')));
  assert.ok(fs.existsSync(path.resolve('public/pdf.worker.min.mjs')));
});
