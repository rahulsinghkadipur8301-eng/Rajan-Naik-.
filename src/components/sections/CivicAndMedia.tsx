import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getPhoto, type PhotoRecord } from '../../data/photos';
import { SectionHeader } from '../ui/EditorialPrimitives';
import { FocalImage } from '../ui/FocalImage';

interface SectionProps {
  onOpenPhoto: (photo: PhotoRecord) => void;
}

export const JansamparkSection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const ids = ['42', '53', '55'];
  const [slide, setSlide] = useState(0);

  return (
    <section id="jansampark" className="bg-[#F3EFE7] text-[#142235] section-pad">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index={t('jansampark.index')}
            eyebrow={t('jansampark.eyebrow')}
            heading={t('jansampark.heading')}
            sub={t('jansampark.sub')}
            tone="light"
          />
          <Link
            to="/contact"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 border border-[#142235] px-5 py-2.5 text-sm font-semibold text-[#142235] transition-colors hover:bg-[#142235] hover:text-[#FAF7F0]"
          >
            <span>{t('jansampark.cta')}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Desktop Layered Composition */}
        <div className="mt-12 hidden grid-cols-12 gap-6 lg:grid lg:items-center">
          <div className="col-span-6">
            <FocalImage
              photo={getPhoto('42')}
              lang={lang}
              aspectClass="aspect-[4/3]"
              onClick={() => onOpenPhoto(getPhoto('42'))}
            />
            <p className="mt-3 text-xs text-[#445364]">{getPhoto('42').title[lang]}</p>
          </div>
          <div className="col-span-3 -mt-12">
            <FocalImage
              photo={getPhoto('53')}
              lang={lang}
              aspectClass="aspect-[4/3]"
              onClick={() => onOpenPhoto(getPhoto('53'))}
            />
            <p className="mt-3 text-xs text-[#445364]">{getPhoto('53').title[lang]}</p>
          </div>
          <div className="col-span-3 mt-12">
            <FocalImage
              photo={getPhoto('55')}
              lang={lang}
              aspectClass="aspect-[3/4]"
              onClick={() => onOpenPhoto(getPhoto('55'))}
            />
            <p className="mt-3 text-xs text-[#445364]">{getPhoto('55').title[lang]}</p>
          </div>
        </div>

        {/* Mobile Story Switcher */}
        <div className="mt-10 lg:hidden">
          <FocalImage
            photo={getPhoto(ids[slide])}
            lang={lang}
            aspectClass="aspect-[4/3]"
            onClick={() => onOpenPhoto(getPhoto(ids[slide]))}
          />
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#142235]">
              {getPhoto(ids[slide]).title[lang]}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label={t('jansampark.prev')}
                onClick={() => setSlide((s) => (s - 1 + ids.length) % ids.length)}
                className="flex h-11 w-11 items-center justify-center border border-[#142235]/20 text-[#142235]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={t('jansampark.next')}
                onClick={() => setSlide((s) => (s + 1) % ids.length)}
                className="flex h-11 w-11 items-center justify-center border border-[#142235]/20 text-[#142235]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const MonsoonSection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const ids = ['16', '17', '24'];

  return (
    <section id="monsoon" className="bg-[#050A10] text-[#FAF7F0] section-pad">
      <div className="editorial-container">
        <SectionHeader
          index={t('monsoon.index')}
          eyebrow={t('monsoon.eyebrow')}
          heading={t('monsoon.heading')}
          sub={t('monsoon.sub')}
          tone="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ids.map((id) => {
            const photo = getPhoto(id);
            return (
              <figure key={id}>
                <FocalImage
                  photo={photo}
                  lang={lang}
                  aspectClass={photo.orientation === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'}
                  onClick={() => onOpenPhoto(photo)}
                />
                <figcaption className="mt-3">
                  <p className="text-sm font-medium text-[#FAF7F0]">{photo.title[lang]}</p>
                  <p className="mt-1 text-xs text-[#9DA9B8]">{photo.caption[lang]}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <p className="mt-8 text-xs text-[#9DA9B8]">{t('monsoon.authenticity')}</p>
      </div>
    </section>
  );
};

export const AdministrationSection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';

  return (
    <section id="administration" className="bg-[#FAF7F0] text-[#142235]">
      <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
      <div className="editorial-container section-pad">
        <SectionHeader
          index={t('admin.index')}
          eyebrow={t('admin.eyebrow')}
          heading={t('admin.heading')}
          sub={t('admin.sub')}
          tone="light"
        />

        {/* Formal Representation Feature */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-b border-[#142235]/12 pb-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <FocalImage
              photo={getPhoto('50')}
              lang={lang}
              aspectClass="aspect-[16/9]"
              onClick={() => onOpenPhoto(getPhoto('50'))}
            />
          </div>
          <div className="lg:col-span-5">
            <h3 className="type-secondary text-[#142235]">{t('admin.primaryDocTitle')}</h3>
            <p className="type-body mt-4 text-[#445364]">{t('admin.primaryDocText')}</p>
            <div className="mt-6">
              <FocalImage
                photo={getPhoto('54')}
                lang={lang}
                aspectClass="aspect-[16/9]"
                onClick={() => onOpenPhoto(getPhoto('54'))}
              />
            </div>
          </div>
        </div>

        {/* Supporting Institutional Meetings */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {['20', '45', '29', '10'].map((id) => {
            const photo = getPhoto(id);
            return (
              <figure key={id}>
                <FocalImage
                  photo={photo}
                  lang={lang}
                  aspectClass="aspect-[4/3]"
                  onClick={() => onOpenPhoto(photo)}
                />
                <figcaption className="mt-2.5 text-xs font-medium text-[#142235]">
                  {photo.title[lang]}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const MediaAddressesSection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const stage = getPhoto('28');
  const speaker = getPhoto('43');

  return (
    <section id="media" className="relative overflow-hidden bg-[#071321] text-[#FAF7F0]">
      {/* Panoramic Stage Backdrop */}
      <div className="relative min-h-[520px] w-full overflow-hidden">
        <img
          src={stage.src}
          alt={stage.alt[lang]}
          loading="lazy"
          style={{ objectPosition: stage.desktopFocal }}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(7,19,33,0.96) 0%, rgba(7,19,33,0.82) 48%, rgba(7,19,33,0.52) 100%)',
          }}
        />

        {/* Subtle Acoustic Gold Linework */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          className="pointer-events-none absolute bottom-0 left-0 right-0 w-full text-[#C9A568]/20"
          fill="none"
        >
          <path
            d="M0 110 Q 150 40 300 110 T 600 110 T 900 110 T 1200 110"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M0 130 Q 150 75 300 130 T 600 130 T 900 130 T 1200 130"
            stroke="#E87924"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </svg>

        <div className="editorial-container section-pad relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              index={t('media.index')}
              eyebrow={t('media.eyebrow')}
              heading={t('media.heading')}
              sub={t('media.sub')}
              tone="dark"
            />
            <p className="mt-5 text-xs text-[#C9A568]">{t('media.noQuoteNote')}</p>
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {['11', '01', '44'].map((id) => {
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

          <div className="lg:col-span-5">
            <FocalImage
              photo={speaker}
              lang={lang}
              aspectClass="aspect-[3/4]"
              className="mx-auto max-w-[380px] border border-[#C9A568]/35"
              onClick={() => onOpenPhoto(speaker)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
