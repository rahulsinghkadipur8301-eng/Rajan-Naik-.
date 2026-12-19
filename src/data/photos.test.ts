import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PHOTOS, PHOTO_BY_ID } from './photos';
import { isValidObjectPosition } from '../utils/gallery';

test('manifest contains exactly 56 unique photographs 01 through 56', () => {
  assert.equal(PHOTOS.length, 56);
  const ids = new Set(PHOTOS.map((p) => p.id));
  assert.equal(ids.size, 56);
  for (let i = 1; i <= 56; i++) {
    const id = String(i).padStart(2, '0');
    assert.ok(PHOTO_BY_ID[id], `Missing photo ID ${id}`);
  }
});

test('every manifest photo exists inside public/images/gallery', () => {
  const dir = path.resolve(process.cwd(), 'public/images/gallery');
  for (const photo of PHOTOS) {
    const filePath = path.join(dir, photo.filename);
    assert.ok(fs.existsSync(filePath), `Missing image file: ${photo.filename}`);
  }
});

test('every photo has valid desktop/mobile focal points and complete EN/MR/HI metadata', () => {
  for (const photo of PHOTOS) {
    assert.ok(isValidObjectPosition(photo.desktopFocal), `Bad desktop focal on ${photo.id}`);
    assert.ok(isValidObjectPosition(photo.mobileFocal), `Bad mobile focal on ${photo.id}`);
    assert.ok(photo.title.en.length > 0 && photo.title.mr.length > 0 && photo.title.hi.length > 0);
    assert.ok(photo.caption.en.length > 0 && photo.caption.mr.length > 0 && photo.caption.hi.length > 0);
  }
});
