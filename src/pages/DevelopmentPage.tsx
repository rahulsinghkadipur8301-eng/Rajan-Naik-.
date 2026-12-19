import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, MapPin, Search } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  CATEGORY_LABELS,
  DEVELOPMENT_PROJECTS,
  STATUS_META,
  type ProjectCategoryKey,
} from '../data/projects';
import { getPhoto, type PhotoRecord } from '../data/photos';
import { getPhotoDims, getPhotoMediumSrc } from '../data/photoMedia';
import { getSiteLang } from '../data/siteCopy';

interface DevelopmentProps {
  onOpenPhoto?: (photo: PhotoRecord) => void;
}

export const DevelopmentTrackerPage: React.FC<DevelopmentProps> = () => {
  const { t, i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | ProjectCategoryKey>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEVELOPMENT_PROJECTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title[lang].toLowerCase().includes(q) ||
        p.locality[lang].toLowerCase().includes(q) ||
        p.description[lang].toLowerCase().includes(q)
      );
    });
  }, [query, category, lang]);

  const physicalCount = DEVELOPMENT_PROJECTS.filter((p) => p.trackType === 'physical').length;
  const advocacyCount = DEVELOPMENT_PROJECTS.filter((p) => p.trackType === 'planning-advocacy').length;

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
            {t('development.heading')}
          </h1>
          <p className="type-body mt-1.5 max-w-2xl text-[#485951]">
            {t('development.trackerSub')}
          </p>

          {/* Controls First (Tracker useful immediately above summary counts) */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="relative sm:col-span-7">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#485951]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('development.searchPlaceholder')}
                aria-label={t('development.searchPlaceholder')}
                className="min-h-[44px] w-full rounded-[10px] border border-[#E9E5DC] bg-white pl-10 pr-4 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-5">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as 'all' | ProjectCategoryKey)}
                aria-label="Filter projects by category"
                className="min-h-[44px] w-full rounded-[10px] border border-[#E9E5DC] bg-white px-3 text-[14px] font-semibold text-[#192723] focus:border-[#A83B07] focus:outline-none"
              >
                {(Object.keys(CATEGORY_LABELS) as ('all' | ProjectCategoryKey)[]).map((key) => (
                  <option key={key} value={key}>
                    {CATEGORY_LABELS[key][lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Clean Compact Project List (no fake geographic map!) */}
          <div className="mt-6 divide-y divide-[#E9E5DC] border-y border-[#E9E5DC]">
            {filtered.map((project, idx) => {
              const meta = STATUS_META[project.status];
              return (
                <Link
                  key={project.slug}
                  to={`/development/${project.slug}`}
                  className="group grid grid-cols-1 gap-3 py-4 transition-colors hover:bg-[#FCFBF8] sm:grid-cols-12 sm:items-center sm:px-2"
                >
                  <div className="sm:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 text-[12px]">
                      <span className="font-semibold tabular-nums text-[#485951]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 font-semibold ${meta.toneClass}`}
                      >
                        {meta.label[lang]}
                      </span>
                      <span className="text-[#485951]">
                        {CATEGORY_LABELS[project.category][lang]}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-[18px] font-semibold text-[#192723] transition-colors group-hover:text-[#126343]">
                      {project.title[lang]}
                    </h2>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-[#485951]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#AF8647]" aria-hidden="true" />
                      <span>{project.locality[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.lastVerifiedDate}</span>
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-1.5 text-[14px] font-semibold text-[#126343] sm:col-span-4">
                    <span>{t('development.openDetails')}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
            {filtered.length === 0 && (
              <p className="py-10 text-center text-[15px] text-[#485951]">
                No matching records.
              </p>
            )}
          </div>

          {/* Separate Transparent Summary Counts Below the List */}
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-4 sm:grid-cols-3">
            <div>
              <p className="text-[22px] font-bold tabular-nums text-[#192723]">
                {DEVELOPMENT_PROJECTS.length}
              </p>
              <p className="text-[13px] text-[#485951]">{t('development.totalRecords')}</p>
            </div>
            <div>
              <p className="text-[22px] font-bold tabular-nums text-[#192723]">{physicalCount}</p>
              <p className="text-[13px] text-[#485951]">{t('development.physicalLabel')}</p>
            </div>
            <div>
              <p className="text-[22px] font-bold tabular-nums text-[#192723]">{advocacyCount}</p>
              <p className="text-[13px] text-[#485951]">{t('development.advocacyLabel')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DevelopmentDetailPage: React.FC<DevelopmentProps> = ({ onOpenPhoto }) => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const [copied, setCopied] = useState(false);

  const project = DEVELOPMENT_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-[100svh] pb-24 pt-[100px]">
        <div className="editorial-container">
          <div className="reading-surface p-8 text-center">
            <h1 className="type-h2 text-[#192723]">Record not found</h1>
            <Link
              to="/development"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-[#126343] underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t('development.backToTracker')}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const meta = STATUS_META[project.status];
  const photos = project.imageIds
    .map((id) => getPhoto(id))
    .filter((p): p is PhotoRecord => Boolean(p));

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <Link
            to="/development"
            className="inline-flex min-h-[38px] items-center gap-1.5 text-[14px] font-semibold text-[#126343] hover:text-[#A83B07]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('development.backToTracker')}</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[13px]">
            <span
              className={`inline-flex rounded-md border px-2.5 py-0.5 font-semibold ${meta.toneClass}`}
            >
              {meta.label[lang]}
            </span>
            <span className="text-[#485951]">{CATEGORY_LABELS[project.category][lang]}</span>
            <span aria-hidden="true" className="text-[#E9E5DC]">•</span>
            <span className="text-[#485951]">{project.locality[lang]}</span>
          </div>

          <h1 className="type-h1 mt-3 text-[#192723]" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}>
            {project.title[lang]}
          </h1>
          <p className="mt-1.5 text-[14px] text-[#485951]">
            Latest documented record: {project.lastVerifiedDate}
          </p>

          <p className="type-body mt-5 max-w-3xl text-[#192723]">{project.description[lang]}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-5 sm:grid-cols-2">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#485951]">
                {t('development.roleLabel')}
              </p>
              <p className="mt-1 text-[14px] text-[#192723]">{project.representativeRole[lang]}</p>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#485951]">
                {t('development.agencyLabel')}
              </p>
              <p className="mt-1 text-[14px] text-[#192723]">
                {project.responsibleAgency ? project.responsibleAgency[lang] : 'Not specified in supplied record'}
              </p>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#485951]">
                {t('development.budgetLabel')}
              </p>
              <p className="mt-1 text-[14px] text-[#485951]">{t('development.budgetPending')}</p>
            </div>
            <div className="flex items-end sm:justify-end">
              <button
                type="button"
                onClick={copyShare}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border border-[#E9E5DC] bg-white px-4 text-[13px] font-semibold text-[#192723] hover:border-[#126343]"
              >
                {copied ? <Check className="h-4 w-4 text-[#126343]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Link copied' : 'Copy link'}</span>
              </button>
            </div>
          </div>

          {project.milestones.length > 0 && (
            <div className="mt-8">
              <h2 className="type-h3 text-[#192723]">{t('development.historyHeading')}</h2>
              <ol className="mt-3 space-y-3 border-l-2 border-[#F47A20]/50 pl-4">
                {project.milestones.map((ms, idx) => (
                  <li key={idx}>
                    <p className="text-[12px] font-semibold text-[#A83B07]">{ms.date}</p>
                    <p className="text-[16px] font-semibold text-[#192723]">{ms.title[lang]}</p>
                    <p className="text-[14px] text-[#485951]">{ms.description[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {project.sources.length > 0 && (
            <div className="mt-8 border-t border-[#E9E5DC] pt-5">
              <h2 className="type-h3 text-[#192723]">Sources</h2>
              <ul className="mt-2 space-y-1.5 text-[14px] text-[#485951]">
                {project.sources.map((src, idx) => (
                  <li key={idx} className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#192723]">{src.publisher}</span>
                    <span>— {src.title[lang]} ({src.publicationDate})</span>
                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#126343] underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {photos.length > 0 && (
            <div className="mt-8 border-t border-[#E9E5DC] pt-5">
              <h2 className="type-h3 text-[#192723]">Related Photographs</h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {photos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onOpenPhoto?.(photo)}
                    className="overflow-hidden rounded-[10px] border border-[#E9E5DC] bg-[#FCFBF8] p-1"
                  >
                    <img
                      src={getPhotoMediumSrc(photo)}
                      alt={photo.alt[lang]}
                      width={getPhotoDims(photo.id).w}
                      height={getPhotoDims(photo.id).h}
                      className="max-h-[220px] w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
