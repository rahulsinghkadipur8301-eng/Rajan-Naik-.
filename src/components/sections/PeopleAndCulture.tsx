import React from 'react';
import { useTranslation } from 'react-i18next';
import { getPhoto, type PhotoRecord } from '../../data/photos';
import { SectionHeader } from '../ui/EditorialPrimitives';
import { FocalImage } from '../ui/FocalImage';

interface SectionProps {
  onOpenPhoto: (photo: PhotoRecord) => void;
}

export const HealthSection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';

  return (
    <section id="health" className="bg-[#FAF7F0] text-[#142235]">
      <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
      <div className="editorial-container section-pad">
        <div className="flex items-center gap-3 text-[#174936]">
          <span className="tabular-nums text-xs font-semibold tracking-[0.18em]">
            {t('health.index')}
          </span>
          <span aria-hidden="true" className="h-[1px] w-8 bg-[#174936]/50" />
          <span className="eyebrow-label text-[#174936]">{t('health.eyebrow')}</span>
        </div>
        <h2 className="type-section mt-4 max-w-2xl text-[#142235]">{t('health.heading')}</h2>
        <p className="type-body mt-4 max-w-2xl text-[#445364]">{t('health.sub')}</p>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <FocalImage
              photo={getPhoto('40')}
              lang={lang}
              aspectClass="aspect-[4/3]"
              onClick={() => onOpenPhoto(getPhoto('40'))}
            />
            <figcaption className="mt-4">
              <h3 className="type-card text-[#142235]">{t('health.item1Title')}</h3>
              <p className="mt-1.5 text-sm text-[#445364]">{t('health.item1Desc')}</p>
            </figcaption>
          </figure>
          <figure className="lg:col-span-5">
            <FocalImage
              photo={getPhoto('34')}
              lang={lang}
              aspectClass="aspect-[4/3]"
              onClick={() => onOpenPhoto(getPhoto('34'))}
            />
            <figcaption className="mt-4">
              <h3 className="type-card text-[#142235]">{t('health.item2Title')}</h3>
              <p className="mt-1.5 text-sm text-[#445364]">{t('health.item2Desc')}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export const YouthAndIndustrySection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';

  return (
    <section id="sports" className="bg-[#071321] text-[#FAF7F0]">
      <div aria-hidden="true" className="transition-ivory-to-navy h-14 w-full md:h-20" />
      <div className="editorial-container section-pad">
        <SectionHeader
          index={t('sports.index')}
          eyebrow={t('sports.eyebrow')}
          heading={t('sports.heading')}
          sub={t('sports.sub')}
          tone="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8">
            <FocalImage
              photo={getPhoto('47')}
              lang={lang}
              aspectClass="aspect-[4/3]"
              className="lg:h-full"
              onClick={() => onOpenPhoto(getPhoto('47'))}
            />
          </div>
          <div className="lg:col-span-4">
            <FocalImage
              photo={getPhoto('51')}
              lang={lang}
              aspectClass="aspect-[3/4]"
              className="lg:h-full"
              onClick={() => onOpenPhoto(getPhoto('51'))}
            />
          </div>
        </div>

        {/* Industry Feature Row */}
        <div className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-[#C9A568]/20 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow-label text-[#E8D3A3]">{t('sports.industryEyebrow')}</span>
            <h3 className="type-secondary mt-3 text-[#FAF7F0]">{t('sports.industryHeading')}</h3>
            <p className="type-body mt-4 text-[#C2CCD8]">{t('sports.industryText')}</p>
          </div>
          <div className="lg:col-span-7">
            <FocalImage
              photo={getPhoto('12')}
              lang={lang}
              aspectClass="aspect-[16/10]"
              onClick={() => onOpenPhoto(getPhoto('12'))}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export const CommunityAndCultureSections: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';

  return (
    <>
      {/* Community Celebrations (Warm Ivory + Subtle Rangoli Arc) */}
      <section id="community" className="relative overflow-hidden bg-[#FAF7F0] text-[#142235]">
        <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
        <div className="editorial-container section-pad relative">
          <SectionHeader
            index={t('community.index')}
            eyebrow={t('community.eyebrow')}
            heading={t('community.heading')}
            sub={t('community.sub')}
            tone="light"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <FocalImage
                photo={getPhoto('25')}
                lang={lang}
                aspectClass="aspect-[3/4]"
                onClick={() => onOpenPhoto(getPhoto('25'))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {['23', '41', '21', '32', '27', '38'].map((id) => {
                const photo = getPhoto(id);
                return (
                  <FocalImage
                    key={id}
                    photo={photo}
                    lang={lang}
                    aspectClass="aspect-[4/3]"
                    onClick={() => onOpenPhoto(photo)}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {['49', '07', '39'].map((id) => {
              const photo = getPhoto(id);
              return (
                <figure key={id}>
                  <FocalImage
                    photo={photo}
                    lang={lang}
                    aspectClass="aspect-[4/3]"
                    onClick={() => onOpenPhoto(photo)}
                  />
                  {photo.reviewStatus === 'review-required' && (
                    <figcaption className="mt-2 text-[11px] font-medium text-[#7A5C28]">
                      {t('gallery.reviewBadge')} · {photo.title[lang]}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* National Events (Midnight Navy) */}
      <section id="national" className="bg-[#071321] text-[#FAF7F0]">
        <div aria-hidden="true" className="transition-ivory-to-navy h-14 w-full md:h-20" />
        <div className="editorial-container section-pad">
          <SectionHeader
            index={t('national.index')}
            eyebrow={t('national.eyebrow')}
            heading={t('national.heading')}
            sub={t('national.sub')}
            tone="dark"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <FocalImage
                photo={getPhoto('35')}
                lang={lang}
                aspectClass="aspect-[16/9]"
                onClick={() => onOpenPhoto(getPhoto('35'))}
              />
            </div>
            {['26', '22', '37'].map((id) => (
              <div key={id} className="lg:col-span-4">
                <FocalImage
                  photo={getPhoto(id)}
                  lang={lang}
                  aspectClass="aspect-[3/4]"
                  onClick={() => onOpenPhoto(getPhoto(id))}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faith, Culture & Maharashtra (Warm Ivory) */}
      <section id="culture" className="bg-[#FAF7F0] text-[#142235]">
        <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
        <div className="editorial-container section-pad">
          <SectionHeader
            index={t('culture.index')}
            eyebrow={t('culture.eyebrow')}
            heading={t('culture.heading')}
            sub={t('culture.sub')}
            tone="light"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FocalImage
                photo={getPhoto('33')}
                lang={lang}
                aspectClass="aspect-[4/3]"
                onClick={() => onOpenPhoto(getPhoto('33'))}
              />
            </div>
            <div className="lg:col-span-5">
              <FocalImage
                photo={getPhoto('03')}
                lang={lang}
                aspectClass="aspect-[4/3]"
                className="lg:aspect-[3/4] lg:max-h-[490px]"
                onClick={() => onOpenPhoto(getPhoto('03'))}
              />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {['02', '30', '31', '52', '56'].map((id) => (
              <FocalImage
                key={id}
                photo={getPhoto(id)}
                lang={lang}
                aspectClass="aspect-[4/3]"
                onClick={() => onOpenPhoto(getPhoto(id))}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
