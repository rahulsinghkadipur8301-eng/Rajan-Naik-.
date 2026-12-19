import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Phone,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PHOTOS, type PhotoRecord } from '../../data/photos';
import {
  HERO_CUTOUT_HEIGHT,
  HERO_CUTOUT_PATH,
  HERO_CUTOUT_WIDTH,
  getPhotoDims,
  getPhotoMediumSrc,
} from '../../data/photoMedia';
import { DEVELOPMENT_PROJECTS, STATUS_META } from '../../data/projects';
import { RAJAN_NAIK_PROFILE } from '../../data/profile';
import { SITE_COPY, getSiteLang } from '../../data/siteCopy';
import {
  BJPBrandMark,
  MotionToggleButton,
  RevealBlock,
  SocialLinks,
} from '../ui/EditorialPrimitives';

/* ============================================================
   01 • CENTRED INTRODUCTION HERO
   Exact transparent PNG cutout centred within 4px on white daylight
   ============================================================ */
export const CentredHero: React.FC<{
  introReady: boolean;
  onOpenManogat: () => void;
}> = ({ introReady, onOpenManogat }) => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];

  return (
    <section
      id="hero"
      aria-label={copy.name}
      className="relative flex min-h-[calc(100svh-58px)] w-full flex-col items-center justify-center px-4 pb-6 pt-[66px] text-center lg:min-h-[min(815px,calc(100svh-68px))] lg:pb-7 lg:pt-[80px]"
    >
      {/* Subtle central white wash only behind typography so moving photo wall stays visible at 30% on edges */}
      <div
        aria-hidden="true"
        className="hero-radial-wash pointer-events-none absolute inset-x-0 top-0 bottom-0 mx-auto max-w-[920px]"
      />

      <div className="relative z-10 flex w-full max-w-[780px] flex-col items-center">
        {/* Name directly above designation */}
        <h1
          className={`type-h1 text-[#192723] ${introReady ? 'hero-line-enter' : 'opacity-100'}`}
          style={{ animationDelay: '0ms' }}
        >
          {copy.name}
        </h1>

        <p
          className={`mt-1.5 text-[15px] font-semibold text-[#126343] sm:text-[17px] ${
            introReady ? 'hero-line-enter' : 'opacity-100'
          }`}
          style={{ animationDelay: '60ms' }}
        >
          {copy.designation}
        </p>

        {/* Exact transparent portrait cutout (no arch, no box, no crop, horizontal center axis) */}
        <div
          className={`relative mt-3 flex w-full justify-center sm:mt-4 ${
            introReady ? 'hero-portrait-enter' : 'opacity-100'
          }`}
        >
          <div className="relative inline-flex justify-center">
            <img
              src={HERO_CUTOUT_PATH}
              alt={`${copy.name} — ${copy.designation}`}
              width={HERO_CUTOUT_WIDTH}
              height={HERO_CUTOUT_HEIGHT}
              fetchPriority="high"
              decoding="async"
              data-testid="hero-cutout-img"
              className="relative z-10 block w-auto max-w-full object-contain select-none h-[clamp(230px,38svh,400px)] lg:h-[clamp(300px,47svh,515px)]"
            />
            {/* Light white fade strictly over the bottom edge of the shirt */}
            <div
              aria-hidden="true"
              className="portrait-bottom-fade pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-[13%]"
            />
            {/* Subtle grounding ellipse shadow */}
            <div
              aria-hidden="true"
              className="portrait-ground-shadow pointer-events-none absolute -bottom-1 left-1/2 z-0 h-5 w-[72%] -translate-x-1/2"
            />
          </div>
        </div>

        {/* Short service theme directly below hands */}
        <p
          className={`mt-2 max-w-[560px] rounded-xl bg-white/75 px-3.5 py-1 text-[16px] font-medium leading-[1.45] text-[#192723] backdrop-blur-[2px] sm:mt-2.5 sm:text-[18px] ${
            introReady ? 'hero-line-enter' : 'opacity-100'
          }`}
          style={{ animationDelay: '120ms' }}
        >
          {copy.theme}
        </p>

        {/* Two clear actions */}
        <div
          className={`mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-5 ${
            introReady ? 'hero-line-enter' : 'opacity-100'
          }`}
          style={{ animationDelay: '180ms' }}
        >
          <Link
            to="/development"
            className="type-btn group inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#A83B07] px-5 py-2.5 text-white shadow-[0_6px_18px_rgba(168,59,7,0.2)] transition-all duration-200 hover:bg-[#8B3005] active:scale-[0.98]"
          >
            <span>{copy.primaryCta}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/contact"
            className="type-btn inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-[#126343]/35 bg-white px-5 py-2.5 text-[#126343] transition-all duration-200 hover:border-[#126343] hover:bg-[#126343]/5 active:scale-[0.98]"
          >
            <span>{copy.secondaryCta}</span>
          </Link>
        </div>

        {/* Subtle open-letter reopen link */}
        <button
          type="button"
          onClick={onOpenManogat}
          data-testid="reopen-manogat-btn"
          title={copy.openLetterTooltip}
          className="mt-3 inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-white/82 px-3 py-1 text-[13px] font-semibold text-[#192723] underline decoration-[#AF8647]/80 underline-offset-4 backdrop-blur-[2px] transition-colors hover:bg-white hover:text-[#A83B07]"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.messageLink}</span>
        </button>
      </div>
    </section>
  );
};

