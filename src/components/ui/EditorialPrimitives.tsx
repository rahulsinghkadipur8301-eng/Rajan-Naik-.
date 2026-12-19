import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { PhotoRecord } from '../../data/photos';
import { OFFICIAL_SOCIAL_LINKS, getPhotoDims, getPhotoMediumSrc } from '../../data/photoMedia';
import { SITE_COPY, getSiteLang } from '../../data/siteCopy';
import { useMotion } from '../../contexts/MotionContext';

/* ---- Official BJP Lotus Emblem ---- */
export const BJPBrandMark: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = '',
}) => {
  const dim =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'lg'
        ? 'h-12 w-12'
        : 'h-9 w-9';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#E9E5DC] bg-white p-1 ${dim} ${className}`}
    >
      <img
        src="/bjp-logo.svg"
        alt="BJP"
        className="h-full w-full object-contain"
        decoding="async"
      />
    </span>
  );
};

/* ---- Language Switcher (preserves route, scroll, selected record & photo) ---- */
export const LanguageSwitcher: React.FC<{
  compact?: boolean;
  className?: string;
}> = ({ compact = false, className = '' }) => {
  const { i18n } = useTranslation();
  const active = getSiteLang(i18n.language);

  const langs: { code: 'en' | 'mr' | 'hi'; label: string; short: string }[] = [
    { code: 'en', label: 'EN', short: 'EN' },
    { code: 'mr', label: 'मराठी', short: 'मरा' },
    { code: 'hi', label: 'हिन्दी', short: 'हिं' },
  ];

  const handleChange = (code: 'en' | 'mr' | 'hi') => {
    const scrollY = window.scrollY;
    i18n.changeLanguage(code);
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  };

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#E9E5DC] bg-white/90 px-1.5 py-1 ${className}`}
    >
      {langs.map((item, idx) => {
        const isActive = active === item.code;
        return (
          <React.Fragment key={item.code}>
            {idx > 0 && (
              <span aria-hidden="true" className="text-[11px] text-[#E9E5DC]">
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => handleChange(item.code)}
              aria-pressed={isActive}
              className={`min-h-[30px] rounded px-1.5 text-[12px] font-semibold transition-colors ${
                isActive
                  ? 'bg-[#126343]/10 text-[#126343]'
                  : 'text-[#485951] hover:text-[#192723]'
              }`}
            >
              {compact ? item.short : item.label}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ---- Site-Wide Persistent Motion Pause / Resume Control ---- */
export const MotionToggleButton: React.FC<{ className?: string; showLabel?: boolean }> = ({
  className = '',
  showLabel = false,
}) => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];
  const { userPaused, reducedMotion, toggleUserPaused } = useMotion();

  if (reducedMotion) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-lg border border-[#E9E5DC] bg-white/90 px-2.5 py-1.5 text-xs font-medium text-[#485951] ${className}`}
      >
        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{copy.motionReducedNote}</span>
      </span>
    );
  }

  const label = userPaused ? copy.resumeMotion : copy.pauseMotion;

  return (
    <button
      type="button"
      onClick={toggleUserPaused}
      aria-pressed={userPaused}
      aria-label={label}
      title={label}
      data-testid="motion-toggle-btn"
      className={`inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#E9E5DC] bg-white/90 px-2.5 text-xs font-semibold text-[#192723] transition-colors hover:border-[#AF8647] hover:text-[#126343] ${className}`}
    >
      {userPaused ? (
        <Play className="h-3.5 w-3.5 fill-current text-[#A83B07]" aria-hidden="true" />
      ) : (
        <Pause className="h-3.5 w-3.5 text-[#126343]" aria-hidden="true" />
      )}
      {showLabel && <span>{label}</span>}
    </button>
  );
};

/* ---- Verified Official Social Links (Facebook & Instagram) ---- */
export const SocialLinks: React.FC<{ className?: string; showLabels?: boolean }> = ({
  className = '',
  showLabels = true,
}) => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];

  return (
    <div className={`inline-flex flex-wrap items-center gap-2.5 ${className}`}>
      <a
        href={OFFICIAL_SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${copy.name} — ${copy.facebookLabel}`}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E9E5DC] bg-white px-3 py-2 text-sm font-semibold text-[#192723] transition-all duration-200 hover:border-[#126343] hover:text-[#126343] active:scale-[0.98]"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12A22.7 22.7 0 0 0 14.32 4c-2.45 0-4.12 1.49-4.12 4.24v2.36H7.44v3.2h2.76V22h3.3z" />
        </svg>
        {showLabels && <span>{copy.facebookLabel}</span>}
      </a>
      <a
        href={OFFICIAL_SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${copy.name} — ${copy.instagramLabel}`}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E9E5DC] bg-white px-3 py-2 text-sm font-semibold text-[#192723] transition-all duration-200 hover:border-[#A83B07] hover:text-[#A83B07] active:scale-[0.98]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
        {showLabels && <span>{copy.instagramLabel}</span>}
      </a>
    </div>
  );
};

/* ---- Thin Saffron Scroll Progress Bar ---- */
export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-[#F47A20]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};

/* ---- Subtle Section Reveal (Defaults visible before JS / reduced motion) ---- */
export const RevealBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(true);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) {
      setRevealed(true);
      return;
    }
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    // Never hide content already in or above the viewport on initial load
    if (rect.top < window.innerHeight * 0.92) {
      setRevealed(true);
      return;
    }
    setRevealed(false);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={`${revealed ? 'reveal-in' : 'reveal-ready'} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};

/* ---- Unified White-First SectionHeader (compatible with all existing routes) ---- */
export const SectionHeader: React.FC<{
  index?: string;
  eyebrow: string;
  heading: string;
  sub?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  className?: string;
}> = ({ eyebrow, heading, sub, align = 'left', className = '' }) => {
  const centered = align === 'center';
  return (
    <div className={`space-y-2.5 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      <div className={`flex items-center gap-2.5 ${centered ? 'justify-center' : ''}`}>
        <span aria-hidden="true" className="h-[2px] w-6 bg-[#F47A20]" />
        <span className="type-label text-[#126343]">{eyebrow}</span>
      </div>
      <h2 className="type-h2 text-[#192723]">{heading}</h2>
      {sub && <p className="type-body text-[#485951]">{sub}</p>}
    </div>
  );
};

/* ---- Uncropped Editorial Photo Frame (always preserves natural ratio) ---- */
export const EditorialPhoto: React.FC<{
  photo: PhotoRecord;
  onClick?: () => void;
  className?: string;
  useOriginal?: boolean;
  priority?: boolean;
}> = ({ photo, onClick, className = '', useOriginal = false, priority = false }) => {
  const { i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const dims = getPhotoDims(photo.id);
  const src = useOriginal ? photo.src : getPhotoMediumSrc(photo);

  const img = (
    <img
      src={src}
      alt={photo.alt[lang]}
      width={dims.w}
      height={dims.h}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={photo.title[lang]}
        className={`group block overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-white text-left transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(25,39,35,0.09)] focus-visible:outline-[#A83B07] ${className}`}
      >
        {img}
      </button>
    );
  }

  return (
    <div className={`overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-white ${className}`}>
      {img}
    </div>
  );
};
