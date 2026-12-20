import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Menu, Phone, ShieldCheck } from 'lucide-react';
import {
  COMPACT_PHOTO_BY_NUM,
  COMPACT_SECTIONS,
  HERO_FEATURE_PHOTO_IDS,
  type CompactSectionId,
} from '../../data/compactManifest';
import { RAJAN_NAIK_PROFILE } from '../../data/profile';
import type { CompactDictionary } from '../../data/compactTranslations';

interface CompactFooterProps {
  t: CompactDictionary;
  scrollOffsetPx?: number;
  onOpenJoin: () => void;
  onOpenFeedback: () => void;
  onOpenRequest: () => void;
  onOpenGallery: () => void;
  onOpenManogat: () => void;
  onOpenPrivacy: () => void;
  onNavigateSection: (sectionId: CompactSectionId) => void;
  onBackToTop: () => void;
}

/**
 * Recognisable official-style SVG brand icons for the EXACTLY 3 verified social platforms.
 * No YouTube account, follower counts, or verification badges.
 */
const SocialBrandIcon: React.FC<{ id: 'instagram' | 'facebook' | 'x' }> = ({ id }) => {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
        <path d="M13.5 21v-7.5h2.55l.38-3H13.5V8.58c0-.87.24-1.46 1.49-1.46h1.6V4.43A21.3 21.3 0 0 0 14.25 4.3c-2.31 0-3.9 1.41-3.9 4v2.22H7.75v3h2.6V21h3.15Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
};

const SOCIAL_LINKS = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@mla_rajannaikbjp',
    href: 'https://www.instagram.com/mla_rajannaikbjp',
    accent: '#C13584',
    tint: '#FDF2F7',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '@rajannaikbjp',
    href: 'https://www.facebook.com/rajannaikbjp',
    accent: '#1877F2',
    tint: '#F0F6FE',
  },
  {
    id: 'x',
    name: 'X',
    handle: '@Rajannaikbjp',
    href: 'https://x.com/Rajannaikbjp',
    accent: '#091B35',
    tint: '#F3F5F8',
  },
] as const;

/**
 * 3-band footer:
 * 1) Social strip ("Stay connected with Rajan Naik") with EXACTLY 3 verified platforms (Instagram, Facebook, X)
 * 2) Cinematic Join #Teamrajannaik banner with clear smiling portrait visible on BOTH desktop and mobile
 * 3) Compact #091522 Midnight Navy footer with Quick Links, Share Feedback, verified contact info, Privacy Policy, and Back to Top
 */
