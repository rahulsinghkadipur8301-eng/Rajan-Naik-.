import React, { useState } from 'react';
import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LEGISLATIVE_INTERVENTIONS,
  NEWS_REFERENCES,
  PUBLIC_RECORDS,
  RAJAN_NAIK_PROFILE,
} from '../data/profile';
import { ARCHIVE_STORIES } from '../data/content';
import { PHOTOS, getPhoto, type PhotoRecord } from '../data/photos';
import { getPhotoDims, getPhotoMediumSrc } from '../data/photoMedia';
import { getSiteLang } from '../data/siteCopy';

export const BiographyPage: React.FC<{
  onOpenPhoto: (photo: PhotoRecord) => void;
  onOpenManogat: () => void;
}> = ({ onOpenPhoto, onOpenManogat }) => {
  const { t, i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const portrait = getPhoto('15');

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              {portrait && (
                <button
                  type="button"
                  onClick={() => onOpenPhoto(portrait)}
                  className="block w-full overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-2"
                >
                  <img
                    src={getPhotoMediumSrc(portrait)}
                    alt={portrait.alt[lang]}
                    width={getPhotoDims(portrait.id).w}
                    height={getPhotoDims(portrait.id).h}
                    className="mx-auto max-h-[420px] w-auto object-contain"
                  />
                </button>
              )}
            </div>
            <div className="lg:col-span-7">
              <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
                {RAJAN_NAIK_PROFILE.fullName[lang]}
              </h1>
              <p className="mt-2 text-[16px] font-semibold text-[#126343]">
                {t('hero.designation')}
              </p>
              <p className="type-body mt-4 text-[#192723]">{t('biography.lead')}</p>
              <p className="type-body mt-3 text-[#485951]">{t('biography.para1')}</p>
              <p className="type-body mt-3 text-[#485951]">{t('biography.para2')}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenManogat}
                  className="type-btn inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#A83B07] px-5 text-white hover:bg-[#8B3005]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{t('manogat.label')}</span>
                </button>
                <Link
                  to="/journey"
                  className="type-btn inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#126343]/35 bg-white px-5 text-[#126343] hover:bg-[#126343]/5"
                >
                  <span>Explore Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AssemblyPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const [yearFilter, setYearFilter] = useState<'all' | '2024' | '2026'>('all');

  const items = LEGISLATIVE_INTERVENTIONS.filter(
    (item) => yearFilter === 'all' || item.year === yearFilter,
  );

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
            {t('assembly.heading')}
          </h1>
          <p className="type-body mt-1.5 max-w-2xl text-[#485951]">{t('assembly.sub')}</p>

          <div className="mt-5 flex gap-2">
            {(['all', '2024', '2026'] as const).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setYearFilter(yr)}
                className={`min-h-[40px] rounded-[8px] border px-4 text-[14px] font-semibold transition-colors ${
                  yearFilter === yr
                    ? 'border-[#126343] bg-[#126343] text-white'
                    : 'border-[#E9E5DC] bg-white text-[#192723] hover:border-[#AF8647]'
                }`}
              >
                {yr === 'all' ? t('assembly.allYears') : yr}
              </button>
            ))}
          </div>

          <div className="mt-6 divide-y divide-[#E9E5DC] border-y border-[#E9E5DC]">
            {items.map((item) => (
              <article key={item.id} className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <p className="text-[13px] font-semibold text-[#A83B07]">{item.date[lang]}</p>
                  <p className="mt-1.5 inline-block rounded-md border border-[#E9E5DC] bg-[#FCFBF8] px-2.5 py-0.5 text-[12px] font-medium text-[#126343]">
                    {item.status[lang]}
                  </p>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="type-h3 text-[#192723]">{item.subject[lang]}</h2>
                  <p className="type-body mt-2 text-[#485951]">{item.issue[lang]}</p>
                  <div className="mt-3 border-l-2 border-[#F47A20] pl-3.5 text-[14px] text-[#192723]">
                    {item.response[lang]}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-[13px]">
                    <Link
                      to={`/development/${item.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#126343] underline underline-offset-2"
                    >
                      <span>{t('journey.viewRelatedProject')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {item.sourceUrl && (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#485951] hover:text-[#126343]"
                      >
                        <span>{item.sourceLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const PublicRecordsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
            {t('records.heading')}
          </h1>
          <p className="type-body mt-1.5 max-w-2xl text-[#485951]">{t('records.sub')}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PUBLIC_RECORDS.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-col justify-between rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-5"
              >
                <div>
                  <p className="text-[12px] font-semibold text-[#A83B07]">{rec.year}</p>
                  <h2 className="mt-1 text-[18px] font-semibold text-[#192723]">
                    {rec.title[lang]}
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#485951]">{rec.details[lang]}</p>
                </div>
                {rec.sourceUrl && (
                  <a
                    href={rec.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#126343] hover:text-[#A83B07]"
                  >
                    <span>{rec.sourcePublisher}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const NewsroomPage: React.FC<{ onOpenPhoto: (photo: PhotoRecord) => void }> = ({
  onOpenPhoto,
}) => {
  const { i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container space-y-6">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
            Newsroom
          </h1>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ARCHIVE_STORIES.map((story) => {
              const photo = getPhoto(story.photoId);
              return (
                <article
                  key={story.slug}
                  className="overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8]"
                >
                  {photo && (
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(photo)}
                      className="block w-full bg-white p-1"
                    >
                      <img
                        src={getPhotoMediumSrc(photo)}
                        alt={photo.alt[lang]}
                        width={getPhotoDims(photo.id).w}
                        height={getPhotoDims(photo.id).h}
                        className="h-[190px] w-full object-contain"
                      />
                    </button>
                  )}
                  <div className="p-4">
                    <h2 className="text-[17px] font-semibold text-[#192723]">{story.title[lang]}</h2>
                    <p className="mt-1.5 text-[14px] text-[#485951]">{story.summary[lang]}</p>
                    <Link
                      to={`/news/${story.slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#126343]"
                    >
                      <span>Read record</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="reading-surface p-5 sm:p-8">
          <h2 className="type-h3 text-[#192723]">Reported Coverage References</h2>
          <div className="mt-4 divide-y divide-[#E9E5DC]">
            {NEWS_REFERENCES.map((ref) => (
              <div key={ref.slug} className="flex flex-wrap items-center justify-between gap-2 py-3 text-[14px]">
                <div>
                  <span className="font-semibold text-[#192723]">{ref.title[lang]}</span>
                  <span className="ml-2 text-[#485951]">— {ref.publisher} ({ref.date})</span>
                </div>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#126343]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const CommunityPage: React.FC<{ onOpenPhoto: (photo: PhotoRecord) => void }> = ({
  onOpenPhoto,
}) => {
  const { i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const communityPhotos = PHOTOS.filter(
    (p) =>
      p.category === 'jansampark' ||
      p.category === 'culture' ||
      p.category === 'youth-sports' ||
      p.category === 'health',
  );

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
            Community
          </h1>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {communityPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenPhoto(photo)}
                className="overflow-hidden rounded-[10px] border border-[#E9E5DC] bg-[#FCFBF8] p-1"
              >
                <img
                  src={getPhotoMediumSrc(photo)}
                  alt={photo.alt[lang]}
                  width={getPhotoDims(photo.id).w}
                  height={getPhotoDims(photo.id).h}
                  className="aspect-[4/3] w-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