/* ============================================================
   02 • WORK IN NALASOPARA
   Left: general landscape field visit (09) + 2 supporting photos (53, 55)
   Right: 3 concise project summaries linked to 13-record tracker
   ============================================================ */
export const WorkHomeSection: React.FC<{
  onOpenPhoto: (photo: PhotoRecord, list?: PhotoRecord[]) => void;
}> = ({ onOpenPhoto }) => {
  const { i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const copy = SITE_COPY[lang];
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const mainPhoto = PHOTOS.find((p) => p.id === '09')!;
  const supportPhotos = [
    PHOTOS.find((p) => p.id === '53')!,
    PHOTOS.find((p) => p.id === '55')!,
  ];
  const fieldList = [mainPhoto, ...supportPhotos];

  // Top 3 priority records: Achhole hospital, Railway flyover proposal, Revised DP plan
  const featuredProjects = useMemo(() => {
    const bySlug = (slug: string) => DEVELOPMENT_PROJECTS.find((p) => p.slug === slug);
    const chosen = [
      bySlug('achhole-multispeciality-hospital'),
      bySlug('oswal-nagari-flyover'),
      bySlug('vasai-virar-development-plan'),
    ].filter((p): p is NonNullable<typeof p> => Boolean(p));
    return chosen.length === 3 ? chosen : DEVELOPMENT_PROJECTS.slice(0, 3);
  }, []);

  return (
    <section id="work" className="section-pad relative">
      <div className="editorial-container">
        <RevealBlock className="reading-surface p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left column: General field-visit photos (explicitly uncropped) */}
            <div className="lg:col-span-6">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => onOpenPhoto(mainPhoto, fieldList)}
                  aria-label={mainPhoto.title[lang]}
                  className="group block w-full overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8]"
                >
                  <img
                    src={getPhotoMediumSrc(mainPhoto)}
                    alt={mainPhoto.alt[lang]}
                    width={getPhotoDims(mainPhoto.id).w}
                    height={getPhotoDims(mainPhoto.id).h}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto max-h-[320px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.012]"
                  />
                </button>
                <div className="grid grid-cols-2 gap-3">
                  {supportPhotos.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => onOpenPhoto(sp, fieldList)}
                      aria-label={sp.title[lang]}
                      className="group flex h-[126px] items-center justify-center overflow-hidden rounded-[10px] border border-[#E9E5DC] bg-[#FCFBF8] sm:h-[138px]"
                    >
                      <img
                        src={getPhotoMediumSrc(sp)}
                        alt={sp.alt[lang]}
                        width={getPhotoDims(sp.id).w}
                        height={getPhotoDims(sp.id).h}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    </button>
                  ))}
                </div>
                <p className="text-[12px] text-[#485951]">{copy.workPhotoNote}</p>
              </div>
            </div>

            {/* Right column: Section heading + 3 concise project rows */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <h2 className="type-h2 text-[#192723]">{copy.workHeading}</h2>
                <p className="type-body mt-2 text-[#485951]">{copy.workIntro}</p>

                <div className="mt-6 divide-y divide-[#E9E5DC] border-y border-[#E9E5DC]">
                  {featuredProjects.map((project) => {
                    const meta = STATUS_META[project.status];
                    const expanded = selectedSlug === project.slug;
                    return (
                      <div key={project.slug} className="relative py-4">
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-0 left-0 top-0 w-[2px] bg-[#F47A20] transition-opacity duration-200 ${
                            expanded ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                        <div className={`transition-transform duration-200 ${expanded ? 'pl-3' : ''}`}>
                          <div className="flex flex-wrap items-center gap-2 text-[12px]">
                            <span
                              className={`inline-flex rounded-md border px-2 py-0.5 font-semibold ${meta.toneClass}`}
                            >
                              {meta.label[lang]}
                            </span>
                            <span className="text-[#485951]">{project.lastVerifiedDate}</span>
                          </div>
                          <div className="mt-1.5 flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedSlug((cur) => (cur === project.slug ? null : project.slug))
                              }
                              aria-expanded={expanded}
                              className="text-left text-[17px] font-semibold leading-[1.35] text-[#192723] transition-colors hover:text-[#126343] sm:text-[18px]"
                            >
                              {project.title[lang]}
                            </button>
                            <Link
                              to={`/development/${project.slug}`}
                              aria-label={`${project.title[lang]} — details`}
                              className="group mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E9E5DC] text-[#126343] transition-colors hover:border-[#126343] hover:bg-[#126343] hover:text-white"
                            >
                              <ArrowRight
                                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[2px]"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                          {expanded && (
                            <p className="mt-2 text-[14px] leading-[1.55] text-[#485951]">
                              {project.description[lang]}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/development"
                  className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#126343] underline decoration-[#AF8647]/60 underline-offset-4 transition-colors hover:text-[#A83B07]"
                >
                  <span>{copy.workViewAll}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

/* ============================================================
   03 • WITH THE COMMUNITY
   Full-colour uncropped horizontal photo ribbon (5–7 desktop, 2–3 mobile)
   No forced autoplay; swipe + prev/next + position counter + lightbox
   ============================================================ */
export const CommunityRibbonSection: React.FC<{
  onOpenPhoto: (photo: PhotoRecord, list?: PhotoRecord[]) => void;
}> = ({ onOpenPhoto }) => {
  const { i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const copy = SITE_COPY[lang];
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  // Curated ordered-by-theme sample from the 56 originals (excluding hero photo 14 and review-flagged 39/46)
  const ribbonPhotos = useMemo(() => {
    const preferredIds = [
      '42', '04', '28', '18', '47', '30', '34', '23', '51', '36', '12', '33', '26', '56',
    ];
    return preferredIds
      .map((id) => PHOTOS.find((p) => p.id === id))
      .filter((p): p is PhotoRecord => Boolean(p));
  }, []);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const approxStep = Math.max(200, el.clientWidth / 4);
    const idx = Math.min(
      ribbonPhotos.length,
      Math.max(1, Math.round(el.scrollLeft / approxStep) + 1),
    );
    setActiveIndex(idx);
  };

  const scrollByDir = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.72), behavior: 'smooth' });
  };

  return (
    <section id="community" className="section-pad-sm relative">
      <div className="editorial-container">
        <RevealBlock className="reading-surface-pearl p-5 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="type-h2 text-[#192723]">{copy.communityHeading}</h2>
              <p className="type-body mt-1.5 text-[#485951]">{copy.communityIntro}</p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="mr-1 text-[13px] font-semibold tabular-nums text-[#485951]">
                {activeIndex} / {ribbonPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => scrollByDir(-1)}
                aria-label={copy.prevPhoto}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E5DC] bg-white text-[#192723] transition-colors hover:border-[#126343] hover:text-[#126343]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDir(1)}
                aria-label={copy.nextPhoto}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E5DC] bg-white text-[#192723] transition-colors hover:border-[#126343] hover:text-[#126343]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Uncropped horizontal editorial ribbon */}
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-2"
          >
            {ribbonPhotos.map((photo) => {
              const dims = getPhotoDims(photo.id);
              const ratio = dims.w / dims.h;
              // Target 5-7 visible on desktop (~160-240px wide), 2-3 on mobile (~145-190px wide)
              const desktopHeight = 190;
              const widthPx = Math.max(132, Math.min(310, Math.round(desktopHeight * ratio)));
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenPhoto(photo, PHOTOS)}
                  aria-label={photo.title[lang]}
                  className="group shrink-0 overflow-hidden rounded-[10px] border border-[#E9E5DC] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(25,39,35,0.08)]"
                  style={{ width: `${widthPx}px`, height: `${desktopHeight}px` }}
                >
                  <img
                    src={getPhotoMediumSrc(photo)}
                    alt={photo.alt[lang]}
                    width={dims.w}
                    height={dims.h}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E9E5DC] pt-4">
            <Link
              to="/gallery"
              className="group inline-flex min-h-[40px] items-center gap-1.5 text-[15px] font-semibold text-[#126343] transition-colors hover:text-[#A83B07]"
            >
              <span>{copy.communityViewAll}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/journey"
              className="group inline-flex min-h-[40px] items-center gap-1.5 text-[15px] font-semibold text-[#192723] underline decoration-[#AF8647]/60 underline-offset-4 transition-colors hover:text-[#126343]"
            >
              <span>{copy.communityJourney}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

/* ============================================================
   04 • REACH THE OFFICE (Centred invitation + line-art graphic)
   ============================================================ */
export const ReachOfficeSection: React.FC = () => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];

  return (
    <section id="reach-office" className="section-pad-sm relative">
      <div className="editorial-container">
        <RevealBlock className="reading-surface mx-auto max-w-3xl px-6 py-8 text-center sm:px-10 sm:py-10">
          {/* Lightweight architectural line-art emblem */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 28"
            className="mx-auto mb-3 h-7 w-28 text-[#AF8647]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <line x1="4" y1="20" x2="46" y2="20" />
            <path d="M46 20 Q60 4 74 20" stroke="#F47A20" strokeWidth="1.6" />
            <circle cx="60" cy="14" r="2.2" fill="#AF8647" stroke="none" />
            <line x1="74" y1="20" x2="116" y2="20" />
          </svg>

          <h2 className="type-h2 text-[#192723]">{copy.contactHeading}</h2>
          <p className="type-body mx-auto mt-2 max-w-xl text-[#485951]">{copy.contactIntro}</p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:+91${RAJAN_NAIK_PROFILE.publicPhone}`}
              className="type-btn inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#A83B07] px-5 py-2.5 text-white transition-all duration-200 hover:bg-[#8B3005] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                +91 {RAJAN_NAIK_PROFILE.publicPhone.slice(0, 5)} {RAJAN_NAIK_PROFILE.publicPhone.slice(5)}
              </span>
            </a>
            <Link
              to="/contact"
              className="type-btn group inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-[#126343]/35 bg-white px-5 py-2.5 text-[#126343] transition-all duration-200 hover:border-[#126343] hover:bg-[#126343]/5 active:scale-[0.98]"
            >
              <span>{copy.contactPage}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <p className="mt-3 text-[12px] text-[#485951]">
            {copy.officialPhoneLabel}:{' '}
            <a
              href={RAJAN_NAIK_PROFILE.publicPhoneSource}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#126343] underline underline-offset-2"
            >
              {copy.phoneSourceLabel}
            </a>
          </p>

          <div className="mt-5 flex justify-center">
            <SocialLinks />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

/* ============================================================
   COMPACT WHITE FOOTER (Safe-area aware above mobile bottom nav)
   ============================================================ */
export const CompactWhiteFooter: React.FC<{
  onOpenManogat?: () => void;
}> = ({ onOpenManogat }) => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];

  return (
    <footer
      className="relative z-10 mt-6 border-t border-[#E9E5DC] bg-white/95 backdrop-blur-sm"
      style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
    >
      <div className="editorial-container py-6 pb-[74px] lg:pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BJPBrandMark size="sm" />
            <div>
              <p className="text-[14px] font-bold text-[#192723]">{copy.name}</p>
              <p className="text-[12px] text-[#485951]">{copy.designation}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold text-[#485951]">
            {onOpenManogat && (
              <button
                type="button"
                onClick={onOpenManogat}
                className="text-[#A83B07] transition-colors hover:underline"
              >
                {copy.messageLink}
              </button>
            )}
            <Link to="/biography" className="hover:text-[#126343]">
              {copy.navBiography}
            </Link>
            <Link to="/assembly" className="hover:text-[#126343]">
              {copy.navAssembly}
            </Link>
            <Link to="/public-records" className="hover:text-[#126343]">
              {copy.navRecords}
            </Link>
            <Link to="/news" className="hover:text-[#126343]">
              {copy.navNews}
            </Link>
            <Link to="/privacy" className="hover:text-[#126343]">
              {copy.privacy}
            </Link>
            <Link to="/disclaimer" className="hover:text-[#126343]">
              {copy.disclaimer}
            </Link>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E5DC] pt-4 text-[12px] text-[#485951]">
          <p>{copy.demoDisclosure}</p>
          <div className="flex items-center gap-3">
            <MotionToggleButton showLabel />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-semibold text-[#126343] hover:underline"
            >
              {copy.backToTop} ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
