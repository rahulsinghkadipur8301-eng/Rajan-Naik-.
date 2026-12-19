import React, { useEffect, useRef } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getPhoto, type PhotoRecord } from '../../data/photos';
import { JOURNEY_MILESTONES } from '../../data/content';
import { SectionHeader } from '../ui/EditorialPrimitives';
import { FocalImage } from '../ui/FocalImage';

gsap.registerPlugin(ScrollTrigger);

interface SectionProps {
  onOpenPhoto: (photo: PhotoRecord) => void;
  onOpenManogat?: () => void;
}

export const BiographySection: React.FC<SectionProps> = ({ onOpenPhoto, onOpenManogat }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const ref = useRef<HTMLElement | null>(null);
  const bioPhoto = getPhoto('15');
  const accentPhoto = getPhoto('04');

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.bio-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="biography"
      ref={ref}
      className="relative overflow-hidden bg-[#FAF7F0] text-[#142235]"
    >
      {/* Subtle Navy -> Ivory Architectural Seam */}
      <div aria-hidden="true" className="transition-navy-to-ivory h-16 w-full md:h-24" />

      <div className="editorial-container section-pad relative">
        {/* Subtle Maharashtra Arch Motif in Background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 760"
          className="pointer-events-none absolute -right-24 top-12 hidden w-[460px] text-[#7A5C28]/[0.06] lg:block"
          fill="none"
        >
          <path
            d="M40 760V310C40 160 175 75 300 18C425 75 560 160 560 310V760"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M92 760V328C92 204 198 134 300 84C402 134 508 204 508 328V760"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Tall Arch-Framed Editorial Portrait */}
          <div className="bio-reveal relative lg:col-span-5">
            <div className="relative rounded-t-[999px] border border-[#C9A568]/45 p-2.5 sm:p-3.5">
              <FocalImage
                photo={bioPhoto}
                lang={lang}
                aspectClass="aspect-[3/4]"
                className="rounded-t-[999px]"
                onClick={() => onOpenPhoto(bioPhoto)}
              />
            </div>
            <p className="mt-3 text-xs text-[#586472]">{t('biography.figureCaption')}</p>
          </div>

          {/* Editorial Narrative */}
          <div className="bio-reveal lg:col-span-7">
            <SectionHeader
              index={t('biography.index')}
              eyebrow={t('biography.eyebrow')}
              heading={t('biography.heading')}
              tone="light"
            />
            <div className="dark-rule-left my-7 w-full max-w-md" />
            <p className="font-display text-2xl font-medium leading-[1.35] text-[#142235] sm:text-3xl">
              {t('biography.lead')}
            </p>
            <div className="mt-6 max-w-2xl space-y-4 text-[#445364] type-body">
              <p>{t('biography.body1')}</p>
              <p>{t('biography.body2')}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#142235]/12 pt-6">
              <Link
                to="/biography"
                className="group inline-flex min-h-[44px] items-center gap-2 bg-[#142235] px-6 py-3 text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#0B1C30]"
              >
                <span>{t('biography.cta')}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              {onOpenManogat && (
                <button
                  type="button"
                  onClick={onOpenManogat}
                  data-testid="reopen-manogat-btn"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#C9A568]/60 bg-white px-5 py-3 text-sm font-medium text-[#142235] transition-colors hover:border-[#E87924] hover:text-[#B94F12]"
                >
                  <FileText className="h-4 w-4 text-[#E87924]" />
                  <span>{t('manogat.label')}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onOpenPhoto(accentPhoto)}
                className="group flex items-center gap-3 text-left"
              >
                <span className="h-14 w-14 overflow-hidden bg-[#142235]">
                  <img
                    src={accentPhoto.src}
                    alt={accentPhoto.alt[lang]}
                    style={{ objectPosition: accentPhoto.desktopFocal }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </span>
                <span className="max-w-[180px] text-xs leading-snug text-[#445364]">
                  {accentPhoto.title[lang]}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const JourneySection: React.FC<SectionProps> = ({ onOpenPhoto }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const ref = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 65%',
            end: 'bottom 80%',
            scrub: 0.7,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.journey-card').forEach((card) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={ref}
      className="relative overflow-hidden bg-[#071321] text-[#FAF7F0]"
    >
      <div aria-hidden="true" className="transition-ivory-to-navy h-16 w-full md:h-24" />

      <div className="editorial-container section-pad relative">
        <SectionHeader
          index={t('journey.index')}
          eyebrow={t('journey.eyebrow')}
          heading={t('journey.heading')}
          sub={t('journey.sub')}
          tone="dark"
        />

        <div className="relative mt-16">
          {/* Center Golden Thread Timeline (Desktop) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-4 -translate-x-1/2 lg:block"
            viewBox="0 0 16 1000"
            preserveAspectRatio="none"
          >
            <line x1="8" y1="0" x2="8" y2="1000" stroke="rgba(201,165,104,0.18)" strokeWidth="1" />
            <line
              ref={pathRef}
              x1="8"
              y1="0"
              x2="8"
              y2="1000"
              stroke="#E8D3A3"
              strokeWidth="2"
            />
          </svg>

          <div className="space-y-16 lg:space-y-24">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const photo = getPhoto(item.photoId);
              const flip = idx % 2 === 1;
              return (
                <article
                  key={item.id}
                  className="journey-card relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Milestone Gold Node on Center Axis */}
                  <span
                    aria-hidden="true"
                    className="hidden h-3.5 w-3.5 rotate-45 border border-[#E8D3A3] bg-[#071321] lg:absolute lg:left-1/2 lg:top-1/2 lg:block lg:-translate-x-1/2 lg:-translate-y-1/2"
                  />

                  <div
                    className={`lg:col-span-5 ${
                      flip ? 'lg:order-2 lg:col-start-8' : 'lg:order-1'
                    }`}
                  >
                    <div className="mx-auto max-w-[440px] border border-[#C9A568]/20 p-2">
                      <FocalImage
                        photo={photo}
                        lang={lang}
                        aspectClass="aspect-[4/5]"
                        onClick={() => onOpenPhoto(photo)}
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      flip
                        ? 'lg:order-1 lg:col-start-1 lg:text-right'
                        : 'lg:order-2 lg:col-start-8'
                    }`}
                  >
                    <span className="eyebrow-label text-[#E87924]">{item.label[lang]}</span>
                    <h3 className="type-secondary mt-3 text-[#FAF7F0]">{item.title[lang]}</h3>
                    <p className="type-body mt-4 text-[#C2CCD8]">{item.description[lang]}</p>
                    <p className="mt-4 text-xs text-[#9DA9B8]">{item.sourceNote[lang]}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
