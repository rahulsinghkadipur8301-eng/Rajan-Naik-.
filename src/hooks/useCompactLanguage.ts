import { useCallback, useEffect, useState } from 'react';
import type { CompactLang } from '../data/compactManifest';
import { COMPACT_TRANSLATIONS, type CompactDictionary } from '../data/compactTranslations';

const STORAGE_KEY = 'rn_compact_lang_v1';
const VALID_LANGS: readonly CompactLang[] = ['mr', 'hi', 'en'];

function parseLang(value: string | null | undefined): CompactLang | null {
  if (!value) return null;
  const normalized = value.toLowerCase().trim();
  if (VALID_LANGS.includes(normalized as CompactLang)) {
    return normalized as CompactLang;
  }
  return null;
}

export function resolveInitialCompactLang(): CompactLang {
  if (typeof window === 'undefined') return 'mr';
  // Priority: URL ?lang=mr|hi|en > localStorage > 'mr' default
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = parseLang(params.get('lang'));
    if (urlLang) return urlLang;
  } catch {
    // ignore URL parsing error
  }
  try {
    const stored = parseLang(window.localStorage.getItem(STORAGE_KEY));
    if (stored) return stored;
  } catch {
    // ignore storage access error
  }
  return 'mr';
}

export function useCompactLanguage(): {
  lang: CompactLang;
  setLang: (next: CompactLang) => void;
  t: CompactDictionary;
} {
  const [lang, setLangState] = useState<CompactLang>(() => resolveInitialCompactLang());

  const applyDocumentLang = useCallback((next: CompactLang) => {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    html.lang = next;
    html.setAttribute('translate', 'no');
    html.classList.add('notranslate');
    document.body.setAttribute('translate', 'no');
    document.body.classList.add('notranslate');
    document.title = COMPACT_TRANSLATIONS[next].siteTitle;
  }, []);

  useEffect(() => {
    applyDocumentLang(lang);
  }, [lang, applyDocumentLang]);

  const setLang = useCallback(
    (next: CompactLang) => {
      setLangState(next);
      applyDocumentLang(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage quota/privacy error
      }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.replaceState(window.history.state, '', url.toString());
      } catch {
        // ignore history error
      }
    },
    [applyDocumentLang],
  );

  return {
    lang,
    setLang,
    t: COMPACT_TRANSLATIONS[lang],
  };
}
