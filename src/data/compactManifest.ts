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
  id: string; // '01'..'56' (excluding '39')
  num: number; // 1..56 (excluding 39)
  viewerIndex: number; // 0..54 in ordered section sequence (55 total)
  sectionId: CompactSectionId;
  sectionOrder: number; // 1..7
  row: 1 | 2;
  filename: string;
  src: string; // original high-res photo for viewer
  mediumSrc: string; // optimized WebP derivative for foreground cards
  thumbSrc: string; // lightweight WebP thumbnail for 4-row moving wall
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

export const EXCLUDED_PHOTO_ID = 39;

export function padId(num: number): string {
  return String(num).padStart(2, '0');
}

/**
 * Approved 4-row continuous moving background wall (55 unique approved photos; ID 39 permanently excluded).
 * Alternating directions: Row 1 & 3 R->L, Row 2 & 4 L->R.
 */
export const BACKGROUND_WALL_ROWS: readonly {
  readonly id: number;
  readonly direction: 'rtl' | 'ltr';
  readonly desktopDurationSec: number;
  readonly mobileDurationSec: number;
  readonly delaySec: number;
  readonly photoIds: readonly number[];
}[] = [
  {
    id: 1,
    direction: 'rtl',
    desktopDurationSec: 62,
    mobileDurationSec: 56,
    delaySec: -14,
    photoIds: [1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, 45, 49, 53],
  },
  {
    id: 2,
    direction: 'ltr',
    desktopDurationSec: 74,
    mobileDurationSec: 66,
    delaySec: -38,
    photoIds: [2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42, 46, 50, 54],
  },
  {
    id: 3,
    direction: 'rtl',
    desktopDurationSec: 68,
    mobileDurationSec: 60,
    delaySec: -46,
    // ID 39 permanently excluded per approved reference
    photoIds: [3, 7, 11, 15, 19, 23, 27, 31, 35, 43, 47, 51, 55],
  },
  {
    id: 4,
    direction: 'ltr',
    desktopDurationSec: 82,
    mobileDurationSec: 72,
    delaySec: -22,
    photoIds: [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56],
  },
] as const;

/**
 * Exact 7-section foreground manifest (55 unique approved photos; ID 39 permanently excluded).
 * Photos are strictly matched to their editorial sections:
 * - 01 Row 1 (doorstep visits): 15, 42, 53, 14
 * - 01 Row 2 (rain & emergency visits): 16, 17, 55, 24
 * - 02 Row 1 (plans, construction, bus & inauguration): 9, 13, 18, 5
 * - 02 Row 2 (industry, leadership, calendar & welcome): 12, 19, 20, 49
 * - 03 Row 1 (roundtable, police office & office meetings): 10, 45, 29, 7
 * - 03 Row 2 (both angles of written handover + welcome): 50, 54, 38, 6
 */
export const COMPACT_SECTIONS: readonly CompactSectionDef[] = [
  {
    id: 'neighbourhoods',
    number: '01',
    order: 1,
    row1Ids: [15, 42, 53, 14],
    row2Ids: [16, 17, 55, 24],
    navGroup: 'photos',
  },
  {
    id: 'planning',
    number: '02',
    order: 2,
    row1Ids: [9, 13, 18, 5],
    row2Ids: [12, 19, 20, 49],
    navGroup: 'work',
    hasBottomStrip: 'projects',
  },
  {
    id: 'meetings',
    number: '03',
    order: 3,
    row1Ids: [10, 45, 29, 7],
    row2Ids: [50, 38, 54, 6],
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
    // ID 39 permanently excluded -> 3 photos in Row 2 (01-02 / 03 -> 03 / 03)
    row2Ids: [41, 46, 27],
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
  viewerIndex: number; // 0..54
  thumbSrc: string;
  w: number;
  h: number;
  ratio: number;
  alt: string;
}

/**
 * Build the exact ordered 55-photo viewer array matching sections 01 -> 07, Row 1 -> Row 2.
 */
export const ORDERED_COMPACT_PHOTOS: CompactPhotoItem[] = (() => {
  const list: CompactPhotoItem[] = [];
  let viewerIndex = 0;

  for (const section of COMPACT_SECTIONS) {
    const appendRow = (ids: readonly number[], row: 1 | 2) => {
      for (const num of ids) {
        if (num === EXCLUDED_PHOTO_ID) continue;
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

export const TOTAL_APPROVED_PHOTOS = ORDERED_COMPACT_PHOTOS.length; // 55

export const COMPACT_PHOTO_BY_ID = new Map<string, CompactPhotoItem>(
  ORDERED_COMPACT_PHOTOS.map((item) => [item.id, item]),
);

export const COMPACT_PHOTO_BY_NUM = new Map<number, CompactPhotoItem>(
  ORDERED_COMPACT_PHOTOS.map((item) => [item.num, item]),
);

export function getWallPhoto(num: number): WallPhotoRef {
  const id = padId(num);
  const dim = PHOTO_DIMENSIONS[id] ?? { w: 4, h: 3, base: id };
  const record = photoRecordById.get(id);
  const viewerItem = COMPACT_PHOTO_BY_NUM.get(num);
  return {
    num,
    id,
    viewerIndex: viewerItem?.viewerIndex ?? 0,
    thumbSrc: `/images/gallery-thumb/${dim.base}.webp`,
    w: dim.w,
    h: dim.h,
    ratio: dim.w / dim.h,
    alt: record?.alt.en ?? `Nalasopara photo ${id}`,
  };
}

export const HERO_FEATURE_PHOTO_IDS = {
  portrait: 14, // Clear smiling portrait used in social cards & Join #Teamrajannaik banner
  bannerCrowd: 28, // Wide crowd view from stage for Join #Teamrajannaik background
} as const;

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
 * Helper to justify a photo row cleanly so photos keep natural aspect ratios.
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
