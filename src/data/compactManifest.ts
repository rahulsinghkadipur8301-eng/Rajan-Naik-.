import { PHOTO_DIMENSIONS } from './photoDimensions';
import { PHOTOS, type LocalizedText } from './photos';

export type CompactLang = 'mr' | 'hi' | 'en';

export type CompactSectionId =
  | 'neighbourhoods'
  | 'planning'
  | 'meetings'
  | 'journey'
  | 'health-sport'
  | 'community'
  | 'festivals';

export interface CompactPhotoItem {
  id: string; // '01'..'56'
  num: number; // 1..56
  viewerIndex: number; // 0..55 in ordered section sequence
  sectionId: CompactSectionId;
  sectionOrder: number; // 1..7
  row: 1 | 2;
  filename: string;
  src: string; // original high-res photo for viewer
  mediumSrc: string; // optimized WebP derivative for foreground cards
  thumbSrc: string; // lightweight WebP thumbnail for 4x14 moving wall
  w: number;
  h: number;
  ratio: number;
  desktopFocal: string;
  mobileFocal: string;
  title: LocalizedText;
  alt: LocalizedText;
}

export interface CompactSectionDef {
  id: CompactSectionId;
  number: string; // '01'..'07'
  order: number; // 1..7
  row1Ids: readonly number[];
  row2Ids: readonly number[];
  navGroup: 'work' | 'journey' | 'photos';
  hasBottomStrip?: 'projects' | 'public-life';
}

export function padId(num: number): string {
  return String(num).padStart(2, '0');
}

/**
 * Exact approved 4 × 14 moving background wall rows (all 56 unique IDs).
 * Row 1 & 3 move R→L; Row 2 & 4 move L→R.
 */
export const BACKGROUND_WALL_ROWS: readonly {
  readonly id: number;
  readonly direction: 'rtl' | 'ltr';
  readonly desktopDurationSec: number;
  readonly mobileDurationSec: number;
  readonly photoIds: readonly number[];
}[] = [
  {
    id: 1,
    direction: 'rtl',
    desktopDurationSec: 184,
    mobileDurationSec: 235,
    photoIds: [1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49, 53],
  },
  {
    id: 2,
    direction: 'ltr',
    desktopDurationSec: 211,
    mobileDurationSec: 255,
    photoIds: [2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42, 46, 50, 54],
  },
  {
    id: 3,
    direction: 'rtl',
    desktopDurationSec: 184,
    mobileDurationSec: 235,
    photoIds: [3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43, 47, 51, 55],
  },
  {
    id: 4,
    direction: 'ltr',
    desktopDurationSec: 211,
    mobileDurationSec: 255,
    photoIds: [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56],
  },
] as const;

/**
 * Exact approved 7-section foreground manifest (8 unique photos per section = 56 total).
 */
export const COMPACT_SECTIONS: readonly CompactSectionDef[] = [
  {
    id: 'neighbourhoods',
    number: '01',
    order: 1,
    row1Ids: [15, 42, 53, 55],
    row2Ids: [16, 24, 49, 14],
    navGroup: 'photos',
  },
  {
    id: 'planning',
    number: '02',
    order: 2,
    row1Ids: [9, 13, 17, 18],
    row2Ids: [5, 12, 19, 20],
    navGroup: 'work',
    hasBottomStrip: 'projects',
  },
  {
    id: 'meetings',
    number: '03',
    order: 3,
    row1Ids: [10, 45, 29, 50],
    row2Ids: [54, 7, 38, 6],
    navGroup: 'photos',
  },
  {
    id: 'journey',
    number: '04',
    order: 4,
    row1Ids: [28, 11, 1, 8],
    row2Ids: [36, 44, 43, 48],
    navGroup: 'journey',
    hasBottomStrip: 'public-life',
  },
  {
    id: 'health-sport',
    number: '05',
    order: 5,
    row1Ids: [34, 40, 47, 51],
    row2Ids: [22, 35, 26, 37],
    navGroup: 'photos',
  },
  {
    id: 'community',
    number: '06',
    order: 6,
    row1Ids: [23, 32, 21, 25],
    row2Ids: [39, 41, 46, 27],
    navGroup: 'photos',
  },
  {
    id: 'festivals',
    number: '07',
    order: 7,
    row1Ids: [3, 2, 4, 30],
    row2Ids: [31, 33, 52, 56],
    navGroup: 'photos',
  },
] as const;

const photoRecordById = new Map(PHOTOS.map((p) => [p.id, p]));

