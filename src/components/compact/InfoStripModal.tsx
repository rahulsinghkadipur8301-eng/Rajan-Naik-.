import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X } from 'lucide-react';
import type { CompactLang } from '../../data/compactManifest';
import type { CompactDictionary } from '../../data/compactTranslations';
import { DEVELOPMENT_PROJECTS, STATUS_META, type DevelopmentProject } from '../../data/projects';
import { JOURNEY_CHAPTERS } from '../../data/journey';
import { HOME_STATS, RAJAN_NAIK_PROFILE } from '../../data/profile';
import type { InfoStripTopic } from './EditorialSection';

interface InfoStripModalProps {
  topic: InfoStripTopic | null;
  lang: CompactLang;
  t: CompactDictionary;
  onClose: () => void;
}

const projectById = new Map(DEVELOPMENT_PROJECTS.map((p) => [p.id, p]));

export const InfoStripModal: React.FC<InfoStripModalProps> = ({
  topic,
  lang,
  t,
  onClose,
}) => {
  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [topic, onClose]);

  if (!topic || typeof document === 'undefined') return null;

  let heading = '';
  let projects: DevelopmentProject[] = [];

  if (topic.kind === 'project') {
    if (topic.key === 'achhole') {
      heading = t.section02Strip.achhole;
      const p = projectById.get('achhole-multispeciality-hospital');
      if (p) projects = [p];
    } else if (topic.key === 'flyovers') {
      heading = t.section02Strip.flyovers;
      projects = [
        'virat-nagar-flyover',
        'oswal-nagari-flyover',
        'alkapuri-flyover',
        'umelman-flyover',
      ]
        .map((id) => projectById.get(id))
        .filter((p): p is DevelopmentProject => Boolean(p));
    } else {
      heading = t.section02Strip.dp;
      const p = projectById.get('vasai-virar-development-plan');
      if (p) projects = [p];
    }
  } else {
    if (topic.key === 'meetings') heading = t.infoModal.meetingsTitle;
    else if (topic.key === 'workshops') heading = t.infoModal.workshopsTitle;
    else heading = t.infoModal.pressTitle;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[185] flex items-center justify-center bg-[#0B1C17]/48 p-4 backdrop-blur-[9px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-strip-title"
      data-testid="info-strip-modal"
    >
      <div
        className="rn-modal-in relative flex max-h-[82dvh] w-full max-w-[540px] flex-col overflow-hidden rounded-[20px] border border-[#AD813D]/26 bg-[#FAF9F6] text-[#142F26] shadow-[0_26px_64px_rgba(0,0,0,0.34)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#AD813D]/22 bg-white px-5 py-4">
          <h2 id="info-strip-title" className="rn-display rn-deva-safe text-[20px] font-semibold md:text-[23px]">
            {heading}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.infoModal.close}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#142F26]/12 bg-[#FAF9F6] text-[#142F26] hover:bg-[#EFECE4]"
          >
            <X className="h-4 w-4" strokeWidth={1.9} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {topic.kind === 'project' ? (
            <div className="space-y-4">
              {projects.map((p) => {
                const statusLabel = STATUS_META[p.status]?.label[lang] ?? p.status;
                const firstSource = p.sources.find((s) => Boolean(s.url));
                return (
                  <article
                    key={p.id}
                    className="rounded-xl border border-[#AD813D]/22 bg-white p-4 shadow-[0_4px_14px_rgba(20,47,38,0.05)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="rn-display text-[16.5px] font-semibold text-[#142F26]">
                        {p.title[lang]}
                      </h3>
                      <span className="rounded-full border border-[#104D3E]/25 bg-[#104D3E]/6 px-2.5 py-0.5 text-[11px] font-medium text-[#104D3E]">
                        {statusLabel}
                      </span>
                    </div>
                    <p className="rn-body mt-2 text-[13.5px] text-[#36473F]">
                      {p.description[lang]}
                    </p>
                    <dl className="mt-3 grid grid-cols-1 gap-1.5 border-t border-[#AD813D]/18 pt-2.5 text-[12px] text-[#36473F] sm:grid-cols-2">
                      <div>
                        <dt className="font-semibold text-[#142F26]">{t.infoModal.localityLabel}</dt>
                        <dd>{p.locality[lang]}</dd>
                      </div>
                      {p.responsibleAgency && (
                        <div>
                          <dt className="font-semibold text-[#142F26]">{t.infoModal.agencyLabel}</dt>
                          <dd>{p.responsibleAgency[lang]}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="font-semibold text-[#142F26]">{t.infoModal.lastVerifiedLabel}</dt>
                        <dd className="tabular-nums">{p.lastVerifiedDate}</dd>
                      </div>
                      {firstSource?.url && (
                        <div className="flex items-end">
                          <a
                            href={firstSource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#A94D1C] underline-offset-4 hover:underline"
                          >
                            <span>{t.infoModal.sourceLink}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      )}
                    </dl>
                  </article>
                );
              })}
              <p className="rn-body text-[11.5px] text-[#36473F]/80">{t.infoModal.verifiedNote}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="rn-body text-[13.5px] text-[#36473F]">
                {topic.key === 'meetings'
                  ? t.infoModal.meetingsIntro
                  : topic.key === 'workshops'
                    ? t.infoModal.workshopsIntro
                    : t.infoModal.pressIntro}
              </p>

              <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-[#AD813D]/22 bg-white p-3.5">
                {HOME_STATS.map((st) => (
                  <div key={st.index}>
                    <p className="text-[16px] font-semibold tabular-nums text-[#104D3E]">
                      {st.display}
                    </p>
                    <p className="rn-body text-[11.5px] text-[#36473F]">{st.label[lang]}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                {JOURNEY_CHAPTERS.slice(0, 6).map((ch) => (
                  <div
                    key={ch.id}
                    className="rounded-lg border border-[#AD813D]/18 bg-white px-3.5 py-2.5"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-[11.5px] font-semibold tabular-nums text-[#DF621D]">
                        {ch.dateLabel[lang]}
                      </span>
                      <span className="rn-body text-[13.5px] font-semibold text-[#142F26]">
                        {ch.title[lang]}
                      </span>
                    </div>
                    <p className="rn-body mt-0.5 text-[12.5px] text-[#36473F]">
                      {ch.description[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <p className="rn-body text-[12px] text-[#36473F]">
                {t.infoModal.officePhoneLabel}:{' '}
                <a
                  href={`tel:${RAJAN_NAIK_PROFILE.publicPhone}`}
                  className="font-semibold tabular-nums text-[#104D3E] underline-offset-4 hover:underline"
                >
                  {RAJAN_NAIK_PROFILE.publicPhone}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
