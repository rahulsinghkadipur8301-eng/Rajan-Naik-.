import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Menu } from 'lucide-react';
import { COMPACT_SECTIONS, type CompactSectionId } from '../../data/compactManifest';
import type { CompactDictionary } from '../../data/compactTranslations';

interface CompactFooterProps {
  t: CompactDictionary;
  onOpenRequest: () => void;
  onOpenGallery: () => void;
  onOpenManogat: () => void;
  onNavigateSection: (sectionId: CompactSectionId) => void;
  onBackToTop: () => void;
}

/**
 * Compact burnt-orange/copper footer matching PDF Page 09.
 * Explicitly auto-height (~150–165px desktop / ~155–185px mobile), NOT full screen.
 */
export const CompactFooter: React.FC<CompactFooterProps> = ({
  t,
  onOpenRequest,
  onOpenGallery,
  onOpenManogat,
  onNavigateSection,
  onBackToTop,
}) => {
  const [sectionsOpen, setSectionsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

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
    <footer
      id="contact"
      className="rn-footer-snap rn-footer-copper relative overflow-visible"
      data-testid="compact-footer"
    >
      {/* Delicate curved gold architectural contour artwork */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden opacity-45"
        viewBox="0 0 1440 164"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 260 20, 620 190, 980 65 C 1220 -18, 1360 40, 1480 12"
          stroke="rgba(255, 231, 191, 0.34)"
          strokeWidth="1"
        />
        <path
          d="M-40 156 C 320 62, 740 204, 1140 78 C 1290 32, 1390 48, 1480 34"
          stroke="rgba(255, 231, 191, 0.22)"
          strokeWidth="0.9"
        />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col gap-3 px-4 py-4 md:gap-4 md:px-10 md:py-5">
        {/* ROW 1: Identity left + 2 primary pill actions right */}
        <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-baseline justify-between gap-3 md:flex-col md:items-start md:gap-0.5">
            <p className="rn-display rn-deva-safe text-[20px] font-semibold text-white md:text-[26px]">
              {t.fullName}
            </p>
            <p className="rn-body text-[12px] text-[#FFE7BF] md:text-[13px]">
              {t.designation}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenRequest}
              data-testid="footer-draft-request-btn"
              className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-[#862E0B] shadow-[0_6px_16px_rgba(0,0,0,0.16)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FFF9F0] md:min-h-[42px] md:px-5 md:text-[14px]"
            >
              <span>{t.footer.draftRequest}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenGallery}
              data-testid="footer-gallery-btn"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#FFE7BF]/65 bg-white/8 px-4 py-1.5 text-[13px] font-medium text-white backdrop-blur-[2px] transition-colors hover:bg-white/18 md:min-h-[42px] md:px-5 md:text-[14px]"
            >
              <span>{t.footer.galleryCount}</span>
            </button>
          </div>
        </div>

        {/* Translucent gold divider line */}
        <div
          className="h-[1px] w-full bg-gradient-to-r from-[#FFE7BF]/25 via-[#FFE7BF]/45 to-[#FFE7BF]/20"
          aria-hidden="true"
        />

        {/* ROW 2: Read My Message | All Sections (popover) | Back to Top */}
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#FFF4E0] md:text-[13.5px]">
          <button
            type="button"
            onClick={onOpenManogat}
            data-testid="footer-read-message-btn"
            className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-medium text-[#FFF4E0] transition-colors hover:text-white"
          >
            <span>{t.footer.readMessage}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setSectionsOpen((v) => !v)}
              aria-expanded={sectionsOpen}
              aria-haspopup="menu"
              data-testid="footer-all-sections-btn"
              className="inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-medium text-[#FFF4E0] transition-colors hover:text-white"
            >
              <span>{t.footer.allSections}</span>
              <Menu className="h-3.5 w-3.5" />
            </button>

            {sectionsOpen && (
              <div
                role="menu"
                aria-label={t.aria.allSections}
                className="absolute bottom-[calc(100%+12px)] left-1/2 z-[90] w-[240px] -translate-x-1/2 overflow-hidden rounded-xl border border-[#AD813D]/30 bg-[#FFFCF7] py-1.5 text-[#142F26] shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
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
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-[13px] transition-colors hover:bg-[#F3EFE7]"
                  >
                    <span className="w-5 shrink-0 font-semibold tabular-nums text-[#DF621D]">
                      {sec.number}
                    </span>
                    <span className="truncate font-medium">{t.sections[sec.id].title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            data-testid="footer-back-to-top-btn"
            className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-medium text-[#FFF4E0] transition-colors hover:text-white"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
