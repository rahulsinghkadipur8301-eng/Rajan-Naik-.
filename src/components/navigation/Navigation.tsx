import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Compass,
  FileText,
  Home,
  Images,
  Landmark,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_COPY, getSiteLang } from '../../data/siteCopy';
import {
  BJPBrandMark,
  LanguageSwitcher,
  MotionToggleButton,
  SocialLinks,
} from '../ui/EditorialPrimitives';
import { PWAInstallButton } from '../pwa/PWAControls';

interface HeaderProps {
  onOpenManogat?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenManogat }) => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMoreOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/development') {
      return location.pathname.startsWith('/development') || location.pathname.startsWith('/work');
    }
    return location.pathname.startsWith(path);
  };

  const primaryLinks = [
    { to: '/', label: copy.navHome },
    { to: '/journey', label: copy.navJourney },
    { to: '/development', label: copy.navWork },
    { to: '/gallery', label: copy.navGallery },
    { to: '/contact', label: copy.navContact },
  ];

  const secondaryLinks = [
    { to: '/biography', label: copy.navBiography },
    { to: '/assembly', label: copy.navAssembly },
    { to: '/public-records', label: copy.navRecords },
    { to: '/news', label: copy.navNews },
    { to: '/community', label: copy.navCommunity },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#A83B07] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header
        data-testid="site-header"
        className={`fixed left-0 right-0 top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled
            ? 'border-[#E9E5DC] shadow-[0_6px_22px_rgba(25,39,35,0.06)]'
            : 'border-[#E9E5DC]/80'
        }`}
      >
        <div className="editorial-container flex h-[58px] items-center justify-between gap-3 lg:h-[72px]">
          {/* Left: BJP Emblem + Wordmark */}
          <Link
            to="/"
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#192723]"
          >
            <BJPBrandMark size="md" />
            <span className="text-[17px] font-bold tracking-[-0.02em] lg:text-[19px]">
              {copy.name}
            </span>
          </Link>

          {/* Center: Desktop Primary Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {primaryLinks.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active}
                  className={`nav-link-underline whitespace-nowrap py-1 text-[14px] font-semibold transition-colors ${
                    active ? 'text-[#126343]' : 'text-[#485951] hover:text-[#192723]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* More Dropdown for secondary routes + Manogat */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((v) => !v)}
                className="flex items-center gap-1 whitespace-nowrap py-1 text-[14px] font-semibold text-[#485951] transition-colors hover:text-[#192723]"
              >
                <span>{copy.navMore}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-[12px] border border-[#E9E5DC] bg-white p-2 shadow-[0_14px_34px_rgba(25,39,35,0.1)]">
                  {onOpenManogat && (
                    <button
                      type="button"
                      onClick={() => {
                        setMoreOpen(false);
                        onOpenManogat();
                      }}
                      className="flex min-h-[40px] w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[14px] font-semibold text-[#A83B07] transition-colors hover:bg-[#FCFBF8]"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.messageLink}</span>
                    </button>
                  )}
                  <div className="my-1 h-px bg-[#E9E5DC]" />
                  {secondaryLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex min-h-[38px] items-center rounded-lg px-3 py-1.5 text-[14px] font-medium transition-colors ${
                        isActive(item.to)
                          ? 'bg-[#126343]/8 font-semibold text-[#126343]'
                          : 'text-[#192723] hover:bg-[#FCFBF8]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right: Language Switch, Motion Toggle (desktop), Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden lg:block">
              <MotionToggleButton />
            </div>
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <div className="sm:hidden">
              <LanguageSwitcher compact />
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E9E5DC] bg-white text-[#192723] lg:hidden"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile White Slide-Down Menu Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#192723]/25 backdrop-blur-[2px] lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="absolute left-0 right-0 top-[58px] max-h-[calc(100dvh-58px-68px)] overflow-y-auto border-b border-[#E9E5DC] bg-white px-5 py-5 shadow-[0_18px_40px_rgba(25,39,35,0.12)]"
            onClick={(e) => e.stopPropagation()}
          >
            <nav aria-label="Mobile menu" className="grid grid-cols-1 gap-1">
              {onOpenManogat && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenManogat();
                  }}
                  className="mb-2 flex min-h-[44px] w-full items-center gap-2.5 rounded-lg border border-[#E9E5DC] bg-[#FCFBF8] px-3.5 text-left text-[15px] font-semibold text-[#A83B07]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.messageLink}</span>
                </button>
              )}
              {primaryLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-[15px] font-semibold ${
                    isActive(item.to)
                      ? 'bg-[#126343]/10 text-[#126343]'
                      : 'text-[#192723]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-[#E9E5DC]" />
              {secondaryLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex min-h-[42px] items-center rounded-lg px-3.5 text-[14px] font-medium ${
                    isActive(item.to)
                      ? 'bg-[#126343]/8 font-semibold text-[#126343]'
                      : 'text-[#485951]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E5DC] pt-4">
              <MotionToggleButton showLabel />
              <SocialLinks showLabels={false} />
            </div>
            <div className="mt-3">
              <PWAInstallButton />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/* ---- Safe-Area-Aware White Mobile Bottom Navigation Bar ---- */
export const MobileBottomNav: React.FC = () => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];
  const location = useLocation();

  const tabs = [
    { to: '/', label: copy.navHome, icon: Home },
    { to: '/journey', label: copy.navJourney, icon: Compass },
    { to: '/development', label: copy.navWork, icon: Landmark },
    { to: '/gallery', label: copy.navGallery, icon: Images },
    { to: '/contact', label: copy.navContact, icon: Phone },
  ];

  // Ensure at most one active tab
  const activeTo = (() => {
    if (location.pathname === '/') return '/';
    if (location.pathname.startsWith('/journey')) return '/journey';
    if (location.pathname.startsWith('/development') || location.pathname.startsWith('/work')) {
      return '/development';
    }
    if (location.pathname.startsWith('/gallery')) return '/gallery';
    if (location.pathname.startsWith('/contact')) return '/contact';
    return '';
  })();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      data-testid="mobile-bottom-nav"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E9E5DC] bg-white/96 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: 'max(4px, env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTo === tab.to;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-semibold transition-colors ${
                active ? 'text-[#126343]' : 'text-[#485951]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute left-3 right-3 top-0 h-[2px] rounded-b bg-[#F47A20]"
                />
              )}
              <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.2 : 1.8} aria-hidden="true" />
              <span className="max-w-full truncate">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
