import React, { useState } from 'react';
import { ArrowRight, MapPin, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { CONSTITUENCY_MARKERS } from '../../data/content';
import { getPhoto, type PhotoRecord } from '../../data/photos';
import { SectionHeader } from '../ui/EditorialPrimitives';
import { FocalImage } from '../ui/FocalImage';

interface SectionProps {
  onOpenPhoto: (photo: PhotoRecord) => void;
}

export const ConstituencySection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const [activeId, setActiveId] = useState<string>(CONSTITUENCY_MARKERS[0].id);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const active =
    CONSTITUENCY_MARKERS.find((m) => m.id === activeId) || CONSTITUENCY_MARKERS[0];
  const activePhoto = getPhoto(active.photoId);

  const selectMarker = (id: string) => {
    setActiveId(id);
    if (window.innerWidth < 1024) setMobileSheetOpen(true);
  };

  return (
    <section id="constituency" className="relative bg-[#FAF7F0] text-[#142235]">
      <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
      <div className="editorial-container section-pad">
        <SectionHeader
          index={t('constituency.index')}
          eyebrow={t('constituency.eyebrow')}
          heading={t('constituency.heading')}
          sub={t('constituency.sub')}
          tone="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Architectural Scale-Model Schematic */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#C9A568]/40 bg-[#F3EFE7]">
              {/* Topographic & Railway Corridor SVG */}
              <svg
                viewBox="0 0 800 550"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern
                    id="arch-grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(122,92,40,0.10)"
                      strokeWidth="0.8"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="550" fill="url(#arch-grid)" />
                {/* Contour rings */}
                <path
                  d="M60,260 C180,140 360,110 540,150 C690,185 750,280 710,410 C640,510 380,500 180,450 C70,420 20,330 60,260 Z"
                  fill="rgba(201,165,104,0.08)"
                  stroke="rgba(122,92,40,0.38)"
                  strokeWidth="1.2"
                />
                <path
                  d="M140,260 C230,175 390,155 520,190 C630,220 660,300 620,385 C560,455 370,445 215,405 C140,385 110,310 140,260 Z"
                  fill="none"
                  stroke="rgba(122,92,40,0.24)"
                  strokeDasharray="4 5"
                  strokeWidth="1"
                />
                {/* Corridor lines inspired by coastal highway & railway axis */}
                <path
                  d="M40,420 Q280,320 420,265 T760,110"
                  fill="none"
                  stroke="#E87924"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                />
                <path
                  d="M360,20 Q395,240 420,310 T490,530"
                  fill="none"
                  stroke="#142235"
                  strokeOpacity="0.28"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
              </svg>

              {/* Interactive Markers */}
              {CONSTITUENCY_MARKERS.map((marker) => {
                const isActive = marker.id === activeId;
                const dotColor =
                  marker.accent === 'emerald'
                    ? 'bg-[#174936]'
                    : marker.accent === 'gold'
                      ? 'bg-[#7A5C28]'
                      : 'bg-[#E87924]';
                return (
                  <button
                    key={marker.id}
                    type="button"
                    onClick={() => selectMarker(marker.id)}
                    aria-pressed={isActive}
                    aria-label={marker.label[lang]}
                    style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                    className={`group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 transition-transform duration-200 ${
                      isActive ? 'z-20 scale-105' : 'z-10 hover:scale-105'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-[#FAF7F0] shadow-md ring-2 ${
                        isActive
                          ? 'ring-[#142235] bg-[#142235]'
                          : `ring-[#FAF7F0] ${dotColor}`
                      }`}
                    >
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span
                      className={`hidden whitespace-nowrap border px-2.5 py-1 text-xs font-semibold shadow-sm sm:inline-block ${
                        isActive
                          ? 'border-[#142235] bg-[#142235] text-[#FAF7F0]'
                          : 'border-[#142235]/15 bg-[#FAF7F0]/95 text-[#142235]'
                      }`}
                    >
                      {marker.label[lang]}
                    </span>
                  </button>
                );
              })}

              <span className="absolute bottom-3 left-3 bg-[#FAF7F0]/90 px-2.5 py-1 text-[11px] font-medium text-[#586472]">
                {t('constituency.illustrativeNote')}
              </span>
            </div>

            {/* Accessible Focus Area List */}
            <div className="mt-6">
              <p className="eyebrow-label text-[#7A5C28]">{t('constituency.listHeading')}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CONSTITUENCY_MARKERS.map((marker) => (
                  <button
                    key={marker.id}
                    type="button"
                    onClick={() => selectMarker(marker.id)}
                    className={`min-h-[40px] border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      marker.id === activeId
                        ? 'border-[#142235] bg-[#142235] text-[#FAF7F0]'
                        : 'border-[#142235]/18 text-[#142235] hover:border-[#E87924]'
                    }`}
                  >
                    {marker.label[lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Detail Panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="border border-[#142235]/14 bg-[#FCFBF8] p-6">
              <FocalImage
                photo={activePhoto}
                lang={lang}
                aspectClass="aspect-[4/3]"
                onClick={() => onOpenPhoto(activePhoto)}
              />
              <p className="mt-5 text-xs font-medium text-[#7A5C28]">{active.status[lang]}</p>
              <h3 className="type-card mt-1.5 text-[#142235]">{active.label[lang]}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#445364]">
                {active.description[lang]}
              </p>
              <button
                type="button"
                onClick={() => onOpenPhoto(activePhoto)}
                className="group mt-5 inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#142235] underline decoration-[#E87924] decoration-2 underline-offset-4 hover:text-[#B94F12]"
              >
                <span>{t('constituency.viewPhoto')}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-end bg-black/55 lg:hidden"
            onClick={() => setMobileSheetOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="safe-bottom w-full border-t border-[#C9A568]/40 bg-[#FAF7F0] p-5 text-[#142235]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#7A5C28]">{active.status[lang]}</span>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label={t('constituency.closeSheet')}
                  className="p-2 text-[#142235]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FocalImage
                photo={activePhoto}
                lang={lang}
                aspectClass="aspect-[16/10]"
                onClick={() => {
                  setMobileSheetOpen(false);
                  onOpenPhoto(activePhoto);
                }}
              />
              <h3 className="type-card mt-4 text-[#142235]">{active.label[lang]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#445364]">
                {active.description[lang]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export const InfrastructureSection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const [tab, setTab] = useState<'all' | 'roads' | 'plans'>('all');

  const p09 = getPhoto('09');
  const p13 = getPhoto('13');
  const p18 = getPhoto('18');
  const p05 = getPhoto('05');

  return (
    <>
      <section id="infrastructure" className="relative bg-[#071321] text-[#FAF7F0]">
        <div aria-hidden="true" className="transition-ivory-to-navy h-14 w-full md:h-20" />
        <div className="editorial-container section-pad relative">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              index={t('infrastructure.index')}
              eyebrow={t('infrastructure.eyebrow')}
              heading={t('infrastructure.heading')}
              sub={t('infrastructure.sub')}
              tone="dark"
            />
            <div
              role="tablist"
              aria-label="Infrastructure filter"
              className="inline-flex shrink-0 border border-[#C9A568]/30 bg-[#0B1C30] p-1"
            >
              {(['all', 'roads', 'plans'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={tab === k}
                  onClick={() => setTab(k)}
                  className={`min-h-[38px] whitespace-nowrap px-3.5 text-xs font-semibold transition-colors ${
                    tab === k
                      ? 'bg-[#E87924] text-[#071321]'
                      : 'text-[#C2CCD8] hover:text-white'
                  }`}
                >
                  {t(`infrastructure.tabs.${k}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {(tab === 'all' || tab === 'roads') && (
              <figure
                className={tab === 'roads' ? 'lg:col-span-12' : 'lg:col-span-8'}
              >
                <FocalImage
                  photo={p09}
                  lang={lang}
                  aspectClass="aspect-[16/10]"
                  onClick={() => onOpenPhoto(p09)}
                />
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B7C2D0]">
                  <span>{t('infrastructure.primaryCaption')}</span>
                  <span className="text-[#C9A568]">09 / 56</span>
                </figcaption>
              </figure>
            )}

            {(tab === 'all' || tab === 'plans') && (
              <figure
                className={
                  tab === 'plans'
                    ? 'lg:col-span-6 lg:col-start-4'
                    : 'lg:col-span-4 flex flex-col justify-between'
                }
              >
                <FocalImage
                  photo={p13}
                  lang={lang}
                  aspectClass="aspect-[3/4]"
                  className="lg:h-full"
                  onClick={() => onOpenPhoto(p13)}
                />
                <figcaption className="mt-3 flex items-center justify-between text-xs text-[#B7C2D0]">
                  <span>{t('infrastructure.secondaryCaption')}</span>
                  <span className="text-[#C9A568]">13 / 56</span>
                </figcaption>
              </figure>
            )}
          </div>

          <p className="mt-8 border-t border-[#C9A568]/20 pt-5 text-xs text-[#9DA9B8]">
            {t('infrastructure.note')}
          </p>
        </div>
      </section>

      {/* Transportation Section */}
      <section id="transport" className="bg-[#FAF7F0] text-[#142235]">
        <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
        <div className="editorial-container section-pad">
          <SectionHeader
            index={t('transport.index')}
            eyebrow={t('transport.eyebrow')}
            heading={t('transport.heading')}
            sub={t('transport.sub')}
            tone="light"
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <FocalImage
                photo={p18}
                lang={lang}
                aspectClass="aspect-[4/3]"
                onClick={() => onOpenPhoto(p18)}
              />
              <h3 className="type-card mt-5 text-[#142235]">{t('transport.card1Title')}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#445364]">
                {t('transport.card1Text')}
              </p>
            </div>
            <div className="lg:col-span-5 lg:mt-16">
              <FocalImage
                photo={p05}
                lang={lang}
                aspectClass="aspect-[4/3]"
                onClick={() => onOpenPhoto(p05)}
              />
              <h3 className="type-card mt-5 text-[#142235]">{t('transport.card2Title')}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#445364]">
                {t('transport.card2Text')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
