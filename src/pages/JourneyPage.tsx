import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { JOURNEY_CHAPTERS } from '../data/journey';
import { ELECTION_HISTORY } from '../data/profile';
import { getPhoto, type PhotoRecord } from '../data/photos';
import { getPhotoDims, getPhotoMediumSrc } from '../data/photoMedia';
import { SITE_COPY, getSiteLang } from '../data/siteCopy';

interface JourneyPageProps {
  onOpenPhoto: (photo: PhotoRecord) => void;
}

export const JourneyPage: React.FC<JourneyPageProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const copy = SITE_COPY[lang];
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('chapter') || JOURNEY_CHAPTERS[0].id;
  const [activeId, setActiveId] = useState(
    JOURNEY_CHAPTERS.some((c) => c.id === initialId) ? initialId : JOURNEY_CHAPTERS[0].id,
  );
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const param = searchParams.get('chapter');
    if (param && JOURNEY_CHAPTERS.some((c) => c.id === param)) {
      setActiveId(param);
    }
  }, [searchParams]);

  const activeChapter =
    JOURNEY_CHAPTERS.find((c) => c.id === activeId) ?? JOURNEY_CHAPTERS[0];
  const activePhoto = activeChapter.photoId ? getPhoto(activeChapter.photoId) : null;

  const selectChapter = (id: string) => {
    setActiveId(id);
    const next = new URLSearchParams(searchParams);
    next.set('chapter', id);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container space-y-6">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }}>
            {t('journey.heading')}
          </h1>
          <p className="type-body mt-2 max-w-2xl text-[#485951]">
            {t('journey.pageSub')}
          </p>

          {/* Compact Year Index */}
          <div
            role="tablist"
            aria-label="Timeline chapters"
            className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2"
          >
            {JOURNEY_CHAPTERS.map((ch) => {
              const selected = ch.id === activeChapter.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectChapter(ch.id)}
                  className={`relative min-h-[42px] shrink-0 rounded-[8px] border px-3 py-1.5 text-[13px] font-semibold tabular-nums transition-colors ${
                    selected
                      ? 'border-[#126343] bg-[#126343] text-white'
                      : 'border-[#E9E5DC] bg-white text-[#192723] hover:border-[#AF8647]'
                  }`}
                >
                  <span className="opacity-75">{ch.number}</span> · {ch.year || '—'}
                </button>
              );
            })}
          </div>

          {/* Single Active Chapter Story + Archival Photo */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E9E5DC] pt-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#A83B07]">
                <span className="tabular-nums">{activeChapter.number}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.dateLabel[lang]}</span>
              </div>
              <h2 className="type-h2 mt-2 text-[#192723]">{activeChapter.title[lang]}</h2>
              <p className="type-body mt-3 text-[#485951]">{activeChapter.description[lang]}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-[14px]">
                {activeChapter.relatedProjectSlug && (
                  <Link
                    to={`/development/${activeChapter.relatedProjectSlug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#126343] underline decoration-[#AF8647] underline-offset-4 hover:text-[#A83B07]"
                  >
                    <span>{t('journey.viewRelatedProject')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                {activeChapter.sourceLabel && activeChapter.sourceUrl && (
                  <a
                    href={activeChapter.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#485951] hover:text-[#126343]"
                  >
                    <span>{activeChapter.sourceLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              {activePhoto ? (
                <button
                  type="button"
                  onClick={() => onOpenPhoto(activePhoto)}
                  className="block w-full overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8]"
                >
                  <div className="flex max-h-[340px] w-full items-center justify-center p-2">
                    <img
                      src={getPhotoMediumSrc(activePhoto)}
                      alt={activePhoto.alt[lang]}
                      width={getPhotoDims(activePhoto.id).w}
                      height={getPhotoDims(activePhoto.id).h}
                      className="max-h-[320px] w-auto object-contain"
                    />
                  </div>
                </button>
              ) : (
                <div className="flex min-h-[180px] flex-col items-center justify-center rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-6 text-center">
                  <p className="text-[36px] font-bold tabular-nums text-[#AF8647]/70">
                    {activeChapter.year || activeChapter.number}
                  </p>
                  <p className="mt-1 text-[13px] text-[#485951]">{activeChapter.dateLabel[lang]}</p>
                </div>
              )}
            </div>
          </div>

          {/* Expand-All Accessible Transcript */}
          <div className="mt-6 border-t border-[#E9E5DC] pt-4">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="inline-flex min-h-[42px] items-center gap-2 text-[14px] font-semibold text-[#126343] hover:text-[#A83B07]"
            >
              <span>{showAll ? copy.collapseTranscript : copy.expandAllTranscript}</span>
              {showAll ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {showAll && (
              <ol className="mt-4 divide-y divide-[#E9E5DC] rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8]">
                {JOURNEY_CHAPTERS.map((ch) => (
                  <li key={ch.id} className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-12">
                    <div className="text-[13px] font-semibold tabular-nums text-[#A83B07] sm:col-span-3">
                      {ch.number} · {ch.dateLabel[lang]}
                    </div>
                    <div className="sm:col-span-9">
                      <p className="text-[16px] font-semibold text-[#192723]">{ch.title[lang]}</p>
                      <p className="mt-1 text-[14px] text-[#485951]">{ch.description[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>

        {/* Electoral History (Final numbers rendered immediately — ZERO count-up animations!) */}
        <div className="reading-surface p-5 sm:p-8">
          <h2 className="type-h2 text-[#192723]">{t('elections.heading')}</h2>
          <p className="type-body mt-1.5 text-[#485951]">{t('elections.sub')}</p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ELECTION_HISTORY.map((rec) => {
              const total = rec.candidates.reduce((sum, c) => sum + c.votes, 0) || 1;
              return (
                <div
                  key={rec.year}
                  className="rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E9E5DC] pb-3">
                    <div>
                      <h3 className="text-[20px] font-bold tabular-nums text-[#192723]">
                        {rec.year}
                      </h3>
                      <p className="text-[12px] text-[#485951]">{rec.date[lang]}</p>
                    </div>
                    <span className="text-[13px] font-semibold tabular-nums text-[#126343]">
                      Margin: {rec.marginDisplay}
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.5] text-[#485951]">
                    {rec.summary[lang]}
                  </p>
                  <div className="mt-4 space-y-3">
                    {rec.candidates.map((cand) => {
                      const pct = Math.round((cand.votes / total) * 100);
                      const isBjp = cand.party === 'BJP';
                      return (
                        <div key={`${rec.year}-${cand.party}-${cand.name.en}`}>
                          <div className="flex items-baseline justify-between gap-2 text-[14px]">
                            <span className="font-semibold text-[#192723]">
                              {cand.name[lang]}{' '}
                              <span className="font-normal text-[#485951]">({cand.party})</span>
                            </span>
                            <span className="font-bold tabular-nums text-[#192723]">
                              {cand.votesDisplay}
                            </span>
                          </div>
                          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E9E5DC]">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: isBjp ? '#F47A20' : cand.isWinner ? '#126343' : '#7C8782',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 border-t border-[#E9E5DC] pt-3 text-[12px]">
                    <a
                      href={rec.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#126343] hover:text-[#A83B07]"
                    >
                      <span>{rec.sourceLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
