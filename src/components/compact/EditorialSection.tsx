import React, { useEffect, useMemo, useState } from 'react';
import {
  COMPACT_PHOTO_BY_NUM,
  type CompactLang,
  type CompactPhotoItem,
  type CompactSectionDef,
} from '../../data/compactManifest';
import type { CompactDictionary } from '../../data/compactTranslations';
import { PhotoRow } from './PhotoRow';

export type InfoStripTopic =
  | { kind: 'project'; key: 'achhole' | 'flyovers' | 'dp' }
  | { kind: 'public-life'; key: 'meetings' | 'workshops' | 'press' };

interface EditorialSectionProps {
  section: CompactSectionDef;
  lang: CompactLang;
  t: CompactDictionary;
  inView: boolean;
  onSelectPhoto: (photo: CompactPhotoItem, triggerEl: HTMLElement) => void;
  onOpenInfoTopic: (topic: InfoStripTopic) => void;
}

function useResponsivePhotoBounds() {
  const [bounds, setBounds] = useState(() => {
    if (typeof window === 'undefined') {
      return { maxRowHeight: 205, gapPx: 10, isMobile: false };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw < 768;
    if (isMobile) {
      return {
        maxRowHeight: Math.max(82, Math.min(138, Math.round(vh * 0.165))),
        gapPx: 6,
        isMobile: true,
      };
    }
    return {
      maxRowHeight: Math.max(125, Math.min(242, Math.round((vh - 68) * 0.275))),
      gapPx: 10,
      isMobile: false,
    };
  });

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;
      if (isMobile) {
        setBounds({
          maxRowHeight: Math.max(82, Math.min(138, Math.round(vh * 0.165))),
          gapPx: 6,
          isMobile: true,
        });
      } else {
        setBounds({
          maxRowHeight: Math.max(125, Math.min(242, Math.round((vh - 68) * 0.275))),
          gapPx: 10,
          isMobile: false,
        });
      }
    };
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return bounds;
}

