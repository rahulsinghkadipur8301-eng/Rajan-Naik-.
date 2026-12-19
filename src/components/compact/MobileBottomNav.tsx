import React from 'react';
import type { CompactDictionary } from '../../data/compactTranslations';
import type { NavTarget } from './CompactHeader';

interface MobileBottomNavProps {
  activeNav: NavTarget;
  t: CompactDictionary;
  onNavigateTarget: (target: NavTarget) => void;
}

/**
 * Custom crisp SVG line icons matching PDF Pages 01–09 mobile bottom bar.
 * Active state: deep forest green (#104D3E), subtle champagne-gold fill accent, thin saffron top bar.
 */
const NavIcon: React.FC<{ id: NavTarget; active: boolean }> = ({ id, active }) => {
  const stroke = active ? '#104D3E' : '#4B5B54';
  const fillAccent = active ? 'rgba(215, 166, 89, 0.30)' : 'none';

  switch (id) {
    case 'home':
      return (
        <svg viewBox="0 0 28 28" className="h-[25px] w-[25px]" fill="none" aria-hidden="true">
          <path
            d="M6.5 13.2L14 6.6L21.5 13.2V21.5C21.5 22.1 21 22.5 20.4 22.5H7.6C7 22.5 6.5 22.1 6.5 21.5V13.2Z"
            fill={fillAccent}
            stroke={stroke}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M11.6 22.5V16.6C11.6 16 12.1 15.5 12.7 15.5H15.3C15.9 15.5 16.4 16 16.4 16.6V22.5"
            stroke={stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M4.2 13.4L14 4.8L23.8 13.4"
            stroke={stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'work':
      return (
        <svg viewBox="0 0 28 28" className="h-[25px] w-[25px]" fill="none" aria-hidden="true">
          <rect
            x="6.5"
            y="5.5"
            width="10.5"
            height="17"
            rx="1.2"
            fill={fillAccent}
            stroke={stroke}
            strokeWidth="1.7"
          />
          <path
            d="M17 11.5H21.2C21.8 11.5 22.2 11.9 22.2 12.5V22.5H17"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.8 9.2H10.9M12.7 9.2H13.8M9.8 12.8H10.9M12.7 12.8H13.8M9.8 16.4H10.9M12.7 16.4H13.8M11.8 22.5V19.6"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'journey':
      return (
        <svg viewBox="0 0 28 28" className="h-[25px] w-[25px]" fill="none" aria-hidden="true">
          <circle cx="8" cy="8.5" r="2.7" fill={fillAccent} stroke={stroke} strokeWidth="1.7" />
          <circle cx="20" cy="19.5" r="2.7" fill={fillAccent} stroke={stroke} strokeWidth="1.7" />
          <path
            d="M10.7 8.5H16.5C18.5 8.5 19.6 9.8 19.6 11.3C19.6 12.8 18.5 14 16.5 14H11.5C9.5 14 8.4 15.2 8.4 16.7C8.4 18.2 9.5 19.5 11.5 19.5H17.3"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'photos':
      return (
        <svg viewBox="0 0 28 28" className="h-[25px] w-[25px]" fill="none" aria-hidden="true">
          <rect
            x="5.5"
            y="8"
            width="14.5"
            height="12.5"
            rx="1.8"
            fill={fillAccent}
            stroke={stroke}
            strokeWidth="1.7"
          />
          <path
            d="M9 5.5H21.2C22 5.5 22.6 6.1 22.6 6.9V17.4"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="10.2" cy="12" r="1.4" fill={stroke} />
          <path
            d="M6.2 18.4L10.3 14.7L13.1 17.2L15.8 14.2L19.6 18.4"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'contact':
      return (
        <svg viewBox="0 0 28 28" className="h-[25px] w-[25px]" fill="none" aria-hidden="true">
          <path
            d="M8.8 5.8H11.6L13 9.7L10.8 11.4C11.9 13.7 13.8 15.6 16.1 16.7L17.8 14.5L21.7 15.9V18.7C21.7 20.1 20.6 21.2 19.2 21.2C12.3 21.2 6.3 15.2 6.3 8.3C6.3 6.9 7.4 5.8 8.8 5.8Z"
            fill={fillAccent}
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeNav,
  t,
  onNavigateTarget,
}) => {
  const items: { id: NavTarget; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'work', label: t.nav.work },
    { id: 'journey', label: t.nav.journey },
    { id: 'photos', label: t.nav.photos },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#142F26]/10 bg-white/97 backdrop-blur-md md:hidden"
      style={{
        height: 'var(--bottom-nav-h)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
      aria-label={t.aria.mobileNav}
      data-testid="mobile-bottom-nav"
    >
      <div className="grid h-[62px] w-full grid-cols-5">
        {items.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateTarget(item.id)}
              aria-current={isActive ? 'page' : undefined}
              data-testid={`mobile-tab-${item.id}`}
              className="relative flex flex-col items-center justify-center gap-0.5 bg-transparent px-1 py-1 text-center transition-colors"
            >
              {isActive && (
                <span
                  className="absolute top-0 left-1/2 h-[2.5px] w-9 -translate-x-1/2 rounded-b-full bg-[#DF621D]"
                  aria-hidden="true"
                />
              )}
              <NavIcon id={item.id} active={isActive} />
              <span
                className={`text-[10.5px] leading-tight whitespace-nowrap ${
                  isActive ? 'font-semibold text-[#104D3E]' : 'font-medium text-[#4B5B54]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
