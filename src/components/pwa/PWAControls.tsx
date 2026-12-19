import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return { isInstallable: !!deferredPrompt, isInstalled, isIOS, install };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  useEffect(() => {
    const up = () => setIsOnline(true);
    const down = () => setIsOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);
  return isOnline;
}

export const PWAInstallButton: React.FC<{ variant?: 'header' | 'footer' }> = ({
  variant = 'footer',
}) => {
  const { t } = useTranslation();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOS, setShowIOS] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => (isInstallable ? install() : setShowIOS(true))}
        className={
          variant === 'header'
            ? 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-[#E9E5DC] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#192723] transition-colors hover:border-[#126343] hover:text-[#126343]'
            : 'inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] border border-[#E9E5DC] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#192723] transition-colors hover:border-[#126343] hover:text-[#126343]'
        }
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t('nav.installApp')}</span>
      </button>

      {showIOS && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/35 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={t('footer.iosTitle')}
        >
          <div className="relative w-full max-w-sm rounded-[12px] border border-[#E9E5DC] bg-white p-6 text-[#192723] shadow-xl">
            <button
              type="button"
              onClick={() => setShowIOS(false)}
              aria-label={t('nav.close')}
              className="absolute right-4 top-4 rounded-full p-1 text-[#485951] hover:bg-[#FCFBF8] hover:text-[#192723]"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-[20px] font-bold text-[#192723]">{t('footer.iosTitle')}</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[#485951]">{t('footer.iosSteps')}</p>
            <button
              type="button"
              onClick={() => setShowIOS(false)}
              className="mt-5 w-full rounded-[10px] bg-[#A83B07] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#8B3005]"
            >
              {t('nav.close')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineBanner: React.FC = () => {
  const { t } = useTranslation();
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 z-[80] mx-auto max-w-md rounded-[10px] border border-[#F47A20]/50 bg-white px-4 py-2.5 text-center text-[13px] font-medium text-[#192723] shadow-lg lg:bottom-5 lg:left-auto lg:right-5 lg:mx-0"
    >
      {t('footer.offlineNotice')}
    </div>
  );
};
