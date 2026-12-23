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
          : 'flex flex-col items-center gap-1 leading-[1.16]'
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
      data-paused={motionPaused ? 'true' : 'false'}
      data-testid="compact-hero"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={() => onHoverWallPhoto?.(null)}
      onClick={handleHeroClick}
    >
      {/* Midnight Navy vignette keeping 88% moving photo wall rich and readable */}
      <div className="rn-hero-wash" aria-hidden="true" />

      <div className="relative z-10 flex h-full w-full max-w-[1320px] flex-1 flex-col items-center justify-between px-3.5 pb-3 pt-3 [@media(max-height:640px)]:py-2 sm:px-5 sm:pb-4 sm:pt-4 md:px-10 md:pb-6 md:pt-6">
        {/* Top block: Designation + Matte Sculpted 3D Main Name */}
        <div
          className="relative z-20 flex shrink-0 flex-col items-center text-center will-change-transform"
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
              className="rn-body text-[11.5px] font-semibold tracking-[0.14em] text-[#FFF3DC] sm:text-[12.5px] md:text-[13.5px]"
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
            className="rn-display rn-deva-safe rn-enter-item rn-hero-3d-title mt-1 text-center font-bold [@media(max-height:640px)]:mt-0.5 [@media(max-height:640px)]:!text-[36px] md:mt-1.5"
            style={{
              fontSize: isEnglish
                ? 'clamp(38px, 9.6vw, 60px)'
                : 'clamp(40px, 10.6vw, 62px)',
              transitionDelay: '100ms',
            }}
          >
            {isEnglish ? (
              <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 md:text-[clamp(62px,7.8vh,102px)]">
                <span>{t.firstName}</span>
                <span className="font-semibold italic text-[#E7D4B1]">{t.lastName}</span>
              </span>
            ) : (
              <span className="md:text-[clamp(64px,8vh,106px)]">{t.fullName}</span>
            )}
          </h1>

          {/* Mobile-only animated phrase strip in normal flow so it NEVER overlaps the portrait */}
          <div
            className="rn-enter-item relative z-20 mt-1.5 flex min-h-[24px] flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 pb-0.5 text-[13.5px] sm:text-[15px] [@media(max-height:640px)]:mt-0.5 [@media(max-height:640px)]:min-h-[20px] [@media(max-height:640px)]:text-[12px] md:hidden"
            style={{ transitionDelay: '180ms' }}
            aria-live="off"
          >
            {renderSplitPhrase(currentPair[0], false, phraseIdx, true)}
            <span className="text-[#BE9258]" aria-hidden="true">·</span>
            {renderSplitPhrase(currentPair[1], true, phraseIdx, true)}
          </div>
        </div>

        {/* Center block: Desktop side phrases flanking flexible Smiling Namaste cutout */}
        <div className="relative flex min-h-0 w-full flex-1 items-end justify-center overflow-visible pt-1 md:pt-0">
          {/* Desktop left phrase */}
          <div
            className="rn-enter-item pointer-events-none hidden md:flex md:w-[240px] md:shrink-0 md:items-center md:justify-center md:self-center md:pb-12 lg:w-[290px]"
            style={{
              fontSize: 'clamp(22px, 2.4vw, 31px)',
              transitionDelay: '220ms',
            }}
            aria-live="off"
          >
            {renderSplitPhrase(currentPair[0], false, phraseIdx)}
          </div>

          {/* Centered transparent Smiling Namaste portrait flexibly sized to viewport height */}
          <div
            className="relative flex h-full max-h-[520px] min-h-0 w-auto shrink items-end justify-center will-change-transform md:max-h-[600px]"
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
              className="rn-enter-portrait rn-hero-portrait-mask relative z-10 h-full max-h-full w-auto max-w-[90vw] select-none object-contain object-bottom md:max-w-none"
              style={{ transitionDelay: '200ms' }}
            />
          </div>

          {/* Desktop right phrase */}
          <div
            className="rn-enter-item pointer-events-none hidden md:flex md:w-[240px] md:shrink-0 md:items-center md:justify-center md:self-center md:pb-12 lg:w-[290px]"
            style={{
              fontSize: 'clamp(22px, 2.4vw, 31px)',
              transitionDelay: '260ms',
            }}
            aria-live="off"
          >
            {renderSplitPhrase(currentPair[1], true, phraseIdx)}
          </div>
        </div>

        {/* Bottom block: FIXED Marathi slogan + CTA flanked by Scroll/Pause buttons + tiny Social icon buttons */}
        <div className="relative z-20 flex w-full shrink-0 flex-col items-center gap-2 pt-1 [@media(max-height:640px)]:gap-1.5 md:gap-2.5 md:pt-1.5">
          <div className="rn-enter-item text-center" style={{ transitionDelay: '340ms' }}>
            <FixedMarathiSlogan className="text-[clamp(20px,5.6vw,29px)] [@media(max-height:640px)]:!text-[19px] md:text-[clamp(28px,3.4vh,38px)]" />
          </div>

          {/* Action bar: Scroll down | Read My Message | Pause/Play (guarantees zero overlap/clipping at any height) */}
          <div className="rn-enter-item flex w-full items-center justify-between gap-2 md:justify-center" style={{ transitionDelay: '420ms' }}>
            <button
              type="button"
              onClick={onScrollNext}
              aria-label={t.aria.scrollDown}
              data-testid="hero-scroll-down-btn"
              className="rn-icon-circle h-11 w-11 shrink-0 md:absolute md:bottom-0 md:left-0"
            >
              <ArrowDown className="h-4 w-4" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={onOpenManogat}
              data-testid="hero-read-message-btn"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#091B35] px-5 py-2 text-[14px] font-semibold text-[#FFFFFF] shadow-[0_10px_24px_rgba(9,21,34,0.44)] ring-1 ring-[#BE9258]/45 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A94308] active:translate-y-0 md:min-h-[46px] md:px-7 md:text-[15px]"
            >
              <span>{t.heroCta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onToggleMotion}
              aria-label={motionPaused ? t.aria.resumeMotion : t.aria.pauseMotion}
              aria-pressed={motionPaused}
              data-testid="hero-motion-toggle-btn"
              className="rn-icon-circle h-11 w-11 shrink-0 md:absolute md:bottom-0 md:right-0"
            >
              {motionPaused ? (
                <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={2} />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={2} />
              )}
            </button>
          </div>

          {/* Discreet tiny verified social icon buttons on the main hero screen */}
          <div
            className="rn-enter-item flex items-center justify-center gap-2.5"
            style={{ transitionDelay: '480ms' }}
            aria-label={t.connect.officialChannelsOnly}
          >
            <a
              href="https://www.instagram.com/mla_rajannaikbjp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @mla_rajannaikbjp"
              title="Instagram @mla_rajannaikbjp"
              data-testid="hero-social-instagram"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#BE9258]/45 bg-[#091B35]/85 text-[#F4EFE6] transition-colors hover:border-[#FFD493] hover:bg-[#A94308] [@media(min-height:641px)]:h-8 [@media(min-height:641px)]:w-8"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/rajannaikbjp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook @rajannaikbjp"
              title="Facebook @rajannaikbjp"
              data-testid="hero-social-facebook"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#BE9258]/45 bg-[#091B35]/85 text-[#F4EFE6] transition-colors hover:border-[#FFD493] hover:bg-[#A94308] [@media(min-height:641px)]:h-8 [@media(min-height:641px)]:w-8"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true" fill="currentColor">
                <path d="M13.5 21v-7.5h2.55l.38-3H13.5V8.58c0-.87.24-1.46 1.49-1.46h1.6V4.43A21.3 21.3 0 0 0 14.25 4.3c-2.31 0-3.9 1.41-3.9 4v2.22H7.75v3h2.6V21h3.15Z" />
              </svg>
            </a>
            <a
              href="https://x.com/Rajannaikbjp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X @Rajannaikbjp"
              title="X @Rajannaikbjp"
              data-testid="hero-social-x"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#BE9258]/45 bg-[#091B35]/85 text-[#F4EFE6] transition-colors hover:border-[#FFD493] hover:bg-[#A94308] [@media(min-height:641px)]:h-8 [@media(min-height:641px)]:w-8"
            >
              <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden="true" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