export const CompactFooter: React.FC<CompactFooterProps> = ({
  t,
  scrollOffsetPx = 0,
  onOpenJoin,
  onOpenFeedback,
  onOpenRequest,
  onOpenGallery,
  onOpenManogat,
  onOpenPrivacy,
  onNavigateSection,
  onBackToTop,
}) => {
  const [sectionsOpen, setSectionsOpen] = useState(false);
  const [bannerInView, setBannerInView] = useState(false);
  const menuRef = useRef<HTMLLIElement | null>(null);
  const bannerRef = useRef<HTMLElement | null>(null);

  const portraitPhoto = COMPACT_PHOTO_BY_NUM.get(HERO_FEATURE_PHOTO_IDS.portrait);
  const crowdPhoto = COMPACT_PHOTO_BY_NUM.get(HERO_FEATURE_PHOTO_IDS.bannerCrowd);
  const portraitSrc = portraitPhoto?.mediumSrc ?? '/images/gallery-medium/14-welcome-portrait.webp';
  const crowdSrc = crowdPhoto?.mediumSrc ?? '/images/gallery-medium/28-view-from-the-stage.webp';

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setBannerInView(true);
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Subtle GPU-only parallax on the crowd background inside the banner
  const bannerParallaxY = (() => {
    const el = bannerRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const progress = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
    return Math.round(progress * 18);
  })();
  // Keep scrollOffsetPx referenced so parallax updates cleanly on scroll
  void scrollOffsetPx;

  useEffect(() => {
    if (!sectionsOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setSectionsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSectionsOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [sectionsOpen]);

  return (
    <div id="contact" className="rn-footer-snap relative z-20 w-full bg-[#FFFFFF]" data-testid="compact-footer">
      {/* BAND 1: White Social Media Strip (EXACTLY 3 verified platforms — NO YouTube) */}
      <section className="w-full border-t border-[#BE9258]/30 bg-[#FFFFFF] px-4 py-8 md:px-10 md:py-10">
        <div className="mx-auto flex max-w-[1340px] flex-col items-center justify-between gap-5 lg:flex-row lg:gap-8">
          <div className="text-center lg:text-left">
            <h2 className="rn-display rn-deva-safe text-[24px] font-bold text-[#091B35] md:text-[30px]">
              {t.connect.heading}
            </h2>
            <p className="rn-body mt-1 text-[13.5px] text-[#172E50]">
              {t.connect.officialChannelsOnly}
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 lg:w-auto">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`social-link-${item.id}`}
                className="group flex min-h-[56px] items-center gap-3 rounded-2xl border border-[#091B35]/12 bg-[#FCFAF6] py-2 pl-2 pr-4 text-[#091B35] shadow-[0_3px_12px_rgba(9,27,53,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BE9258]/55 hover:bg-[#FFFFFF] hover:shadow-[0_10px_22px_rgba(9,27,53,0.12)]"
              >
                <div className="relative shrink-0">
                  <img
                    src={portraitSrc}
                    alt=""
                    width={42}
                    height={42}
                    loading="lazy"
                    className="h-10 w-10 rounded-full object-cover object-top ring-1 ring-[#FFFFFF]"
                  />
                  <span
                    className="absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: item.tint, color: item.accent }}
                  >
                    <SocialBrandIcon id={item.id} />
                  </span>
                </div>
                <span className="min-w-0 flex-1 leading-tight">
                  <span
                    className="block text-[14px] font-bold"
                    style={{ color: item.accent }}
                  >
                    {item.name}
                  </span>
                  <span className="block truncate text-[12px] font-medium text-[#172E50]">
                    {item.handle}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#091B35]/55 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A94308]" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 2: Vibrant Cinematic Join #Teamrajannaik Banner */}
      <section
        ref={bannerRef}
        className="relative isolate flex w-full items-center overflow-hidden bg-[#0E2342] text-[#FFFFFF] md:min-h-[320px]"
        data-testid="join-team-banner"
        data-banner-inview={bannerInView ? 'true' : 'false'}
      >
        {/* Vibrant authentic crowd photo (88% opacity, 20s 1.00->1.05 cinematic zoom + subtle parallax) */}
        <div
          className="pointer-events-none absolute -inset-y-6 inset-x-0 -z-20 will-change-transform"
          style={{ transform: `translate3d(0, ${bannerParallaxY}px, 0)` }}
          aria-hidden="true"
        >
          <img
            src={crowdSrc}
            alt=""
            loading="lazy"
            className="rn-join-bg-zoom h-full w-full object-cover object-[center_44%] opacity-[0.88]"
          />
        </div>

        {/* Subtle 15-20% dark navy base + soft directional gradient solely for crisp text readability */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(96deg, rgba(9,27,53,0.16) 0%, rgba(9,27,53,0.22) 30%, rgba(9,27,53,0.58) 54%, rgba(9,27,53,0.40) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 md:hidden"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,27,53,0.16) 0%, rgba(9,27,53,0.44) 48%, rgba(9,27,53,0.56) 100%)',
          }}
        />

        {/* Desktop side smiling portrait — 100% opacity, edges blended naturally into crowd photo */}
        <img
          src={portraitSrc}
          alt={t.fullName}
          loading="lazy"
          className="rn-join-portrait-mask rn-join-reveal pointer-events-none absolute inset-y-0 left-0 -z-10 hidden h-full w-[38%] max-w-[440px] object-cover object-[50%_18%] opacity-100 md:block"
          style={{ transitionDelay: '40ms' }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1340px] flex-col items-center px-5 py-9 text-center md:ml-[31%] md:items-start md:px-10 md:py-12 md:text-left lg:ml-[33%]">
          {/* Mobile smiling circular portrait — 100% visible, clear face framing */}
          <div className="rn-join-reveal mb-4 md:hidden" style={{ transitionDelay: '40ms' }}>
            <img
              src={portraitSrc}
              alt={t.fullName}
              width={104}
              height={104}
              loading="lazy"
              className="h-[104px] w-[104px] rounded-full object-cover object-[50%_18%] opacity-100 ring-2 ring-[#FFD493]/85 shadow-[0_12px_28px_rgba(9,21,34,0.48)]"
            />
          </div>

          <h2
            className="rn-display rn-deva-safe rn-join-reveal text-[26px] font-bold leading-[1.2] text-[#FFFFFF] md:text-[38px]"
            style={{
              textShadow: '0 2px 16px rgba(9, 21, 34, 0.85), 0 1px 3px rgba(0, 0, 0, 0.55)',
              transitionDelay: '100ms',
            }}
          >
            {t.connect.joinHeading.split(/(#Teamrajannaik)/i).map((part, i) =>
              /#Teamrajannaik/i.test(part) ? (
                <span key={i} className="text-[#FFD493]">
                  {part}
                </span>
              ) : (
                <React.Fragment key={i}>{part}</React.Fragment>
              ),
            )}
          </h2>
          <p
            className="rn-body rn-join-reveal mt-2.5 max-w-[610px] text-[15.5px] font-medium leading-relaxed text-[#FFFFFF] md:text-[18px]"
            style={{
              textShadow: '0 2px 14px rgba(9, 21, 34, 0.88), 0 1px 2px rgba(0, 0, 0, 0.6)',
              transitionDelay: '180ms',
            }}
          >
            {t.connect.joinDescription}
          </p>

          <div
            className="rn-join-reveal mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center md:justify-start"
            style={{ transitionDelay: '250ms' }}
          >
            <button
              type="button"
              onClick={onOpenJoin}
              data-testid="banner-join-now-btn"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#A94308] px-6 py-2.5 text-[15px] font-semibold text-[#FFFFFF] shadow-[0_10px_24px_rgba(9,21,34,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EF791B] active:scale-[0.98]"
            >
              <span>{t.connect.joinButton}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenFeedback}
              data-testid="banner-feedback-btn"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FCFAF6] px-6 py-2.5 text-[15px] font-semibold text-[#091B35] shadow-[0_10px_24px_rgba(9,21,34,0.32)] ring-1 ring-[#FFD493]/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] active:scale-[0.98]"
            >
              <span>{t.connect.feedbackButton}</span>
            </button>
          </div>
        </div>
      </section>

      {/* BAND 3: Compact 3-Column Navy Footer (#091522) */}
      <footer className="relative overflow-visible bg-[#091522] text-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 py-8 md:px-10 md:py-9">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
            {/* Column 1: Quick Links */}
            <div>
              <h3 className="rn-body text-[16px] font-bold text-[#FFFFFF]">
                {t.connect.quickLinksHeading}
              </h3>
              <ul className="mt-3 space-y-2 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenManogat}
                    data-testid="footer-read-message-btn"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-medium text-[#FFB870] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>{t.connect.readMessage}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenGallery}
                    data-testid="footer-gallery-btn"
                    className="inline-flex min-h-[36px] cursor-pointer items-center border-0 bg-transparent p-0 font-medium text-[#FFB870] transition-colors hover:text-[#FFFFFF]"
                  >
                    {t.connect.galleryCount}
                  </button>
                </li>
                <li ref={menuRef} className="relative inline-block">
                  <button
                    type="button"
                    onClick={() => setSectionsOpen((v) => !v)}
                    aria-expanded={sectionsOpen}
                    aria-haspopup="menu"
                    data-testid="footer-all-sections-btn"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-medium text-[#FFB870] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>{t.aria.allSections}</span>
                    <Menu className="h-3.5 w-3.5" />
                  </button>

                  {sectionsOpen && (
                    <div
                      role="menu"
                      aria-label={t.aria.allSections}
                      className="absolute bottom-[calc(100%+10px)] left-0 z-[90] w-[264px] overflow-hidden rounded-xl border border-[#BE9258]/40 bg-[#FCFAF6] py-1.5 text-[#091B35] shadow-[0_18px_40px_rgba(0,0,0,0.48)]"
                    >
                      {COMPACT_SECTIONS.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setSectionsOpen(false);
                            onNavigateSection(sec.id);
                          }}
                          className="flex min-h-[40px] w-full items-center gap-2.5 px-3.5 py-2 text-left text-[13.5px] transition-colors hover:bg-[#F5F2EC]"
                        >
                          <span className="w-5 shrink-0 font-semibold tabular-nums text-[#EF791B]">
                            {sec.number}
                          </span>
                          <span className="truncate font-medium">{t.sections[sec.id].title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    data-testid="footer-privacy-btn"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-medium text-[#E2E8F0] transition-colors hover:text-[#FFB870]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#BE9258]" />
                    <span>{t.connect.privacyPolicy}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Share Feedback */}
            <div>
              <h3 className="rn-body text-[16px] font-bold text-[#FFFFFF]">
                {t.connect.feedbackHeading}
              </h3>
              <p className="rn-body mt-2.5 text-[14px] leading-relaxed text-[#E2E8F0]">
                {t.connect.feedbackSummary}
              </p>
              <button
                type="button"
                onClick={onOpenRequest}
                data-testid="footer-draft-request-btn"
                className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-[14px] font-semibold text-[#FFB870] transition-colors hover:text-[#FFFFFF]"
              >
                <span>{t.connect.draftRequest}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Column 3: Verified Contact */}
            <div>
              <h3 className="rn-body text-[16px] font-bold text-[#FFFFFF]">
                {t.connect.contactHeading}
              </h3>
              <p className="rn-display mt-2.5 text-[19px] font-semibold text-[#FFFFFF]">
                {t.fullName}
              </p>
              <p className="rn-body text-[13.5px] text-[#E2E8F0]">{t.designation}</p>
              <a
                href={`tel:${RAJAN_NAIK_PROFILE.publicPhone}`}
                className="mt-2.5 inline-flex min-h-[36px] items-center gap-2 text-[14px] font-semibold tabular-nums text-[#FFB870] transition-colors hover:text-[#FFFFFF]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{RAJAN_NAIK_PROFILE.publicPhone}</span>
              </a>
              <p className="rn-body mt-0.5 text-[11.5px] text-[#E2E8F0]/75">
                {t.connect.verifiedPhoneLabel} ·{' '}
                <a
                  href={RAJAN_NAIK_PROFILE.publicPhoneSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#BE9258]/50 underline-offset-2 hover:text-[#FFB870]"
                >
                  palghar.gov.in
                </a>
              </p>
            </div>
          </div>

          <div
            className="my-5 h-[1px] w-full bg-[#BE9258]/32"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#E2E8F0]">
            <p>
              © {new Date().getFullYear()} {t.fullName} · {t.designation}. {t.connect.footerCopyrightSuffix}
            </p>
            <button
              type="button"
              onClick={onBackToTop}
              data-testid="footer-back-to-top-btn"
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-semibold text-[#FFB870] transition-colors hover:text-[#FFFFFF]"
            >
              <span>{t.connect.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
