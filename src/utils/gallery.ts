import type { PhotoCategory, PhotoRecord } from '../data/photos';

export function filterPhotos(
  photos: PhotoRecord[],
  category: 'all' | PhotoCategory,
  query: string,
): PhotoRecord[] {
  const normalized = query.trim().toLowerCase();
  return photos.filter((photo) => {
    const matchesCategory = category === 'all' || photo.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    return (
      photo.id.includes(normalized) ||
      photo.filename.toLowerCase().includes(normalized) ||
      photo.category.toLowerCase().includes(normalized) ||
      photo.title.en.toLowerCase().includes(normalized) ||
      photo.title.mr.toLowerCase().includes(normalized) ||
      photo.title.hi.toLowerCase().includes(normalized) ||
      photo.caption.en.toLowerCase().includes(normalized)
    );
  });
}

export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}

export function isValidObjectPosition(pos: string): boolean {
  return /^\d{1,3}%\s+\d{1,3}%$/.test(pos.trim());
}
