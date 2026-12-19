import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { DEVELOPMENT_PROJECTS, STATUS_META } from '../../data/projects';
import { SectionHeader } from '../ui/EditorialPrimitives';

export const DevelopmentPreview: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const featured = DEVELOPMENT_PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section
      id="development-preview"
      className="relative bg-[#FAF7F0] text-[#142235]"
    >
      <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
      <div className="editorial-container section-pad">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="132"
            eyebrow={t('development.eyebrow')}
            heading={t('development.heading')}
            sub={t('development.previewSub')}
            tone="light"
          />
          <Link
            to="/development"
            className="group inline-flex min-h-[46px] shrink-0 items-center gap-2 self-start bg-[#142235] px-6 py-3 text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#0B1C30] md:self-auto"
          >
            <span>{t('development.exploreAll')}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Illustrative Mini Corridor Map */}
          <div className="relative overflow-hidden border border-[#142235]/12 bg-[#071321] p-6 text-[#FAF7F0] lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#C9A568]/20 pb-3">
              <span className="eyebrow-label text-[#E8D3A3]">132 · Nalasopara</span>
              <span className="text-[11px] text-[#9DA9B8]">{t('constituency.illustrativeNote')}</span>
            </div>
            <div className="relative mt-4 aspect-[4/3] w-full">
              <svg
                viewBox="0 0 100 80"
                className="h-full w-full"
                aria-hidden="true"
                fill="none"
              >
                <path
                  d="M42 0 L44 80 M46 0 L48 80"
                  stroke="rgba(201,165,104,0.35)"
                  strokeWidth="0.6"
                  strokeDasharray="2 2"
                />
                <path
                  d="M10 18 Q 48 16 86 24 M12 46 Q 50 42 88 52 M15 68 Q 52 64 84 74"
                  stroke="rgba(232,211,163,0.16)"
                  strokeWidth="0.45"
                />
                <circle cx="46" cy="44" r="18" stroke="rgba(201,165,104,0.15)" strokeWidth="0.4" />
              </svg>
              {featured.map((proj, i) => (
                <Link
                  key={proj.id}
                  to={`/development/${proj.slug}`}
                  style={{ left: `${proj.mapX}%`, top: `${proj.mapY}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  title={proj.title[lang]}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E8D3A3] bg-[#071321] text-[10px] font-semibold text-[#E87924] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#E87924] group-hover:text-[#071321]">
                    0{i + 1}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#9DA9B8]">
              {t('development.approxNote')}
            </p>
          </div>

          {/* 4 Featured Documented Records */}
          <div className="divide-y divide-[#142235]/12 border-t border-b border-[#142235]/12 lg:col-span-7">
            {featured.map((proj, i) => {
              const status = STATUS_META[proj.status];
              return (
                <Link
                  key={proj.id}
                  to={`/development/${proj.slug}`}
                  className="group flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-[#F3EFE7]/70 sm:flex-row sm:items-center sm:px-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[11px] font-semibold text-[#7A5C28] tabular-nums">
                        0{i + 1}
                      </span>
                      <span
                        className={`inline-block border px-2 py-0.5 text-[11px] font-medium ${status.toneClass}`}
                      >
                        {status.label[lang]}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#142235] group-hover:text-[#B94F12]">
                      {proj.title[lang]}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#4b5a6b]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7A5C28]" />
                      <span>{proj.locality[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{proj.lastVerifiedDate}</span>
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#7A5C28] transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