export const EditorialSection: React.FC<EditorialSectionProps> = ({
  section,
  lang,
  t,
  inView,
  onSelectPhoto,
  onOpenInfoTopic,
}) => {
  const copy = t.sections[section.id];
  const { maxRowHeight, gapPx } = useResponsivePhotoBounds();

  const row1Photos = useMemo(
    () =>
      section.row1Ids
        .map((num) => COMPACT_PHOTO_BY_NUM.get(num))
        .filter((p): p is CompactPhotoItem => Boolean(p)),
    [section.row1Ids],
  );

  const row2Photos = useMemo(
    () =>
      section.row2Ids
        .map((num) => COMPACT_PHOTO_BY_NUM.get(num))
        .filter((p): p is CompactPhotoItem => Boolean(p)),
    [section.row2Ids],
  );

  return (
    <section
      id={section.id}
      className="rn-screen flex flex-col justify-center"
      data-inview={inView ? 'true' : 'false'}
      data-testid={`editorial-section-${section.number}`}
      aria-labelledby={`heading-${section.id}`}
    >
      {/* Delicate white/ivory reading veil so moving background wall stays softly visible */}
      <div className="rn-section-wash" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1320px] flex-col justify-between px-4 py-4 md:px-10 md:py-7 lg:px-12">
        {/* Section Title Header: Number + Serif Title + Drawing Gold Hairline */}
        <header className="rn-reveal-copy shrink-0 pt-1 md:pt-3">
          <div className="flex items-baseline gap-2.5 md:gap-3.5">
            <span className="shrink-0 text-[16px] font-semibold tabular-nums text-[#DF621D] md:text-[21px]">
              {section.number}
            </span>
            <h2
              id={`heading-${section.id}`}
              className="rn-display rn-deva-safe font-medium text-[#142F26]"
              style={{
                fontSize: 'clamp(22px, 5.8vw, 31px)',
              }}
            >
              <span className="md:text-[clamp(30px,4.1vh,48px)]">{copy.title}</span>
            </h2>
          </div>
          <div
            className="rn-reveal-line mt-1.5 h-[1px] w-full bg-gradient-to-r from-[#AD813D]/60 via-[#D7A659]/35 to-transparent md:mt-2.5 md:max-w-[54%]"
            aria-hidden="true"
          />
        </header>

        {/* Two Alternating Editorial Story Rows */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-evenly gap-3 py-1 md:gap-4 md:py-3">
          {/* ROW 1 — Desktop: 40% text left / 60% 4 photos right */}
          <div className="grid min-w-0 grid-cols-1 items-center gap-2.5 md:grid-cols-12 md:gap-7">
            <div className="rn-reveal-copy min-w-0 md:col-span-5 md:pr-4" style={{ transitionDelay: '60ms' }}>
              <h3 className="rn-display rn-deva-safe text-[17.5px] font-semibold text-[#142F26] md:text-[clamp(21px,2.5vh,28px)]">
                {copy.row1Heading}
              </h3>
              <p className="rn-body mt-1 text-[13px] text-[#36473F] md:mt-2 md:text-[clamp(14.5px,1.8vh,18px)]">
                {copy.row1Body}
              </p>
            </div>
            <div className="min-w-0 w-full md:col-span-7">
              <PhotoRow
                photos={row1Photos}
                lang={lang}
                rowSide="right"
                openLabel={t.aria.openPhoto}
                maxRowHeight={maxRowHeight}
                gapPx={gapPx}
                onSelectPhoto={onSelectPhoto}
              />
            </div>
          </div>

          {/* Hairline divider */}
          <div
            className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#AD813D]/26 to-transparent"
            aria-hidden="true"
          />

          {/* ROW 2 — Desktop: 60% 4 photos left / 40% text right (stacked text-first on mobile per PDF!) */}
          <div className="grid min-w-0 grid-cols-1 items-center gap-2.5 md:grid-cols-12 md:gap-7">
            <div className="order-2 min-w-0 w-full md:order-1 md:col-span-7">
              <PhotoRow
                photos={row2Photos}
                lang={lang}
                rowSide="left"
                openLabel={t.aria.openPhoto}
                maxRowHeight={maxRowHeight}
                gapPx={gapPx}
                onSelectPhoto={onSelectPhoto}
              />
            </div>
            <div
              className="rn-reveal-copy order-1 min-w-0 md:order-2 md:col-span-5 md:pl-4"
              style={{ transitionDelay: '120ms' }}
            >
              <h3 className="rn-display rn-deva-safe text-[17.5px] font-semibold text-[#142F26] md:text-[clamp(21px,2.5vh,28px)]">
                {copy.row2Heading}
              </h3>
              <p className="rn-body mt-1 text-[13px] text-[#36473F] md:mt-2 md:text-[clamp(14.5px,1.8vh,18px)]">
                {copy.row2Body}
              </p>
            </div>
          </div>
        </div>

        {/* Optional subtle bottom strip on Section 02 & Section 04 matching PDF Pages 03 & 05 */}
        {section.hasBottomStrip === 'projects' && (
          <div
            className="rn-reveal-copy shrink-0 border-t border-[#AD813D]/25 pt-2 md:pt-3"
            style={{ transitionDelay: '220ms' }}
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] md:gap-x-4 md:text-[13px]">
              <span className="font-semibold text-[#142F26]">{t.section02Strip.label}</span>
              <span className="text-[#AD813D]/60" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'project', key: 'achhole' })}
                className="cursor-pointer border-0 bg-transparent p-0 text-[#36473F] underline-offset-4 transition-colors hover:text-[#A94D1C] hover:underline"
              >
                {t.section02Strip.achhole}
              </button>
              <span className="text-[#AD813D]/60" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'project', key: 'flyovers' })}
                className="cursor-pointer border-0 bg-transparent p-0 text-[#36473F] underline-offset-4 transition-colors hover:text-[#A94D1C] hover:underline"
              >
                {t.section02Strip.flyovers}
              </button>
              <span className="text-[#AD813D]/60" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'project', key: 'dp' })}
                className="cursor-pointer border-0 bg-transparent p-0 text-[#36473F] underline-offset-4 transition-colors hover:text-[#A94D1C] hover:underline"
              >
                {t.section02Strip.dp}
              </button>
            </div>
          </div>
        )}

        {section.hasBottomStrip === 'public-life' && (
          <div
            className="rn-reveal-copy shrink-0 border-t border-[#AD813D]/25 pt-2 md:pt-3"
            style={{ transitionDelay: '220ms' }}
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] md:gap-x-4 md:text-[13px]">
              <span className="font-semibold text-[#142F26]">{t.section04Strip.label}</span>
              <span className="text-[#AD813D]/60" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'public-life', key: 'meetings' })}
                className="cursor-pointer border-0 bg-transparent p-0 text-[#36473F] underline-offset-4 transition-colors hover:text-[#A94D1C] hover:underline"
              >
                {t.section04Strip.meetings}
              </button>
              <span className="text-[#AD813D]/60" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'public-life', key: 'workshops' })}
                className="cursor-pointer border-0 bg-transparent p-0 text-[#36473F] underline-offset-4 transition-colors hover:text-[#A94D1C] hover:underline"
              >
                {t.section04Strip.workshops}
              </button>
              <span className="text-[#AD813D]/60" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'public-life', key: 'press' })}
                className="cursor-pointer border-0 bg-transparent p-0 text-[#36473F] underline-offset-4 transition-colors hover:text-[#A94D1C] hover:underline"
              >
                {t.section04Strip.press}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
