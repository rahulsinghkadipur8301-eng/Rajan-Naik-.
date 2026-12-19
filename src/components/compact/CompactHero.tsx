import React from 'react';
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
  onToggleMotion: () => void;
  onOpenManogat: () => void;
  onScrollNext: () => void;
}

/**
 * Approved full-screen homepage matching PDF Page 01:
 * Designation -> Name -> Exact Namaste Portrait in golden radial arch ->
 * Fixed untranslated Marathi slogan -> Single deep-green "Read My Message" CTA.
 * Forbidden: Track Local Work, Contact the Office, extra buttons or stat banners.
 */
export const CompactHero: React.FC<CompactHeroProps> = ({
  lang,
  t,
  entered,
  motionPaused,
  onToggleMotion,
  onOpenManogat,
  onScrollNext,
}) => {
  const isEnglish = lang === 'en';

  return (
    <section
      id="home"
      className="rn-screen flex flex-col items-center justify-center"
      data-entered={entered ? 'true' : 'false'}
      data-testid="compact-hero"
    >
      {/* White radial scrim keeping the moving 4x14 photo wall vibrant at the edges */}
      <div className="rn-hero-wash" aria-hidden="true" />

      {/* Centered portrait composition */}
      <div className="relative z-10 flex h-full w-full max-w-[1160px] flex-col items-center justify-between px-4 pb-6 pt-5 md:px-8 md:pb-8 md:pt-7">
        {/* Top block: Designation + Name */}
        <div className="flex flex-col items-center text-center">
          <div
            className="rn-enter-item flex items-center gap-3 md:gap-4"
            style={{ transitionDelay: '0ms' }}
          >
            <span
              className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#AD813D] md:w-12"
              aria-hidden="true"
            />
            <p
              className="rn-body text-[12px] font-semibold tracking-[0.14em] text-[#544023] md:text-[13.5px]"
              style={{ textShadow: '0 1px 10px rgba(255,255,255,0.92)' }}
            >
              {t.designation}
            </p>
            <span
              className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#AD813D] md:w-12"
              aria-hidden="true"
            />
          </div>

          <h1
            className="rn-display rn-deva-safe rn-enter-item mt-1.5 text-center font-semibold text-[#142F26] md:mt-2"
            style={{
              fontSize: isEnglish
                ? 'clamp(44px, 11vw, 64px)'
                : 'clamp(44px, 11.4vw, 62px)',
              textShadow: '0 2px 16px rgba(255,255,255,0.75)',
              transitionDelay: '110ms',
            }}
          >
            {isEnglish ? (
              <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3.5 md:text-[clamp(68px,8.6vh,112px)]">
                <span className="text-[#104D3E]">{t.firstName}</span>
                <span className="italic font-semibold text-[#A94D1C]">{t.lastName}</span>
              </span>
            ) : (
              <span className="text-[#142F26] md:text-[clamp(68px,8.8vh,114px)]">{t.fullName}</span>
            )}
          </h1>
        </div>

        {/* Center block: Golden radial arch + exact transparent Namaste portrait */}
        <div className="relative flex min-h-0 flex-1 w-full items-end justify-center pt-2">
          <div
            className="rn-enter-arch relative flex h-full max-h-[50dvh] w-auto items-end justify-center md:max-h-[55dvh]"
            style={{
              aspectRatio: '3 / 3.45',
              transitionDelay: '220ms',
            }}
          >
            <div
              className="rn-hero-arch pointer-events-none absolute inset-x-[-2%] bottom-[2%] top-[2%]"
              aria-hidden="true"
            />
            <img
              src={HERO_CUTOUT_PATH}
              alt={t.fullName}
              width={HERO_CUTOUT_WIDTH}
              height={HERO_CUTOUT_HEIGHT}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="rn-enter-portrait rn-hero-portrait-mask relative z-10 h-full w-auto max-w-none select-none object-contain object-bottom"
              style={{ transitionDelay: '320ms' }}
            />
          </div>
        </div>

        {/* Bottom block: FIXED Marathi slogan + SINGLE primary CTA */}
        <div className="relative z-20 flex flex-col items-center gap-3.5 pb-1 pt-2 md:gap-4 md:pb-2 md:pt-3">
          <div className="rn-enter-item" style={{ transitionDelay: '480ms' }}>
            <FixedMarathiSlogan className="text-[clamp(22px,6.1vw,30px)] md:text-[clamp(28px,3.6vh,40px)]" />
          </div>

          <div className="rn-enter-item" style={{ transitionDelay: '620ms' }}>
            <button
              type="button"
              onClick={onOpenManogat}
              data-testid="hero-read-message-btn"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#104D3E] px-6 py-2.5 text-[14px] font-medium text-white shadow-[0_10px_24px_rgba(16,77,62,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#093D30] hover:shadow-[0_14px_30px_rgba(9,61,48,0.34)] active:translate-y-0 md:min-h-[46px] md:px-7 md:text-[15px]"
            >
              <span>{t.heroCta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-left circular scroll arrow */}
      <button
        type="button"
        onClick={onScrollNext}
        aria-label={t.aria.scrollDown}
        data-testid="hero-scroll-down-btn"
        className="rn-icon-circle fixed-none absolute bottom-4 left-4 z-20 h-10 w-10 md:bottom-6 md:left-10 md:h-11 md:w-11"
      >
        <ArrowDown className="h-4 w-4" strokeWidth={1.9} />
      </button>

      {/* Bottom-right circular motion pause/resume button */}
      <button
        type="button"
        onClick={onToggleMotion}
        aria-label={motionPaused ? t.aria.resumeMotion : t.aria.pauseMotion}
        aria-pressed={motionPaused}
        data-testid="hero-motion-toggle-btn"
        className="rn-icon-circle absolute bottom-4 right-4 z-20 h-10 w-10 md:bottom-6 md:right-10 md:h-11 md:w-11"
      >
        {motionPaused ? (
          <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={1.9} />
        ) : (
          <Pause className="h-4 w-4" strokeWidth={1.9} />
        )}
      </button>
    </section>
  );
};
