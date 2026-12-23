import { PHOTO_DIMENSIONS } from './photoDimensions';
import type { PhotoRecord } from './photos';

export const HERO_CUTOUT_PATH = '/images/rajan-naik-hero-cutout.webp';
export const HERO_CUTOUT_WIDTH = 860;
export const HERO_CUTOUT_HEIGHT = 1290;

export const OFFICIAL_SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/rajannaikbjp',
  instagram: 'https://www.instagram.com/mla_rajannaikbjp/?hl=en',
} as const;

export function getPhotoDims(id: string): { w: number; h: number; ratio: number; base: string } {
  const d = PHOTO_DIMENSIONS[id] ?? { w: 4, h: 3, base: id };
  return { w: d.w, h: d.h, ratio: d.w / d.h, base: d.base };
}

export function getPhotoThumbSrc(photo: PhotoRecord): string {
  const d = PHOTO_DIMENSIONS[photo.id];
  return d ? `/images/gallery-thumb/${d.base}.webp` : photo.src;
}

export function getPhotoMediumSrc(photo: PhotoRecord): string {
  const d = PHOTO_DIMENSIONS[photo.id];
  return d ? `/images/gallery-medium/${d.base}.webp` : photo.src;
}

export function getPhotoOrientationClass(photo: PhotoRecord): 'portrait' | 'square' | 'landscape' | 'wide' {
  const { ratio } = getPhotoDims(photo.id);
  if (ratio >= 1.7) return 'wide';
  if (ratio >= 1.15) return 'landscape';
  if (ratio <= 0.88) return 'portrait';
  return 'square';
}
