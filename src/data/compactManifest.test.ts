import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_WALL_ROWS,
  COMPACT_SECTIONS,
  EXCLUDED_PHOTO_ID,
  ORDERED_COMPACT_PHOTOS,
  TOTAL_APPROVED_PHOTOS,
  computeJustifiedRow,
} from './compactManifest.ts';
import { COMPACT_TRANSLATIONS } from './compactTranslations.ts';

describe('compactManifest invariants (55 approved photos, ID 39 excluded)', () => {
  it('has exactly 7 editorial sections totaling 55 unique approved IDs with 39 excluded', () => {
    assert.equal(COMPACT_SECTIONS.length, 7);
    assert.equal(TOTAL_APPROVED_PHOTOS, 55);
    const seen = new Set<number>();
    for (const sec of COMPACT_SECTIONS) {
      const expectedRow2 = sec.id === 'community' ? 3 : 4;
      assert.equal(sec.row1Ids.length, 4, `section ${sec.id} row1 must have 4 photos`);
      assert.equal(sec.row2Ids.length, expectedRow2, `section ${sec.id} row2 must have ${expectedRow2} photos`);
      for (const id of [...sec.row1Ids, ...sec.row2Ids]) {
        assert.notEqual(id, EXCLUDED_PHOTO_ID, 'photo ID 39 must remain permanently excluded');
        assert.ok(id >= 1 && id <= 56, `photo id ${id} out of range`);
        assert.ok(!seen.has(id), `duplicate foreground photo id ${id}`);
        seen.add(id);
      }
    }
    assert.equal(seen.size, 55);
    assert.ok(!seen.has(39));
    assert.equal(ORDERED_COMPACT_PHOTOS.length, 55);
  });

  it('has 4-row continuous moving background wall containing all 55 unique approved IDs (39 excluded)', () => {
    assert.equal(BACKGROUND_WALL_ROWS.length, 4);
    const seen = new Set<number>();
    for (const row of BACKGROUND_WALL_ROWS) {
      for (const id of row.photoIds) {
        assert.notEqual(id, EXCLUDED_PHOTO_ID, 'photo ID 39 must remain permanently excluded from wall');
        assert.ok(id >= 1 && id <= 56);
        assert.ok(!seen.has(id), `duplicate background wall photo id ${id}`);
        seen.add(id);
      }
      assert.ok(
        row.desktopDurationSec >= 55 && row.desktopDurationSec <= 85,
        `row ${row.id} desktopDurationSec ${row.desktopDurationSec} must be 55..85s`,
      );
      assert.ok(
        row.mobileDurationSec >= 55 && row.mobileDurationSec <= 85,
        `row ${row.id} mobileDurationSec ${row.mobileDurationSec} must be 55..85s`,
      );
    }
    assert.equal(seen.size, 55);
    assert.ok(!seen.has(39));
  });

  it('keeps rain/emergency photos and document-handover pairs matched to their sections', () => {
    const neighbourhoods = COMPACT_SECTIONS.find((s) => s.id === 'neighbourhoods')!;
    const meetings = COMPACT_SECTIONS.find((s) => s.id === 'meetings')!;
    for (const rainId of [16, 17, 55, 24]) {
      assert.ok(neighbourhoods.row2Ids.includes(rainId), `rain/emergency photo ${rainId} should be in 01 row2`);
    }
    assert.ok(meetings.row2Ids.includes(50) && meetings.row2Ids.includes(54), 'both document handover views must stay paired in 03 row2');
  });

  it('preserves natural aspect ratios in computeJustifiedRow', () => {
    const res = computeJustifiedRow([4 / 3, 3 / 4, 16 / 9, 1], 800, 10, 260);
    assert.equal(res.widths.length, 4);
    assert.ok(res.height > 0 && res.height <= 260);
    assert.ok(Math.abs(res.widths[0] / res.height - 4 / 3) < 0.001);
    assert.ok(Math.abs(res.widths[1] / res.height - 3 / 4) < 0.001);
  });

  it('contains all 7 section translations and 3 hero phrase pairs across mr, hi, and en', () => {
    for (const lang of ['mr', 'hi', 'en'] as const) {
      const dict = COMPACT_TRANSLATIONS[lang];
      assert.equal(dict.heroPhrases.length, 3);
      assert.ok(dict.privacy.title.length > 0);
      for (const sec of COMPACT_SECTIONS) {
        assert.ok(dict.sections[sec.id].title.length > 0);
        assert.ok(dict.sections[sec.id].row1Heading.length > 0);
        assert.ok(dict.sections[sec.id].row1Body.length > 0);
        assert.ok(dict.sections[sec.id].row2Heading.length > 0);
        assert.ok(dict.sections[sec.id].row2Body.length > 0);
      }
    }
    assert.equal(COMPACT_TRANSLATIONS.en.connect.heading, 'Stay connected with Rajan Naik');
    assert.equal(COMPACT_TRANSLATIONS.en.connect.draftRequest, 'Share Feedback');
    assert.equal(COMPACT_TRANSLATIONS.en.drawer.draftRequest, 'Share Feedback');
    assert.equal(COMPACT_TRANSLATIONS.en.request.title, 'Share Feedback');
  });
});
