import React, { useMemo } from 'react';
import {
  COMPACT_PHOTO_BY_NUM,
  type CompactLang,
  type CompactPhotoItem,
  type CompactSectionDef,
} from '../../data/compactManifest';
import { HIGHLIGHT_WORD_PATTERN, type CompactDictionary } from '../../data/compactTranslations';
import { PhotoRow } from './PhotoRow';

export type InfoStripTopic =
  | { kind: 'project'; key: 'achhole' | 'flyovers' | 'dp' }
  | { kind: 'public-life'; key: 'meetings' | 'workshops' | 'press' };

interface EditorialSectionProps {
  section: CompactSectionDef;
  lang: CompactLang;
  t: CompactDictionary;
  inView: boolean;
  isActive: boolean;
  globalPaused: boolean;
  onSelectPhoto: (photo: CompactPhotoItem, triggerEl: HTMLElement) => void;
  onOpenInfoTopic: (topic: InfoStripTopic) => void;
}

/**
 * Wraps key editorial words in Burnt Saffron (#A94308).
 */
function renderHighlightedParagraph(text: string): React.ReactNode {
  const parts = text.split(HIGHLIGHT_WORD_PATTERN);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (HIGHLIGHT_WORD_PATTERN.test(part)) {
      return (
        <strong key={idx} className="font-bold text-[#A94308]">
          {part}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Editorial section with natural document flow on mobile (zero fixed heights, zero clipping, zero overlap):
 * - Mobile order: Heading -> Subheading 1 -> Paragraph 1 -> Photo group 1 -> Subheading 2 -> Paragraph 2 -> Photo group 2 -> Bottom links
 * - Desktop order: ~65% written content / ~35% foreground 2-photo slideshow alternating (Row 2 flips left/right)
 * - ZERO white text cards, ZERO backdrop blur panels, sits directly over the 40% moving photo wall on #FCFAF6.
 */
export const EditorialSection: React.FC<EditorialSectionProps> = React.memo(({
  section,
  lang,
  t,
  inView,
  isActive,
  globalPaused,
  onSelectPhoto,
  onOpenInfoTopic,
}) => {
  const copy = t.sections[section.id];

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
      className="rn-screen flex flex-col justify-center border-t border-[#BE9258]/40"
      data-inview={inView ? 'true' : 'false'}
      data-testid={`editorial-section-${section.number}`}
      aria-labelledby={`heading-${section.id}`}
    >
      {/* Architectural diamond chapter ornament strictly inside section bounds */}
      <div
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-center gap-3 px-4 pt-3 sm:px-6 md:px-10 lg:px-12"
        aria-hidden="true"
      >
        <span className="h-[1px] max-w-[120px] flex-1 bg-gradient-to-r from-transparent to-[#BE9258]/55" />
        <span className="h-[8px] w-[8px] rotate-45 border border-[#BE9258]/75 bg-[#FCFAF6]" />
        <span className="h-[1px] max-w-[120px] flex-1 bg-gradient-to-l from-transparent to-[#BE9258]/55" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-4 pb-8 pt-3 sm:px-6 md:gap-6 md:px-10 md:pb-9 md:pt-3.5 lg:gap-4 lg:px-12 lg:pb-7 lg:pt-3 xl:gap-5 xl:pb-8 xl:pt-3.5">
        {/* Section Header: Animated copper number + wrapping Navy heading + animated Gold hairline */}
        <header className="min-w-0 w-full">
          <div className="flex items-start gap-2.5 sm:items-center md:gap-4">
            <span className="rn-display rn-reveal-num shrink-0 pt-0.5 text-[24px] font-semibold italic tabular-nums text-[#A94308] sm:pt-0 md:text-[32px] lg:text-[38px]">
              {section.number}
            </span>
            <h2
              id={`heading-${section.id}`}
              className="rn-display rn-deva-safe rn-text-over-wall rn-section-h2 rn-reveal-copy min-w-0 flex-1 font-bold text-[#091B35]"
            >
              {copy.title}
            </h2>
            <span
              className="rn-reveal-line hidden h-[1.5px] min-w-[64px] max-w-[260px] flex-1 bg-gradient-to-r from-[#BE9258] via-[#EF791B]/45 to-transparent lg:block"
              aria-hidden="true"
            />
          </div>
          <div
            className="rn-reveal-line mt-2 h-[1.5px] w-full bg-gradient-to-r from-[#BE9258]/85 via-[#EF791B]/35 to-transparent lg:hidden"
            aria-hidden="true"
          />
        </header>

        {/* Featured podium speech photograph in Section 04 ("A journey in public life") */}
        {section.id === 'journey' && (
          <figure
            className="rn-reveal-photo mx-auto w-full max-w-[780px] overflow-hidden rounded-[20px] border-[2.5px] border-white bg-[#F5F2EC] shadow-[0_14px_34px_rgba(9,27,53,0.18)]"
            style={{ transitionDelay: '90ms' }}
            data-testid="section04-featured-podium-photo"
          >
            <div className="relative aspect-[1200/696] w-full overflow-hidden">
              <img
                src="/images/section04-podium.webp"
                alt={copy.row1Heading}
                width={1200}
                height={696}
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-[1.09] select-none object-cover object-center"
                draggable={false}
              />
            </div>
          </figure>
        )}

        {/* Two Alternating Story Rows — full-width bold photos on mobile, balanced 44/56 split on desktop */}
        <div className="flex w-full min-w-0 flex-col gap-6 md:gap-7 lg:gap-5 xl:gap-6">
          {/* ROW 1: Text left (44%) / Larger Photo group 1 right (56%) */}
          <div className="grid w-full min-w-0 grid-cols-1 items-center gap-4 md:gap-6 lg:grid-cols-[44fr_56fr] lg:gap-9 xl:gap-11">
            <div className="rn-reveal-copy min-w-0" style={{ transitionDelay: '70ms' }}>
              <h3 className="rn-h3 rn-deva-safe rn-text-over-wall rn-section-h3 font-bold text-[#172E50]">
                {copy.row1Heading}
              </h3>
              <p className="rn-body rn-text-over-wall rn-section-p mt-2 break-words font-medium text-[#111827] md:mt-2.5">
                {renderHighlightedParagraph(copy.row1Body)}
              </p>
            </div>
            <div className="rn-reveal-photo w-full min-w-0" style={{ transitionDelay: '130ms' }}>
              <PhotoRow
                photos={row1Photos}
                lang={lang}
                openLabel={t.aria.openPhoto}
                prevLabel={t.aria.prevPhoto}
                nextLabel={t.aria.nextPhoto}
                pauseSlideshowLabel={t.aria.pauseSlideshow}
                resumeSlideshowLabel={t.aria.resumeSlideshow}
                active={isActive || inView}
                globalPaused={globalPaused}
                onSelectPhoto={onSelectPhoto}
              />
            </div>
          </div>

          {/* Crisp champagne-gold divider separating Story Row 1 and Story Row 2 */}
          <div
            className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#BE9258]/55 to-transparent"
            aria-hidden="true"
          />

          {/* ROW 2: Larger Photo group 2 left (56%) / Text right (44%) on desktop; Text -> Photos on mobile */}
          <div className="grid w-full min-w-0 grid-cols-1 items-center gap-4 md:gap-6 lg:grid-cols-[56fr_44fr] lg:gap-9 xl:gap-11">
            <div
              className="rn-reveal-photo order-2 w-full min-w-0 lg:order-1"
              style={{ transitionDelay: '150ms' }}
            >
              <PhotoRow
                photos={row2Photos}
                lang={lang}
                openLabel={t.aria.openPhoto}
                prevLabel={t.aria.prevPhoto}
                nextLabel={t.aria.nextPhoto}
                pauseSlideshowLabel={t.aria.pauseSlideshow}
                resumeSlideshowLabel={t.aria.resumeSlideshow}
                active={isActive || inView}
                globalPaused={globalPaused}
                onSelectPhoto={onSelectPhoto}
              />
            </div>
            <div
              className="rn-reveal-copy order-1 min-w-0 lg:order-2"
              style={{ transitionDelay: '110ms' }}
            >
              <h3 className="rn-h3 rn-deva-safe rn-text-over-wall rn-section-h3 font-bold text-[#172E50]">
                {copy.row2Heading}
              </h3>
              <p className="rn-body rn-text-over-wall rn-section-p mt-2 break-words font-medium text-[#111827] md:mt-2.5">
                {renderHighlightedParagraph(copy.row2Body)}
              </p>
            </div>
          </div>
        </div>

        {/* Optional bottom project / public-life links — always in normal flow below BOTH photo groups */}
        {section.hasBottomStrip === 'projects' && (
          <div
            className="rn-reveal-copy rn-text-over-wall w-full border-t border-[#BE9258]/35 pt-4"
            style={{ transitionDelay: '180ms' }}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14.5px] md:text-[15.5px]">
              <span className="font-bold text-[#091B35]">{t.section02Strip.label}</span>
              <span className="hidden text-[#BE9258] sm:inline" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'project', key: 'achhole' })}
                className="inline-flex min-h-[38px] cursor-pointer items-center border-0 bg-transparent p-0 font-semibold text-[#172E50] underline decoration-[#BE9258]/55 underline-offset-4 transition-colors hover:text-[#A94308] hover:decoration-[#EF791B]"
              >
                {t.section02Strip.achhole}
              </button>
              <span className="hidden text-[#BE9258] sm:inline" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'project', key: 'flyovers' })}
                className="inline-flex min-h-[38px] cursor-pointer items-center border-0 bg-transparent p-0 font-semibold text-[#172E50] underline decoration-[#BE9258]/55 underline-offset-4 transition-colors hover:text-[#A94308] hover:decoration-[#EF791B]"
              >
                {t.section02Strip.flyovers}
              </button>
              <span className="hidden text-[#BE9258] sm:inline" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'project', key: 'dp' })}
                className="inline-flex min-h-[38px] cursor-pointer items-center border-0 bg-transparent p-0 font-semibold text-[#172E50] underline decoration-[#BE9258]/55 underline-offset-4 transition-colors hover:text-[#A94308] hover:decoration-[#EF791B]"
              >
                {t.section02Strip.dp}
              </button>
            </div>
          </div>
        )}

        {section.hasBottomStrip === 'public-life' && (
          <div
            className="rn-reveal-copy rn-text-over-wall w-full border-t border-[#BE9258]/35 pt-4"
            style={{ transitionDelay: '180ms' }}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14.5px] md:text-[15.5px]">
              <span className="font-bold text-[#091B35]">{t.section04Strip.label}</span>
              <span className="hidden text-[#BE9258] sm:inline" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'public-life', key: 'meetings' })}
                className="inline-flex min-h-[38px] cursor-pointer items-center border-0 bg-transparent p-0 font-semibold text-[#172E50] underline decoration-[#BE9258]/55 underline-offset-4 transition-colors hover:text-[#A94308] hover:decoration-[#EF791B]"
              >
                {t.section04Strip.meetings}
              </button>
              <span className="hidden text-[#BE9258] sm:inline" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'public-life', key: 'workshops' })}
                className="inline-flex min-h-[38px] cursor-pointer items-center border-0 bg-transparent p-0 font-semibold text-[#172E50] underline decoration-[#BE9258]/55 underline-offset-4 transition-colors hover:text-[#A94308] hover:decoration-[#EF791B]"
              >
                {t.section04Strip.workshops}
              </button>
              <span className="hidden text-[#BE9258] sm:inline" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenInfoTopic({ kind: 'public-life', key: 'press' })}
                className="inline-flex min-h-[38px] cursor-pointer items-center border-0 bg-transparent p-0 font-semibold text-[#172E50] underline decoration-[#BE9258]/55 underline-offset-4 transition-colors hover:text-[#A94308] hover:decoration-[#EF791B]"
              >
                {t.section04Strip.press}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});
EditorialSection.displayName = 'EditorialSection';
