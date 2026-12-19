import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_WALL_ROWS,
  COMPACT_SECTIONS,
  ORDERED_COMPACT_PHOTOS,
  computeJustifiedRow,
} from './compactManifest.ts';
import { COMPACT_TRANSLATIONS } from './compactTranslations.ts';

describe('compactManifest invariants', () => {
  it('has exactly 7 editorial sections with 8 unique photos each totaling 56 unique IDs', () => {
    assert.equal(COMPACT_SECTIONS.length, 7);
    const seen = new Set<number>();
    for (const sec of COMPACT_SECTIONS) {
      assert.equal(sec.row1Ids.length, 4, `section ${sec.id} row1 must have 4 photos`);
      assert.equal(sec.row2Ids.length, 4, `section ${sec.id} row2 must have 4 photos`);
      for (const id of [...sec.row1Ids, ...sec.row2Ids]) {
        assert.ok(id >= 1 && id <= 56, `photo id ${id} out of range`);
        assert.ok(!seen.has(id), `duplicate foreground photo id ${id}`);
        seen.add(id);
      }
    }
    assert.equal(seen.size, 56);
    assert.equal(ORDERED_COMPACT_PHOTOS.length, 56);
  });

  it('has exact 4 × 14 moving background wall containing all 56 unique IDs', () => {
    assert.equal(BACKGROUND_WALL_ROWS.length, 4);
    const seen = new Set<number>();
    for (const row of BACKGROUND_WALL_ROWS) {
      assert.equal(row.photoIds.length, 14);
      for (const id of row.photoIds) {
        assert.ok(id >= 1 && id <= 56);
        assert.ok(!seen.has(id), `duplicate background wall photo id ${id}`);
        seen.add(id);
      }
    }
    assert.equal(seen.size, 56);
  });

  it('preserves natural aspect ratios in computeJustifiedRow', () => {
    const res = computeJustifiedRow([4 / 3, 3 / 4, 16 / 9, 1], 800, 10, 260);
    assert.equal(res.widths.length, 4);
    assert.ok(res.height > 0 && res.height <= 260);
    assert.ok(Math.abs(res.widths[0] / res.height - 4 / 3) < 0.001);
    assert.ok(Math.abs(res.widths[1] / res.height - 3 / 4) < 0.001);
  });

  it('contains all 7 section translations across mr, hi, and en', () => {
    for (const lang of ['mr', 'hi', 'en'] as const) {
      const dict = COMPACT_TRANSLATIONS[lang];
      for (const sec of COMPACT_SECTIONS) {
        assert.ok(dict.sections[sec.id].title.length > 0);
        assert.ok(dict.sections[sec.id].row1Heading.length > 0);
        assert.ok(dict.sections[sec.id].row1Body.length > 0);
        assert.ok(dict.sections[sec.id].row2Heading.length > 0);
        assert.ok(dict.sections[sec.id].row2Body.length > 0);
      }
    }
  });
});
