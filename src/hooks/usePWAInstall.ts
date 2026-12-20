import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_KEY = 'rn_pwa_install_dismissed_at_v1';
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const BANNER_DELAY_MS = 8000;

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const mediaMatch = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  const navStandalone = (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  return mediaMatch || navStandalone;
}

function detectIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent.toLowerCase();
  const isAppleTouch = /iphone|ipad|ipod/.test(ua);
  const isIPadOSDesktop = /macintosh/.test(ua) && (navigator.maxTouchPoints ?? 0) > 1;
  return isAppleTouch || isIPadOSDesktop;
}

function detectMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent.toLowerCase();
  return /android|iphone|ipad|ipod|mobile/.test(ua) || window.innerWidth < 1024;
}

function wasRecentlyDismissed(): boolean {
  try {
    const raw = window.localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    return Number.isFinite(ts) && Date.now() - ts < SEVEN_DAYS_MS;
  } catch {
    return false;
  }
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => detectStandalone());
  const [isIOS, setIsIOS] = useState<boolean>(() => detectIOS());
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [bannerEligibleByDelay, setBannerEligibleByDelay] = useState(false);
  const [dismissed, setDismissed] = useState<boolean>(() => wasRecentlyDismissed());

  useEffect(() => {
    setIsInstalled(detectStandalone());
    setIsIOS(detectIOS());

    const mq = window.matchMedia?.('(display-mode: standalone)');
    const onModeChange = () => setIsInstalled(detectStandalone());
    mq?.addEventListener?.('change', onModeChange);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowIOSGuide(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      mq?.removeEventListener?.('change', onModeChange);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  // Show discreet install banner after ~8 seconds of engagement
  useEffect(() => {
    if (isInstalled || dismissed) return;
    const timer = window.setTimeout(() => {
      setBannerEligibleByDelay(true);
    }, BANNER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [isInstalled, dismissed]);

  const dismissBanner = useCallback(() => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
  }, []);

  const triggerInstall = useCallback(async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          setDeferredPrompt(null);
          return 'accepted';
        }
        return 'dismissed';
      } catch {
        return 'dismissed';
      }
    }
    if (isIOS) {
      setShowIOSGuide(true);
      return 'ios-guide';
    }
    return 'unavailable';
  }, [deferredPrompt, isIOS]);

  const canPromptInstall = !isInstalled && (Boolean(deferredPrompt) || isIOS);
  const showBanner =
    canPromptInstall && bannerEligibleByDelay && !dismissed && detectMobileDevice();

  return {
    isInstalled,
    isIOS,
    isInstallable: Boolean(deferredPrompt),
    canPromptInstall,
    showBanner,
    showIOSGuide,
    openIOSGuide: () => setShowIOSGuide(true),
    closeIOSGuide: () => setShowIOSGuide(false),
    dismissBanner,
    triggerInstall,
  };
}
