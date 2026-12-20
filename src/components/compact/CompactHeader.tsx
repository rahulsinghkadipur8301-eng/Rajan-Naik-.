import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, FileText, Images, BookOpen, ArrowUp, Download } from 'lucide-react';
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
  showInstallOption?: boolean;
  onInstallApp?: () => void;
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
  showInstallOption = false,
  onInstallApp,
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
        className="fixed left-0 right-0 top-0 z-50 border-b border-[#091B35]/10 bg-[#FFFFFF]/98 backdrop-blur-md"
        style={{ height: 'var(--header-h)' }}
      >
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:px-5 md:px-10">
          {/* Left brand: lotus emblem + Midnight Navy name */}
          <button
            type="button"
            onClick={() => onNavigateTarget('home')}
            className="flex min-h-[44px] min-w-0 shrink items-center gap-2 rounded-md py-1 text-left transition-opacity hover:opacity-85 md:gap-2.5"
            aria-label={t.fullName}
          >
            <img
              src="/bjp-logo.svg"
              alt=""
              width={28}
              height={28}
              className="h-[26px] w-[26px] shrink-0 object-contain md:h-[29px] md:w-[29px]"
            />
            <span className="rn-display rn-deva-safe truncate text-[16.5px] font-bold text-[#091B35] md:text-[19px]">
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
                className="rn-nav-link cursor-pointer border-0 bg-transparent p-0"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right controls: language dropdown + hamburger (>=44px touch targets) */}
          <div className="flex shrink-0 items-center gap-1 md:gap-2.5">
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={t.aria.languageMenu}
                data-testid="language-dropdown-btn"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-transparent px-2.5 text-[13.5px] font-semibold text-[#091B35] transition-colors hover:border-[#BE9258]/40 hover:bg-[#FAF8F4]"
              >
                <span className="whitespace-nowrap">{activeLangOption.nativeLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#172E50] transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.aria.languageMenu}
                  className="absolute right-0 top-[calc(100%+6px)] z-[60] min-w-[144px] overflow-hidden rounded-xl border border-[#BE9258]/35 bg-white py-1 shadow-[0_14px_34px_rgba(9,27,53,0.16)]"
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
                        className={`flex min-h-[42px] w-full items-center justify-between px-3.5 py-2 text-left text-[14px] transition-colors ${
                          selected
                            ? 'bg-[#FCFAF6] font-bold text-[#A94308]'
                            : 'text-[#172E50] hover:bg-[#FAF8F4] hover:text-[#091B35]'
                        }`}
                      >
                        <span>{opt.nativeLabel}</span>
                        {selected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#EF791B]" aria-hidden="true" />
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#091B35] transition-colors hover:bg-[#FAF8F4]"
            >
              <Menu className="h-[22px] w-[22px]" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        {/* 2.5px Saffron scroll-progress bar */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] bg-transparent"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-[#EF791B] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>
      </header>

      {/* Slide-out section & quick-actions drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[120] flex justify-end bg-[#091522]/48 backdrop-blur-[4px]"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.aria.allSections}
          data-testid="navigation-drawer"
        >
          <aside
            className="rn-modal-in flex h-full w-[min(86vw,344px)] flex-col justify-between bg-[#FCFAF6] px-5 py-5 shadow-[0_0_50px_rgba(9,21,34,0.32)]"
            onClick={(e) => e.stopPropagation()}
            style={{
              paddingTop: 'max(20px, env(safe-area-inset-top))',
              paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
            }}
          >
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between border-b border-[#BE9258]/32 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <img src="/bjp-logo.svg" alt="" width={24} height={24} className="h-6 w-6" />
                  <div>
                    <p className="rn-display rn-deva-safe text-[17px] font-bold text-[#091B35]">
                      {t.drawer.heading}
                    </p>
                    <p className="text-[12px] text-[#172E50]">{t.designation}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={t.aria.closeMenu}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#091B35]/14 bg-white text-[#091B35] hover:border-[#EF791B]/50 hover:bg-[#FAF8F4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto no-scrollbar">
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-[#A94308] uppercase">
                  {t.drawer.sectionsHeading}
                </p>
                <ul className="divide-y divide-[#BE9258]/22">
                  {COMPACT_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerOpen(false);
                          onNavigateSection(sec.id);
                        }}
                        className="flex min-h-[44px] w-full items-center gap-3 py-2 text-left transition-colors hover:text-[#A94308]"
                      >
                        <span className="w-6 shrink-0 text-[12.5px] font-bold tabular-nums text-[#EF791B]">
                          {sec.number}
                        </span>
                        <span className="rn-body text-[14.5px] font-medium text-[#091B35]">
                          {t.sections[sec.id].title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 grid gap-2.5 border-t border-[#BE9258]/32 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenManogat();
                    }}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-[#091B35] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#A94308]"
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
                    className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#091B35]/16 bg-white px-4 py-2.5 text-[14px] font-medium text-[#091B35] transition-colors hover:border-[#EF791B]/50 hover:bg-[#FAF8F4]"
                  >
                    <FileText className="h-4 w-4 text-[#A94308]" />
                    <span>{t.drawer.draftRequest}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenGallery();
                    }}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#091B35]/16 bg-white px-4 py-2.5 text-[14px] font-medium text-[#091B35] transition-colors hover:border-[#EF791B]/50 hover:bg-[#FAF8F4]"
                  >
                    <Images className="h-4 w-4 text-[#172E50]" />
                    <span>{t.drawer.galleryCount}</span>
                  </button>
                  {showInstallOption && onInstallApp && (
                    <button
                      type="button"
                      data-testid="drawer-install-app-btn"
                      onClick={() => {
                        setDrawerOpen(false);
                        onInstallApp();
                      }}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-[#A94308] px-4 py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_16px_rgba(169,67,8,0.28)] transition-colors hover:bg-[#EF791B]"
                    >
                      <Download className="h-4 w-4" />
                      <span>{t.pwa.menuLabel}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onBackToTop();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#BE9258]/40 bg-white py-2 text-[13.5px] font-semibold text-[#091B35] hover:bg-[#FAF8F4]"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#EF791B]" />
              <span>{t.drawer.backToTop}</span>
            </button>
          </aside>
        </div>
      )}
    </>
  );
};
