import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  PHOTO_CATEGORIES,
  PHOTOS,
  type PhotoCategory,
  type PhotoRecord,
} from '../../data/photos';
import { getPhotoDims, getPhotoMediumSrc, getPhotoOrientationClass } from '../../data/photoMedia';
import { SITE_COPY, getSiteLang } from '../../data/siteCopy';
import { filterPhotos } from '../../utils/gallery';

interface GallerySectionProps {
  onOpenPhoto: (photo: PhotoRecord, list: PhotoRecord[]) => void;
  compactHeader?: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenPhoto }) => {
  const { i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const copy = SITE_COPY[lang];
  const [category, setCategory] = useState<'all' | PhotoCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => filterPhotos(PHOTOS, category, query), [category, query]);

  // Group gently by natural aspect ratio so portraits pair in 2 cols on mobile and wide shots take full width
  const widePhotos = useMemo(
    () =>
      filtered.filter((p) => {
        const cls = getPhotoOrientationClass(p);
        return cls === 'wide' || cls === 'landscape';
      }),
    [filtered],
  );
  const portraitPhotos = useMemo(
    () =>
      filtered.filter((p) => {
        const cls = getPhotoOrientationClass(p);
        return cls === 'portrait' || cls === 'square';
      }),
    [filtered],
  );

  return (
    <section
      id="gallery"
      className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]"
    >
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8">
          {/* Header & Count */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
                {copy.navGallery}
              </h1>
              <p className="type-body mt-1 text-[#485951]">{copy.communityIntro}</p>
            </div>
            <p className="text-[14px] font-semibold tabular-nums text-[#126343]">
              {copy.showingPhotos} {filtered.length} / {PHOTOS.length}
            </p>
          </div>

          {/* Clean Controls: All button + Labelled Category Selector (no truncated mobile pills!) + Search */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
            <div className="flex items-center gap-2 sm:col-span-6 lg:col-span-5">
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
                className={`min-h-[44px] shrink-0 rounded-[10px] border px-4 text-[14px] font-semibold transition-colors ${
                  category === 'all'
                    ? 'border-[#126343] bg-[#126343] text-white'
                    : 'border-[#E9E5DC] bg-white text-[#192723] hover:border-[#126343]'
                }`}
              >
                {copy.allCategories} ({PHOTOS.length})
              </button>

              <label className="relative flex min-w-0 flex-1 items-center">
                <span className="sr-only">{copy.chooseCategory}</span>
                <SlidersHorizontal
                  className="pointer-events-none absolute left-3 h-4 w-4 text-[#485951]"
                  aria-hidden="true"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as 'all' | PhotoCategory)}
                  aria-label={copy.chooseCategory}
                  data-testid="gallery-category-select"
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E9E5DC] bg-white pl-9 pr-3 text-[14px] font-semibold text-[#192723] focus:border-[#A83B07] focus:outline-none"
                >
                  {PHOTO_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label[lang]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="relative sm:col-span-6 lg:col-span-7">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#485951]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'mr' ? 'छायाचित्रे शोधा...' : lang === 'hi' ? 'तस्वीरें खोजें...' : 'Search captions...'}
                aria-label="Search gallery"
                className="min-h-[44px] w-full rounded-[10px] border border-[#E9E5DC] bg-white pl-10 pr-4 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
              />
            </div>
          </div>

          {/* Uncropped Photos: Wide/Landscape Group (1 col mobile, 3 cols desktop) */}
          {widePhotos.length > 0 && (
            <div className="mt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {widePhotos.map((photo) => {
                  const dims = getPhotoDims(photo.id);
                  return (
                    <figure key={photo.id} className="overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8]">
                      <button
                        type="button"
                        onClick={() => onOpenPhoto(photo, filtered)}
                        aria-label={photo.title[lang]}
                        data-gallery-photo-id={photo.id}
                        className="group block w-full bg-white text-left"
                      >
                        <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#FCFBF8] p-1">
                          <img
                            src={getPhotoMediumSrc(photo)}
                            alt={photo.alt[lang]}
                            width={dims.w}
                            height={dims.h}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </div>
                      </button>
                      <figcaption className="flex items-center justify-between gap-2 border-t border-[#E9E5DC] bg-white px-3 py-2 text-[13px]">
                        <span className="truncate font-medium text-[#192723]">{photo.title[lang]}</span>
                        <span className="shrink-0 tabular-nums text-[11px] font-semibold text-[#485951]">
                          {photo.id}
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          )}

          {/* Uncropped Photos: Portrait/Square Group (2 cols mobile, 4 cols desktop) */}
          {portraitPhotos.length > 0 && (
            <div className="mt-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {portraitPhotos.map((photo) => {
                  const dims = getPhotoDims(photo.id);
                  return (
                    <figure key={photo.id} className="overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8]">
                      <button
                        type="button"
                        onClick={() => onOpenPhoto(photo, filtered)}
                        aria-label={photo.title[lang]}
                        data-gallery-photo-id={photo.id}
                        className="group block w-full bg-white text-left"
                      >
                        <div className="flex aspect-[3/4] w-full items-center justify-center bg-[#FCFBF8] p-1">
                          <img
                            src={getPhotoMediumSrc(photo)}
                            alt={photo.alt[lang]}
                            width={dims.w}
                            height={dims.h}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </div>
                      </button>
                      <figcaption className="flex items-center justify-between gap-2 border-t border-[#E9E5DC] bg-white px-2.5 py-2 text-[12px]">
                        <span className="truncate font-medium text-[#192723]">{photo.title[lang]}</span>
                        <span className="shrink-0 tabular-nums text-[11px] font-semibold text-[#485951]">
                          {photo.id}
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <p className="py-12 text-center text-[15px] text-[#485951]">
              No matching photographs.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
