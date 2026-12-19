import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ARCHIVE_STORIES } from '../data/content';
import { getPhoto, type PhotoRecord } from '../data/photos';
import { getPhotoDims, getPhotoMediumSrc } from '../data/photoMedia';
import { getSiteLang } from '../data/siteCopy';

export const StoryDetailPage: React.FC<{ onOpenPhoto: (p: PhotoRecord) => void }> = ({
  onOpenPhoto,
}) => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = getSiteLang(i18n.language);
  const story = ARCHIVE_STORIES.find((s) => s.slug === slug) || ARCHIVE_STORIES[0];
  const heroPhoto = getPhoto(story.photoId);

  return (
    <article className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container max-w-4xl">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <Link
            to="/news"
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-semibold text-[#126343] hover:text-[#A83B07]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('news.backToNews')}</span>
          </Link>
          <p className="mt-5 text-[13px] font-semibold text-[#A83B07]">
            {story.category[lang]} · {story.label[lang]}
          </p>
          <h1 className="type-h1 mt-2 text-[#192723]" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.7rem)' }}>
            {story.title[lang]}
          </h1>
          <p className="type-body mt-4 text-[#485951]">{story.summary[lang]}</p>

          {heroPhoto && (
            <button
              type="button"
              onClick={() => onOpenPhoto(heroPhoto)}
              className="mt-6 block w-full overflow-hidden rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-2"
            >
              <img
                src={getPhotoMediumSrc(heroPhoto)}
                alt={heroPhoto.alt[lang]}
                width={getPhotoDims(heroPhoto.id).w}
                height={getPhotoDims(heroPhoto.id).h}
                className="mx-auto max-h-[460px] w-auto object-contain"
              />
            </button>
          )}

          <p className="type-body mt-6 text-[#192723]">{story.body[lang]}</p>

          {story.relatedIds.length > 0 && (
            <div className="mt-8 border-t border-[#E9E5DC] pt-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {story.relatedIds.map((id) => {
                  const p = getPhoto(id);
                  if (!p) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onOpenPhoto(p)}
                      className="overflow-hidden rounded-[10px] border border-[#E9E5DC] bg-[#FCFBF8] p-1"
                    >
                      <img
                        src={getPhotoMediumSrc(p)}
                        alt={p.alt[lang]}
                        width={getPhotoDims(p.id).w}
                        height={getPhotoDims(p.id).h}
                        className="aspect-[4/3] w-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export const LegalPage: React.FC<{ kind: 'privacy' | 'disclaimer' }> = ({ kind }) => {
  const { t } = useTranslation();
  return (
    <section className="min-h-[80svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container max-w-3xl">
        <div className="reading-surface p-6 sm:p-10">
          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-semibold text-[#126343] hover:text-[#A83B07]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('nav.home')}</span>
          </Link>
          <h1 className="type-h1 mt-4 text-[#192723]" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)' }}>
            {kind === 'privacy' ? t('footer.privacy') : t('footer.disclaimerLink')}
          </h1>
          <div className="my-5 h-[2px] w-20 bg-[#AF8647]" aria-hidden="true" />
          <p className="type-body text-[#485951]">
            {kind === 'privacy'
              ? 'This demonstration application does not store or transmit personal enquiry data submitted through the preview form. Language and motion preferences are stored solely in your browser localStorage.'
              : t('footer.disclaimer')}
          </p>
        </div>
      </div>
    </section>
  );
};
