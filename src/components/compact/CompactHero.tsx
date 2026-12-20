import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import type { CompactLang } from '../../data/compactManifest';
import type { CompactDictionary } from '../../data/compactTranslations';
import { HERO_CUTOUT_HEIGHT, HERO_CUTOUT_PATH, HERO_CUTOUT_WIDTH } from '../../data/photoMedia';
import { FixedMarathiSlogan } from './FixedMarathiSlogan';

interface CompactHeroProps {
  lang: CompactLang;
  t: CompactDictionary;
  entered: boolean;
  motionPaused: boolean;
  scrollOffsetPx?: number;
  onToggleMotion: () => void;
  onOpenManogat: () => void;
  onScrollNext: () => void;
  onHoverWallPhoto?: (photoId: string | null) => void;
  onClickWallPhoto?: (viewerIndex: number) => void;
}

function renderSplitPhrase(text: string, isRight: boolean, phraseKey: number, inline = false) {
  const words = text.trim().split(/\s+/);
  return (
    <span
      key={`${phraseKey}-${isRight ? 'east' : 'west'}-${inline ? 'm' : 'd'}`}
      className={
        inline
          ? 'inline-flex flex-wrap items-center justify-center gap-x-1.5 leading-[1.24]'
          : 'flex flex-col items-center gap-0.5 leading-[1.08]'
      }
      style={{
        textShadow:
          '0 3px 22px rgba(9, 21, 34, 0.98), 0 0 10px rgba(9, 21, 34, 0.88), 0 1px 3px rgba(0, 0, 0, 0.72)',
      }}
    >
      {words.map((word, idx) => {
        const isHighlight = idx === words.length - 1;
        return (
          <span
            key={`${phraseKey}-${idx}-${word}`}
            className={`rn-phrase-word rn-body font-bold tracking-normal ${
              isHighlight ? 'text-[#FFD493]' : 'text-[#FFFFFF]'
            }`}
            style={{ animationDelay: `${(isRight ? 120 : 0) + idx * 90}ms` }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Full-screen homepage hero:
 * - 88% moving photo wall behind Midnight Navy vignette (NO white glow, NO blur boxes)
 * - Centered transparent Smiling Namaste portrait (~8% larger) with gradual bottom alpha mask
 * - Subtle parallax offset linked to scroll without hijacking native scrolling
 * - Animated side phrases flanking portrait on desktop and stacked cleanly in normal flow on mobile (zero overlap!)
 * - Fixed untranslated Marathi slogan across all languages
 * - Single primary Read My Message CTA
 */
export const CompactHero: React.FC<CompactHeroProps> = ({
  lang,
  t,
  entered,
  motionPaused,
  scrollOffsetPx = 0,
  onToggleMotion,
  onOpenManogat,
  onScrollNext,
  onHoverWallPhoto,
  onClickWallPhoto,
}) => {
  const isEnglish = lang === 'en';
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (motionPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setPhraseIdx((i) => (i + 1) % t.heroPhrases.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [motionPaused, t.heroPhrases.length]);

  const currentPair = t.heroPhrases[phraseIdx] ?? t.heroPhrases[0];

  // Subtle GPU-only parallax while hero is on screen
  const clampedScroll = Math.max(0, Math.min(480, scrollOffsetPx));
  const headingParallaxY = motionPaused ? 0 : clampedScroll * -0.1;
  const portraitParallaxY = motionPaused ? 0 : clampedScroll * 0.06;

  const findWallTileAtPoint = (clientX: number, clientY: number): HTMLElement | null => {
    const tiles = document.querySelectorAll<HTMLElement>('.rn-wall-tile[data-wall-photo-id]');
    for (const tile of tiles) {
      const rect = tile.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
        return tile;
      }
    }
    return null;
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!onHoverWallPhoto || e.pointerType !== 'mouse') return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) {
      onHoverWallPhoto(null);
      return;
    }
    const tile = findWallTileAtPoint(e.clientX, e.clientY);
    onHoverWallPhoto(tile?.dataset.wallPhotoId ?? null);
  };

  const handleHeroClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!onClickWallPhoto) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    const tile = findWallTileAtPoint(e.clientX, e.clientY);
    if (tile?.dataset.viewerIndex) {
      const idx = Number(tile.dataset.viewerIndex);
      if (Number.isFinite(idx)) onClickWallPhoto(idx);
    }
  };

  return (
    <section
      id="home"
      className="rn-hero-screen flex flex-col items-center justify-center"
      data-entered={entered ? 'true' : 'false'}
      data-testid="compact-hero"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={() => onHoverWallPhoto?.(null)}
      onClick={handleHeroClick}
    >
      {/* Midnight Navy vignette keeping 88% moving photo wall rich and readable */}
      <div className="rn-hero-wash" aria-hidden="true" />

      <div className="relative z-10 flex w-full max-w-[1320px] flex-1 flex-col items-center justify-between px-4 pb-16 pt-5 [@media(max-height:640px)]:pb-3.5 [@media(max-height:640px)]:pt-2 md:px-10 md:pb-9 md:pt-7">
        {/* Top block: Designation + Main Name */}
        <div
          className="flex flex-col items-center text-center will-change-transform"
          style={{ transform: `translate3d(0, ${headingParallaxY.toFixed(1)}px, 0)` }}
        >
          <div
            className="rn-enter-item flex items-center gap-3 md:gap-4"
            style={{ transitionDelay: '0ms' }}
          >
            <span
              className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#FFD493]/85 md:w-12"
              aria-hidden="true"
            />
            <p
              className="rn-body text-[12px] font-semibold tracking-[0.14em] text-[#FFF3DC] md:text-[13.5px]"
              style={{ textShadow: '0 2px 10px rgba(9, 21, 34, 0.85)' }}
            >
              {t.designation}
            </p>
            <span
              className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#FFD493]/85 md:w-12"
              aria-hidden="true"
            />
          </div>

          <h1
            className="rn-display rn-deva-safe rn-enter-item mt-1 text-center font-bold text-[#FFFFFF] [@media(max-height:640px)]:mt-0.5 [@media(max-height:640px)]:!text-[36px] md:mt-1.5"
            style={{
              fontSize: isEnglish
                ? 'clamp(40px, 10vw, 62px)'
                : 'clamp(42px, 11vw, 62px)',
              textShadow: '0 4px 20px rgba(9, 21, 34, 0.72)',
              transitionDelay: '100ms',
            }}
          >
            {isEnglish ? (
              <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 md:text-[clamp(62px,7.8vh,104px)]">
                <span className="text-[#FFFFFF]">{t.firstName}</span>
                <span className="font-semibold italic text-[#FFD493]">{t.lastName}</span>
              </span>
            ) : (
              <span className="text-[#FFFFFF] md:text-[clamp(64px,8.2vh,110px)]">{t.fullName}</span>
            )}
          </h1>

          {/* Mobile-only animated phrase strip in normal flow so it NEVER overlaps the portrait */}
          <div
            className="rn-enter-item mt-2 flex min-h-[26px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[14.5px] sm:text-[15.5px] [@media(max-height:640px)]:mt-1 [@media(max-height:640px)]:min-h-[22px] [@media(max-height:640px)]:text-[13px] md:hidden"
            style={{ transitionDelay: '180ms' }}
            aria-live="off"
          >
            {renderSplitPhrase(currentPair[0], false, phraseIdx, true)}
            <span className="text-[#BE9258]" aria-hidden="true">·</span>
            {renderSplitPhrase(currentPair[1], true, phraseIdx, true)}
          </div>
        </div>

        {/* Center block: Desktop side phrases flanking larger Smiling Namaste cutout */}
        <div className="relative flex min-h-0 w-full flex-1 items-end justify-center pt-2 md:pt-1">
          {/* Desktop left phrase */}
          <div
            className="rn-enter-item pointer-events-none hidden md:flex md:w-[240px] md:shrink-0 md:items-center md:justify-center md:self-center md:pb-8 lg:w-[280px]"
            style={{
              fontSize: 'clamp(22px, 2.5vw, 32px)',
              transitionDelay: '220ms',
            }}
            aria-live="off"
          >
            {renderSplitPhrase(currentPair[0], false, phraseIdx)}
          </div>

          {/* Centered transparent Smiling Namaste portrait (~8% larger with smooth bottom fade) */}
          <div
            className="relative flex h-[44dvh] max-h-[420px] w-auto shrink-0 items-end justify-center [@media(max-height:640px)]:h-[35dvh] [@media(max-height:640px)]:max-h-[205px] sm:h-[48dvh] md:h-[58dvh] md:max-h-[590px] lg:h-[62dvh] lg:max-h-[640px] will-change-transform"
            style={{ transform: `translate3d(0, ${portraitParallaxY.toFixed(1)}px, 0)` }}
          >
            <img
              src={HERO_CUTOUT_PATH}
              alt={t.fullName}
              width={HERO_CUTOUT_WIDTH}
              height={HERO_CUTOUT_HEIGHT}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="rn-enter-portrait rn-hero-portrait-mask relative z-10 h-full w-auto max-w-[92vw] select-none object-contain object-bottom md:max-w-none"
              style={{ transitionDelay: '200ms' }}
            />
          </div>

          {/* Desktop right phrase */}
          <div
            className="rn-enter-item pointer-events-none hidden md:flex md:w-[240px] md:shrink-0 md:items-center md:justify-center md:self-center md:pb-8 lg:w-[280px]"
            style={{
              fontSize: 'clamp(22px, 2.5vw, 32px)',
              transitionDelay: '260ms',
            }}
            aria-live="off"
          >
            {renderSplitPhrase(currentPair[1], true, phraseIdx)}
          </div>
        </div>

        {/* Bottom block: FIXED untranslated Marathi slogan + Read My Message CTA */}
        <div className="relative z-20 flex flex-col items-center gap-3 pb-1 pt-2 [@media(max-height:640px)]:gap-2 [@media(max-height:640px)]:pb-0 [@media(max-height:640px)]:pt-0.5 md:gap-4 md:pb-1 md:pt-2.5">
          <div className="rn-enter-item text-center" style={{ transitionDelay: '360ms' }}>
            <FixedMarathiSlogan className="text-[clamp(22px,6vw,30px)] [@media(max-height:640px)]:!text-[21px] md:text-[clamp(28px,3.6vh,40px)]" />
          </div>

          <div className="rn-enter-item" style={{ transitionDelay: '460ms' }}>
            <button
              type="button"
              onClick={onOpenManogat}
              data-testid="hero-read-message-btn"
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#091B35] px-6 py-2.5 text-[14.5px] font-semibold text-[#FFFFFF] shadow-[0_12px_28px_rgba(9,21,34,0.44)] ring-1 ring-[#FFD493]/35 transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#A94308] hover:shadow-[0_14px_30px_rgba(169,67,8,0.42)] active:translate-y-0 [@media(max-height:640px)]:min-h-[44px] [@media(max-height:640px)]:px-5 [@media(max-height:640px)]:py-2 [@media(max-height:640px)]:text-[13.5px] md:min-h-[48px] md:px-7 md:text-[15px]"
            >
              <span>{t.heroCta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-left circular white scroll arrow (min 44px touch target) */}
      <button
        type="button"
        onClick={onScrollNext}
        aria-label={t.aria.scrollDown}
        data-testid="hero-scroll-down-btn"
        className="rn-icon-circle absolute bottom-4 left-4 z-20 h-11 w-11 [@media(max-height:640px)]:bottom-3.5 [@media(max-height:640px)]:left-2.5 md:bottom-6 md:left-10"
      >
        <ArrowDown className="h-4 w-4" strokeWidth={2} />
      </button>

      {/* Bottom-right circular white motion pause/resume button (min 44px touch target) */}
      <button
        type="button"
        onClick={onToggleMotion}
        aria-label={motionPaused ? t.aria.resumeMotion : t.aria.pauseMotion}
        aria-pressed={motionPaused}
        data-testid="hero-motion-toggle-btn"
        className="rn-icon-circle absolute bottom-4 right-4 z-20 h-11 w-11 [@media(max-height:640px)]:bottom-3.5 [@media(max-height:640px)]:right-2.5 md:bottom-6 md:right-10"
      >
        {motionPaused ? (
          <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={2} />
        ) : (
          <Pause className="h-4 w-4" strokeWidth={2} />
        )}
      </button>
    </section>
  );
};
