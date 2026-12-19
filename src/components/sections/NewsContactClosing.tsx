import React, { useState } from 'react';
import { ArrowRight, ArrowUp, CheckCircle2, Clock, Info, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ARCHIVE_STORIES } from '../../data/content';
import { getPhoto, type PhotoRecord } from '../../data/photos';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../utils/contactValidation';
import { BJPBrandMark, LanguageSwitcher, SectionHeader } from '../ui/EditorialPrimitives';
import { FocalImage } from '../ui/FocalImage';
import { PWAInstallButton } from '../pwa/PWAControls';

export const NewsSection: React.FC<{ onOpenPhoto: (p: PhotoRecord) => void }> = ({
  onOpenPhoto,
}) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const [lead, ...rest] = ARCHIVE_STORIES;

  return (
    <section id="news" className="bg-[#FAF7F0] text-[#142235]">
      <div aria-hidden="true" className="transition-navy-to-ivory h-14 w-full md:h-20" />
      <div className="editorial-container section-pad">
        <SectionHeader
          index={t('news.index')}
          eyebrow={t('news.eyebrow')}
          heading={t('news.heading')}
          sub={t('news.sub')}
          tone="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Lead Editorial Story */}
          <article className="lg:col-span-7">
            <FocalImage
              photo={getPhoto(lead.photoId)}
              lang={lang}
              aspectClass="aspect-[16/10]"
              onClick={() => onOpenPhoto(getPhoto(lead.photoId))}
            />
            <div className="mt-5 flex items-center gap-2 text-xs text-[#7A5C28]">
              <span>{lead.category[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{lead.label[lang]}</span>
            </div>
            <h3 className="type-secondary mt-2 text-[#142235]">{lead.title[lang]}</h3>
            <p className="type-body mt-3 text-[#445364]">{lead.summary[lang]}</p>
            <Link
              to={`/news/${lead.slug}`}
              className="group mt-5 inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#142235] underline decoration-[#E87924] decoration-2 underline-offset-4 hover:text-[#B94F12]"
            >
              <span>{t('news.readMore')}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </article>

          {/* Secondary Records List */}
          <div className="divide-y divide-[#142235]/12 lg:col-span-5">
            {rest.map((story) => (
              <article key={story.slug} className="grid grid-cols-12 gap-4 py-6 first:pt-0">
                <div className="col-span-4">
                  <FocalImage
                    photo={getPhoto(story.photoId)}
                    lang={lang}
                    aspectClass="aspect-[4/3]"
                    onClick={() => onOpenPhoto(getPhoto(story.photoId))}
                  />
                </div>
                <div className="col-span-8 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-medium text-[#7A5C28]">
                      {story.category[lang]} · {story.label[lang]}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#142235]">
                      <Link to={`/news/${story.slug}`} className="hover:text-[#B94F12]">
                        {story.title[lang]}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    to={`/news/${story.slug}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#142235] hover:text-[#B94F12]"
                  >
                    <span>{t('news.readMore')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const EMPTY_FORM: ContactFormValues = {
  fullName: '',
  mobile: '',
  locality: '',
  category: 'civic',
  subject: '',
  description: '',
  consent: false,
};

export const ContactSection: React.FC<{ onOpenPhoto: (p: PhotoRecord) => void }> = ({
  onOpenPhoto,
}) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [previewOk, setPreviewOk] = useState(false);

  const portrait = getPhoto('06');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setPreviewOk(Object.keys(nextErrors).length === 0);
  };

  return (
    <section id="contact" className="bg-[#F3EFE7] text-[#142235] section-pad">
      <div className="editorial-container">
        <SectionHeader
          index={t('contact.index')}
          eyebrow={t('contact.eyebrow')}
          heading={t('contact.heading')}
          sub={t('contact.sub')}
          tone="light"
        />

        <div className="mt-8 flex items-start gap-3 border border-[#C9A568]/50 bg-[#FAF7F0] p-4 text-xs leading-relaxed text-[#445364]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B94F12]" aria-hidden="true" />
          <span>{t('contact.demoBanner')}</span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Portrait & Office Details */}
          <div className="lg:col-span-5">
            <FocalImage
              photo={portrait}
              lang={lang}
              aspectClass="aspect-square"
              className="border border-[#C9A568]/35"
              onClick={() => onOpenPhoto(portrait)}
            />
            <div className="mt-6 space-y-3 border-t border-[#142235]/12 pt-5 text-sm text-[#445364]">
              <p className="eyebrow-label text-[#7A5C28]">{t('contact.officeLabel')}</p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C28]" />
                <span>{t('contact.addressValue')}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C28]" />
                <span>{t('contact.hoursValue')}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C28]" />
                <span>
                  <a
                    href="tel:+919225147335"
                    className="font-semibold text-[#142235] underline decoration-[#C9A568] underline-offset-4 hover:text-[#B94F12]"
                  >
                    +91 92251 47335
                  </a>{' '}
                  <span className="text-xs text-[#586472]">
                    (
                    <a
                      href="https://palghar.gov.in/en/peoples-representative/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#142235]"
                    >
                      Palghar Govt. Listing
                    </a>
                    )
                  </span>
                </span>
              </p>
            </div>
          </div>

          {/* Accessible Validated Enquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-[#142235]/12 bg-[#FCFBF8] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-name" className="block text-xs font-semibold text-[#142235]">
                  {t('contact.form.fullName')}
                </label>
                <input
                  id="cf-name"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                  aria-invalid={!!errors.fullName}
                  className="mt-1.5 min-h-[44px] w-full border border-[#142235]/20 bg-white px-3.5 text-sm text-[#142235] focus:border-[#E87924] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#B94F12]">
                    {t(`contact.form.errors.${errors.fullName}`)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cf-mobile" className="block text-xs font-semibold text-[#142235]">
                  {t('contact.form.mobile')}
                </label>
                <input
                  id="cf-mobile"
                  type="tel"
                  inputMode="numeric"
                  value={values.mobile}
                  onChange={(e) => setValues({ ...values, mobile: e.target.value })}
                  aria-invalid={!!errors.mobile}
                  className="mt-1.5 min-h-[44px] w-full border border-[#142235]/20 bg-white px-3.5 text-sm text-[#142235] focus:border-[#E87924] focus:outline-none"
                />
                {errors.mobile && (
                  <p className="mt-1 text-xs text-[#B94F12]">
                    {t(`contact.form.errors.${errors.mobile}`)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cf-locality" className="block text-xs font-semibold text-[#142235]">
                  {t('contact.form.locality')}
                </label>
                <input
                  id="cf-locality"
                  type="text"
                  value={values.locality}
                  onChange={(e) => setValues({ ...values, locality: e.target.value })}
                  aria-invalid={!!errors.locality}
                  className="mt-1.5 min-h-[44px] w-full border border-[#142235]/20 bg-white px-3.5 text-sm text-[#142235] focus:border-[#E87924] focus:outline-none"
                />
                {errors.locality && (
                  <p className="mt-1 text-xs text-[#B94F12]">
                    {t(`contact.form.errors.${errors.locality}`)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cf-cat" className="block text-xs font-semibold text-[#142235]">
                  {t('contact.form.category')}
                </label>
                <select
                  id="cf-cat"
                  value={values.category}
                  onChange={(e) => setValues({ ...values, category: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full border border-[#142235]/20 bg-white px-3.5 text-sm text-[#142235] focus:border-[#E87924] focus:outline-none"
                >
                  <option value="civic">{t('contact.form.categories.civic')}</option>
                  <option value="transport">{t('contact.form.categories.transport')}</option>
                  <option value="health">{t('contact.form.categories.health')}</option>
                  <option value="appointment">{t('contact.form.categories.appointment')}</option>
                  <option value="other">{t('contact.form.categories.other')}</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="cf-subject" className="block text-xs font-semibold text-[#142235]">
                {t('contact.form.subject')}
              </label>
              <input
                id="cf-subject"
                type="text"
                value={values.subject}
                onChange={(e) => setValues({ ...values, subject: e.target.value })}
                aria-invalid={!!errors.subject}
                className="mt-1.5 min-h-[44px] w-full border border-[#142235]/20 bg-white px-3.5 text-sm text-[#142235] focus:border-[#E87924] focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-[#B94F12]">
                  {t(`contact.form.errors.${errors.subject}`)}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="cf-desc" className="block text-xs font-semibold text-[#142235]">
                {t('contact.form.description')}
              </label>
              <textarea
                id="cf-desc"
                rows={4}
                value={values.description}
                onChange={(e) => setValues({ ...values, description: e.target.value })}
                aria-invalid={!!errors.description}
                className="mt-1.5 w-full border border-[#142235]/20 bg-white p-3.5 text-sm text-[#142235] focus:border-[#E87924] focus:outline-none"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-[#B94F12]">
                  {t(`contact.form.errors.${errors.description}`)}
                </p>
              )}
            </div>

            <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-[#445364]">
              <input
                type="checkbox"
                checked={values.consent}
                onChange={(e) => setValues({ ...values, consent: e.target.checked })}
                className="mt-0.5 h-4 w-4 accent-[#E87924]"
              />
              <span>{t('contact.form.consent')}</span>
            </label>
            {errors.consent && (
              <p className="mt-1 text-xs text-[#B94F12]">
                {t(`contact.form.errors.${errors.consent}`)}
              </p>
            )}

            {previewOk && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 border border-[#174936]/40 bg-[#174936]/10 p-4 text-xs text-[#142235]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#174936]" />
                <div>
                  <p className="font-semibold text-[#174936]">
                    {t('contact.form.previewTitle')}
                  </p>
                  <p className="mt-1 leading-relaxed text-[#445364]">
                    {t('contact.form.previewBody')}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                className="min-h-[46px] bg-[#142235] px-6 py-3 text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#0B1C30]"
              >
                {t('contact.form.submit')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setValues(EMPTY_FORM);
                  setErrors({});
                  setPreviewOk(false);
                }}
                className="min-h-[46px] border border-[#142235]/20 px-5 py-3 text-sm font-medium text-[#142235] hover:border-[#142235]"
              >
                {t('contact.form.reset')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export const ClosingSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const closing = getPhoto('48');

  return (
    <section className="relative overflow-hidden bg-[#050A10] text-[#FAF7F0]">
      <div aria-hidden="true" className="transition-ivory-to-navy h-16 w-full md:h-24" />
      <div className="editorial-container section-pad grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="mx-auto w-full max-w-[360px] lg:col-span-5">
          <div className="overflow-hidden rounded-t-[999px] border border-[#C9A568]/35 p-2">
            <img
              src={closing.src}
              alt={closing.alt[lang]}
              loading="lazy"
              style={{ objectPosition: closing.desktopFocal }}
              className="aspect-[3/4] w-full rounded-t-[999px] object-cover"
            />
          </div>
        </div>

        <div className="text-center lg:col-span-7 lg:text-left">
          <p className="eyebrow-label text-[#E8D3A3]">{t('closing.eyebrow')}</p>
          <h2 className="type-hero mt-3 text-[#FAF7F0]">{t('closing.heading')}</h2>
          <p className="mt-2 font-display text-2xl text-[#C9A568]">{t('closing.sub')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center bg-[#E87924] px-6 py-3 text-sm font-semibold text-[#071321] hover:bg-[#f08b3b]"
            >
              {t('closing.contactCta')}
            </Link>
            <Link
              to="/gallery"
              className="inline-flex min-h-[46px] items-center border border-[#C9A568]/45 px-6 py-3 text-sm font-medium text-[#FAF7F0] hover:border-[#E8D3A3]"
            >
              {t('closing.galleryCta')}
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-[46px] items-center gap-2 border border-white/15 px-5 py-3 text-sm text-[#CBD5E1] hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
              <span>{t('nav.backToTop')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="relative border-t border-[#C9A568]/20 bg-[#050A10] pb-24 pt-14 text-[#CBD5E1] lg:pb-12">
      {/* Subtle Maharashtra Fort Skyline Graphic */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        className="pointer-events-none mx-auto mb-8 w-full max-w-[1440px] opacity-[0.14]"
        fill="none"
        preserveAspectRatio="xMidYMax meet"
      >
        <path
          d="M0 110 L180 110 L180 86 L210 86 L210 68 L235 68 L235 86 L265 86 L265 110 L520 110 C550 65 620 50 670 30 C720 50 790 65 820 110 L1080 110 L1080 78 L1130 78 L1130 56 L1160 56 L1160 78 L1210 78 L1210 110 L1440 110"
          stroke="#C9A568"
          strokeWidth="1.2"
        />
      </svg>

      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BJPBrandMark size="md" />
              <div>
                <p className="font-display text-2xl font-semibold text-[#FAF7F0]">
                  {t('brand.name')}
                </p>
                <p className="text-xs text-[#9DA9B8]">
                  {t('brand.title')} · {t('brand.constituency')}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#9DA9B8]">
              {t('footer.disclaimer')}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <LanguageSwitcher />
              <PWAInstallButton variant="footer" />
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow-label text-[#E8D3A3]">{t('footer.quickLinks')}</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-[#E8D3A3]">{t('nav.home')}</Link></li>
              <li><Link to="/biography" className="hover:text-[#E8D3A3]">{t('nav.biography')}</Link></li>
              <li><Link to="/journey" className="hover:text-[#E8D3A3]">{t('nav.journey')}</Link></li>
              <li><Link to="/development" className="hover:text-[#E8D3A3]">{t('nav.development')}</Link></li>
              <li><Link to="/assembly" className="hover:text-[#E8D3A3]">{t('nav.assembly')}</Link></li>
              <li><Link to="/public-records" className="hover:text-[#E8D3A3]">{t('nav.publicRecords')}</Link></li>
              <li><Link to="/news" className="hover:text-[#E8D3A3]">{t('nav.newsroom')}</Link></li>
              <li><Link to="/community" className="hover:text-[#E8D3A3]">{t('nav.community')}</Link></li>
              <li><Link to="/gallery" className="hover:text-[#E8D3A3]">{t('nav.gallery')}</Link></li>
              <li><Link to="/contact" className="hover:text-[#E8D3A3]">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow-label text-[#E8D3A3]">{t('footer.legal')}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/privacy" className="hover:text-[#E8D3A3]">{t('footer.privacy')}</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#E8D3A3]">{t('footer.disclaimerLink')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="gold-rule mt-10" />
        <p className="mt-6 text-center text-xs text-[#9DA9B8] md:text-left">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
};
