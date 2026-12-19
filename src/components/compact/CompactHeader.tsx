import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, FileText, Images, BookOpen, ArrowUp } from 'lucide-react';
import {
  COMPACT_SECTIONS,
  type CompactLang,
  type CompactSectionId,
} from '../../data/compactManifest';
import { LANGUAGE_OPTIONS, type CompactDictionary } from '../../data/compactTranslations';

export type NavTarget = 'home' | 'work' | 'journey' | 'photos' | 'contact';

interface CompactHeaderProps {
  lang: CompactLang;
  setLang: (next: CompactLang) => void;
  t: CompactDictionary;
  activeNav: NavTarget;
  scrollProgress: number; // 0..1
  onNavigateTarget: (target: NavTarget) => void;
  onNavigateSection: (sectionId: CompactSectionId) => void;
  onOpenManogat: () => void;
  onOpenRequest: () => void;
  onOpenGallery: () => void;
  onBackToTop: () => void;
}

export const CompactHeader: React.FC<CompactHeaderProps> = ({
  lang,
  setLang,
  t,
  activeNav,
  scrollProgress,
  onNavigateTarget,
  onNavigateSection,
  onOpenManogat,
  onOpenRequest,
  onOpenGallery,
  onBackToTop,
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const navItems: { id: NavTarget; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'work', label: t.nav.work },
    { id: 'journey', label: t.nav.journey },
    { id: 'photos', label: t.nav.photos },
    { id: 'contact', label: t.nav.contact },
  ];

  const activeLangOption = LANGUAGE_OPTIONS.find((l) => l.code === lang) ?? LANGUAGE_OPTIONS[0];

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-50 border-b border-[#142F26]/10 bg-white/95 backdrop-blur-md"
        style={{ height: 'var(--header-h)' }}
      >
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-4 md:px-10">
          {/* Left brand: lotus emblem + name */}
          <button
            type="button"
            onClick={() => onNavigateTarget('home')}
            className="flex shrink-0 items-center gap-2.5 rounded-md py-1 text-left transition-opacity hover:opacity-85"
            aria-label={t.fullName}
          >
            <img
              src="/bjp-logo.svg"
              alt=""
              width={28}
              height={28}
              className="h-[26px] w-[26px] object-contain md:h-[29px] md:w-[29px]"
            />
            <span className="rn-display rn-deva-safe text-[17px] font-semibold text-[#142F26] md:text-[19px]">
              {t.fullName}
            </span>
          </button>

          {/* Center desktop navigation */}
          <nav
            className="hidden h-full items-center gap-7 md:flex lg:gap-9"
            aria-label={t.aria.mainNav}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                data-active={activeNav === item.id ? 'true' : 'false'}
                onClick={() => onNavigateTarget(item.id)}
                className="rn-nav-link cursor-pointer bg-transparent border-0 p-0"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right controls: language dropdown + hamburger */}
          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={t.aria.languageMenu}
                data-testid="language-dropdown-btn"
                className="inline-flex h-9 items-center gap-1 rounded-full border border-transparent px-2.5 text-[13.5px] font-medium text-[#142F26] transition-colors hover:bg-[#FAF9F6] hover:border-[#AD813D]/30"
              >
                <span className="whitespace-nowrap">{activeLangOption.nativeLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#36473F] transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.aria.languageMenu}
                  className="absolute right-0 top-[calc(100%+6px)] z-[60] min-w-[132px] overflow-hidden rounded-xl border border-[#AD813D]/25 bg-white py-1 shadow-[0_14px_34px_rgba(20,47,38,0.14)]"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = opt.code === lang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        data-testid={`lang-option-${opt.code}`}
                        onClick={() => {
                          setLang(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[13.5px] transition-colors ${
                          selected
                            ? 'bg-[#FAF9F6] font-semibold text-[#104D3E]'
                            : 'text-[#36473F] hover:bg-[#F8F7F4] hover:text-[#142F26]'
                        }`}
                      >
                        <span>{opt.nativeLabel}</span>
                        {selected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#DF621D]" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.aria.openMenu}
              data-testid="header-menu-btn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#142F26] transition-colors hover:bg-[#FAF9F6]"
            >
              <Menu className="h-[21px] w-[21px]" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        {/* 2px Saffron scroll-progress bar */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-transparent"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-[#DF621D] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>
      </header>

      {/* Slide-out section & quick-actions drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[120] flex justify-end bg-[#0B231C]/35 backdrop-blur-[4px]"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.aria.allSections}
          data-testid="navigation-drawer"
        >
          <aside
            className="rn-modal-in flex h-full w-[min(86vw,340px)] flex-col justify-between bg-[#FFFCF7] px-5 py-5 shadow-[0_0_50px_rgba(0,0,0,0.22)]"
            onClick={(e) => e.stopPropagation()}
            style={{
              paddingTop: 'max(20px, env(safe-area-inset-top))',
              paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
            }}
          >
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between border-b border-[#AD813D]/25 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <img src="/bjp-logo.svg" alt="" width={24} height={24} className="h-6 w-6" />
                  <div>
                    <p className="rn-display rn-deva-safe text-[17px] font-semibold text-[#142F26]">
                      {t.drawer.heading}
                    </p>
                    <p className="text-[11.5px] text-[#36473F]">{t.designation}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={t.aria.closeMenu}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#142F26]/12 bg-white text-[#142F26] hover:bg-[#F8F7F4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto no-scrollbar">
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-[#A94D1C] uppercase">
                  {t.drawer.sectionsHeading}
                </p>
                <ul className="divide-y divide-[#AD813D]/18">
                  {COMPACT_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerOpen(false);
                          onNavigateSection(sec.id);
                        }}
                        className="flex w-full items-center gap-3 py-2.5 text-left transition-colors hover:text-[#104D3E]"
                      >
                        <span className="w-6 shrink-0 text-[12px] font-semibold tabular-nums text-[#DF621D]">
                          {sec.number}
                        </span>
                        <span className="rn-body text-[14.5px] font-medium text-[#142F26]">
                          {t.sections[sec.id].title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 grid gap-2 border-t border-[#AD813D]/25 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenManogat();
                    }}
                    className="flex items-center gap-2.5 rounded-xl bg-[#104D3E] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#093D30]"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>{t.drawer.readMessage}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenRequest();
                    }}
                    className="flex items-center gap-2.5 rounded-xl border border-[#142F26]/16 bg-white px-4 py-2.5 text-[14px] font-medium text-[#142F26] transition-colors hover:bg-[#F8F7F4]"
                  >
                    <FileText className="h-4 w-4 text-[#A94D1C]" />
                    <span>{t.drawer.draftRequest}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenGallery();
                    }}
                    className="flex items-center gap-2.5 rounded-xl border border-[#142F26]/16 bg-white px-4 py-2.5 text-[14px] font-medium text-[#142F26] transition-colors hover:bg-[#F8F7F4]"
                  >
                    <Images className="h-4 w-4 text-[#104D3E]" />
                    <span>{t.drawer.galleryCount}</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onBackToTop();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#AD813D]/35 bg-white py-2 text-[13px] font-medium text-[#142F26] hover:bg-[#FAF9F6]"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#DF621D]" />
              <span>{t.drawer.backToTop}</span>
            </button>
          </aside>
        </div>
      )}
    </>
  );
};
