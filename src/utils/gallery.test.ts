import test from 'node:test';
import assert from 'node:assert/strict';
import { PHOTOS } from '../data/photos';
import { filterPhotos, wrapIndex, isValidObjectPosition } from './gallery';

test('filterPhotos returns all 56 photos for all category and empty query', () => {
  assert.equal(filterPhotos(PHOTOS, 'all', '').length, 56);
});

test('filterPhotos filters accurately by category and search query', () => {
  const monsoon = filterPhotos(PHOTOS, 'monsoon', '');
  assert.ok(monsoon.length >= 4);
  assert.ok(monsoon.every((p) => p.category === 'monsoon'));

  const bus = filterPhotos(PHOTOS, 'all', 'bus');
  assert.ok(bus.some((p) => p.id === '18'));
});

test('wrapIndex wraps safely in both directions', () => {
  assert.equal(wrapIndex(0, -1, 56), 55);
  assert.equal(wrapIndex(55, 1, 56), 0);
  assert.equal(wrapIndex(10, 2, 56), 12);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

test('isValidObjectPosition validates percentage coordinates', () => {
  assert.equal(isValidObjectPosition('50% 22%'), true);
  assert.equal(isValidObjectPosition('center top'), false);
});
