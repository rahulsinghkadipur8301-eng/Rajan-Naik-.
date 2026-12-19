import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface MotionContextValue {
  /** User explicitly paused continuous background motion */
  userPaused: boolean;
  /** OS prefers-reduced-motion: reduce */
  reducedMotion: boolean;
  /** Temporarily paused by an overlay (Manogat PDF / Lightbox) */
  overlayPaused: boolean;
  /** Document tab is hidden */
  tabHidden: boolean;
  /** Effective paused state for continuous motion (PhotoBackdrop & Three.js) */
  isPaused: boolean;
  toggleUserPaused: () => void;
  setOverlayPaused: (key: string, paused: boolean) => void;
}

const STORAGE_KEY = 'rajan-naik-motion-paused';

const MotionContext = createContext<MotionContextValue | null>(null);

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userPaused, setUserPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [tabHidden, setTabHidden] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.hidden;
  });

  const [overlayKeys, setOverlayKeys] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const toggleUserPaused = useCallback(() => {
    setUserPaused((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  const setOverlayPaused = useCallback((key: string, paused: boolean) => {
    setOverlayKeys((prev) => {
      const has = prev.has(key);
      if (paused && has) return prev;
      if (!paused && !has) return prev;
      const next = new Set(prev);
      if (paused) next.add(key);
      else next.delete(key);
      return next;
    });
  }, []);

  // Also listen to legacy custom event dispatched by ManogatPopup for compatibility
  useEffect(() => {
    const onManogatPause = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail;
      setOverlayPaused('manogat', Boolean(detail));
    };
    window.addEventListener('manogat-pause', onManogatPause);
    return () => window.removeEventListener('manogat-pause', onManogatPause);
  }, [setOverlayPaused]);

  const overlayPaused = overlayKeys.size > 0;
  const isPaused = userPaused || reducedMotion || overlayPaused || tabHidden;

  const value = useMemo<MotionContextValue>(
    () => ({
      userPaused,
      reducedMotion,
      overlayPaused,
      tabHidden,
      isPaused,
      toggleUserPaused,
      setOverlayPaused,
    }),
    [userPaused, reducedMotion, overlayPaused, tabHidden, isPaused, toggleUserPaused, setOverlayPaused],
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
};

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    return {
      userPaused: false,
      reducedMotion: false,
      overlayPaused: false,
      tabHidden: false,
      isPaused: false,
      toggleUserPaused: () => {},
      setOverlayPaused: () => {},
    };
  }
  return ctx;
}
