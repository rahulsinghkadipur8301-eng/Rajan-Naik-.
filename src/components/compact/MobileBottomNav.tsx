import React from 'react';
import { Building2, Home, Images, Phone, Route } from 'lucide-react';
import type { CompactDictionary } from '../../data/compactTranslations';
import type { NavTarget } from './CompactHeader';

interface MobileBottomNavProps {
  activeNav: NavTarget;
  t: CompactDictionary;
  onNavigateTarget: (target: NavTarget) => void;
}

const NavIcon: React.FC<{ id: NavTarget; active: boolean }> = ({ id, active }) => {
  const className = `h-[21px] w-[21px] transition-colors ${active ? 'text-[#A94308]' : 'text-[#172E50]'}`;
  const strokeWidth = active ? 2.2 : 1.8;

  switch (id) {
    case 'home':
      return <Home className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'work':
      return <Building2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'journey':
      return <Route className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'photos':
      return <Images className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'contact':
      return <Phone className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
};

/**
 * Fixed mobile bottom navigation with 5 accessible outline tabs (>=44px touch targets).
 */
export const MobileBottomNav: React.FC<MobileBottomNavProps> = React.memo(({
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
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#091B35]/12 bg-[#FFFFFF]/[0.985] md:hidden"
      style={{
        height: 'var(--bottom-nav-h)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
      aria-label={t.aria.mobileNav}
      data-testid="mobile-bottom-nav"
    >
      <div className="grid h-[64px] w-full grid-cols-5">
        {items.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateTarget(item.id)}
              aria-current={isActive ? 'page' : undefined}
              data-testid={`mobile-tab-${item.id}`}
              className="relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 bg-transparent px-1 py-1.5 text-center transition-colors"
            >
              {isActive && (
                <span
                  className="absolute left-1/2 top-0 h-[3px] w-10 -translate-x-1/2 rounded-b-full bg-[#EF791B]"
                  aria-hidden="true"
                />
              )}
              <NavIcon id={item.id} active={isActive} />
              <span
                className={`whitespace-nowrap text-[11px] leading-tight ${
                  isActive ? 'font-bold text-[#A94308]' : 'font-medium text-[#172E50]'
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
});
MobileBottomNav.displayName = 'MobileBottomNav';