export interface WallPhotoRef {
  num: number;
  id: string;
  thumbSrc: string;
  w: number;
  h: number;
  ratio: number;
  alt: string;
}

export function getWallPhoto(num: number): WallPhotoRef {
  const id = padId(num);
  const dim = PHOTO_DIMENSIONS[id] ?? { w: 4, h: 3, base: id };
  const record = photoRecordById.get(id);
  return {
    num,
    id,
    thumbSrc: `/images/gallery-thumb/${dim.base}.webp`,
    w: dim.w,
    h: dim.h,
    ratio: dim.w / dim.h,
    alt: record?.alt.en ?? `Nalasopara photo ${id}`,
  };
}

/**
 * Build the exact ordered 56-photo viewer array matching sections 01 → 07, Row 1 → Row 2.
 */
export const ORDERED_COMPACT_PHOTOS: CompactPhotoItem[] = (() => {
  const list: CompactPhotoItem[] = [];
  let viewerIndex = 0;

  for (const section of COMPACT_SECTIONS) {
    const appendRow = (ids: readonly number[], row: 1 | 2) => {
      for (const num of ids) {
        const id = padId(num);
        const dim = PHOTO_DIMENSIONS[id] ?? { w: 4, h: 3, base: id };
        const rec = photoRecordById.get(id);
        list.push({
          id,
          num,
          viewerIndex,
          sectionId: section.id,
          sectionOrder: section.order,
          row,
          filename: rec?.filename ?? `${dim.base}.jpg`,
          src: rec?.src ?? `/images/gallery/${dim.base}.jpg`,
          mediumSrc: `/images/gallery-medium/${dim.base}.webp`,
          thumbSrc: `/images/gallery-thumb/${dim.base}.webp`,
          w: dim.w,
          h: dim.h,
          ratio: dim.w / dim.h,
          desktopFocal: rec?.desktopFocal ?? 'center 25%',
          mobileFocal: rec?.mobileFocal ?? 'center 25%',
          title: rec?.title ?? { mr: `छायाचित्र ${id}`, hi: `चित्र ${id}`, en: `Photo ${id}` },
          alt: rec?.alt ?? { mr: `राजन नाईक छायाचित्र ${id}`, hi: `राजन नाईक चित्र ${id}`, en: `Rajan Naik photo ${id}` },
        });
        viewerIndex += 1;
      }
    };
    appendRow(section.row1Ids, 1);
    appendRow(section.row2Ids, 2);
  }
  return list;
})();

export const COMPACT_PHOTO_BY_ID = new Map<string, CompactPhotoItem>(
  ORDERED_COMPACT_PHOTOS.map((item) => [item.id, item]),
);

export const COMPACT_PHOTO_BY_NUM = new Map<number, CompactPhotoItem>(
  ORDERED_COMPACT_PHOTOS.map((item) => [item.num, item]),
);

/**
 * Project strip mappings inside Section 02 (verified records from DEVELOPMENT_PROJECTS).
 */
export const SECTION_02_PROJECT_KEYS = [
  { key: 'achhole', projectId: 'achhole-multispeciality-hospital' },
  { key: 'flyovers', projectIds: ['virat-nagar-flyover', 'oswal-nagari-flyover', 'alkapuri-flyover', 'umelman-flyover'] },
  { key: 'dp', projectId: 'vasai-virar-development-plan' },
] as const;

export const SECTION_04_PUBLIC_LIFE_KEYS = ['meetings', 'workshops', 'press'] as const;

/**
 * Helper to justify a 4-photo row cleanly so all photos keep their exact natural aspect ratios
 * without distortion or aggressive cropping.
 */
export function computeJustifiedRow(
  ratios: number[],
  containerWidth: number,
  gapPx: number,
  maxRowHeight: number,
): { height: number; widths: number[] } {
  const safeRatios = ratios.map((r) => (Number.isFinite(r) && r > 0.25 ? r : 1.33));
  const totalGaps = Math.max(0, safeRatios.length - 1) * gapPx;
  const available = Math.max(160, containerWidth - totalGaps);
  const sumRatios = safeRatios.reduce((acc, r) => acc + r, 0);

  let rowHeight = available / sumRatios;
  if (maxRowHeight > 0 && rowHeight > maxRowHeight) {
    rowHeight = maxRowHeight;
  }

  const widths = safeRatios.map((r) => r * rowHeight);
  return { height: rowHeight, widths };
}
