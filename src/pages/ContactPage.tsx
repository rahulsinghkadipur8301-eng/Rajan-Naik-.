import React, { useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { RAJAN_NAIK_PROFILE } from '../data/profile';
import { SITE_COPY, getSiteLang } from '../data/siteCopy';
import { SocialLinks } from '../components/ui/EditorialPrimitives';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contactValidation';

const INITIAL: ContactFormValues = {
  fullName: '',
  mobile: '',
  locality: '',
  category: 'civic',
  subject: '',
  description: '',
  consent: false,
};

const ERROR_TEXT: Record<string, string> = {
  required_name: 'Please enter your full name (at least 2 characters).',
  invalid_mobile: 'Please enter a valid 10-digit Indian mobile number.',
  required_locality: 'Please enter your locality or area in Nalasopara.',
  required_category: 'Please select an enquiry category.',
  required_subject: 'Please enter a short subject (at least 3 characters).',
  required_description: 'Please describe your issue or message (at least 10 characters).',
  required_consent: 'Please acknowledge that this preview form does not send live submissions.',
};

export const ContactPage: React.FC = () => {
  const { i18n } = useTranslation();
  const copy = SITE_COPY[getSiteLang(i18n.language)];
  const [values, setValues] = useState<ContactFormValues>(INITIAL);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [previewOk, setPreviewOk] = useState(false);

  const formattedPhone = `+91 ${RAJAN_NAIK_PROFILE.publicPhone.slice(0, 5)} ${RAJAN_NAIK_PROFILE.publicPhone.slice(5)}`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreviewOk(false);
      return;
    }
    setErrors({});
    setPreviewOk(true);
  };

  return (
    <div className="min-h-[100svh] pb-24 pt-[76px] lg:pb-16 lg:pt-[96px]">
      <div className="editorial-container">
        <div className="reading-surface p-5 sm:p-8 lg:p-10">
          <h1 className="type-h1 text-[#192723]" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
            {copy.contactHeading}
          </h1>
          <p className="type-body mt-1.5 max-w-2xl text-[#485951]">{copy.contactIntro}</p>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Verified Direct Office Contact + Social */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-[12px] border border-[#E9E5DC] bg-[#FCFBF8] p-5">
                <p className="text-[14px] font-bold text-[#192723]">{copy.officeLabel}</p>
                <p className="mt-3 flex items-start gap-2.5 text-[14px] text-[#485951]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#AF8647]" aria-hidden="true" />
                  <span>{copy.addressPending}</span>
                </p>
                <div className="mt-4">
                  <a
                    href={`tel:+91${RAJAN_NAIK_PROFILE.publicPhone}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#126343] px-4 py-2 text-[15px] font-semibold text-white transition-colors hover:bg-[#0D4B33]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span className="tabular-nums">{formattedPhone}</span>
                  </a>
                  <p className="mt-2 text-[12px] text-[#485951]">
                    {copy.officialPhoneLabel}:{' '}
                    <a
                      href={RAJAN_NAIK_PROFILE.publicPhoneSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#126343] underline"
                    >
                      <span>{copy.phoneSourceLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </p>
                </div>
                <p className="mt-3 text-[13px] text-[#485951]">{copy.hoursPending}</p>

                <div className="mt-5 border-t border-[#E9E5DC] pt-4">
                  <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#485951]">
                    {copy.followOnline}
                  </p>
                  <SocialLinks />
                </div>
              </div>
            </div>

            {/* Right: Preview Form (honestly labelled) */}
            <form onSubmit={onSubmit} noValidate className="space-y-4 lg:col-span-7">
              <div className="rounded-[10px] border border-[#AF8647]/40 bg-[#FCFBF8] px-4 py-3 text-[13px] text-[#485951]">
                Preview mode — backend form delivery is not connected. Please use the verified phone number above for direct office contact.
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-semibold text-[#192723]">Full Name</span>
                  <input
                    type="text"
                    value={values.fullName}
                    onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[#E9E5DC] bg-white px-3 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
                  />
                  {errors.fullName && (
                    <span className="mt-1 block text-[12px] text-[#A83B07]">
                      {ERROR_TEXT[errors.fullName] ?? errors.fullName}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="text-[13px] font-semibold text-[#192723]">Mobile (10 digits)</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={values.mobile}
                    onChange={(e) => setValues({ ...values, mobile: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[#E9E5DC] bg-white px-3 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
                  />
                  {errors.mobile && (
                    <span className="mt-1 block text-[12px] text-[#A83B07]">
                      {ERROR_TEXT[errors.mobile] ?? errors.mobile}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-semibold text-[#192723]">Locality / Area</span>
                  <input
                    type="text"
                    value={values.locality}
                    onChange={(e) => setValues({ ...values, locality: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[#E9E5DC] bg-white px-3 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
                  />
                  {errors.locality && (
                    <span className="mt-1 block text-[12px] text-[#A83B07]">
                      {ERROR_TEXT[errors.locality] ?? errors.locality}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="text-[13px] font-semibold text-[#192723]">Category</span>
                  <select
                    value={values.category}
                    onChange={(e) => setValues({ ...values, category: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[#E9E5DC] bg-white px-3 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
                  >
                    <option value="civic">Civic & Infrastructure</option>
                    <option value="transport">Transportation</option>
                    <option value="health">Health & Welfare</option>
                    <option value="appointment">Office Appointment</option>
                    <option value="general">General Enquiry</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-[13px] font-semibold text-[#192723]">Subject</span>
                <input
                  type="text"
                  value={values.subject}
                  onChange={(e) => setValues({ ...values, subject: e.target.value })}
                  className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[#E9E5DC] bg-white px-3 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
                />
                {errors.subject && (
                  <span className="mt-1 block text-[12px] text-[#A83B07]">
                    {ERROR_TEXT[errors.subject] ?? errors.subject}
                  </span>
                )}
              </label>

              <label className="block">
                <span className="text-[13px] font-semibold text-[#192723]">Message</span>
                <textarea
                  rows={4}
                  value={values.description}
                  onChange={(e) => setValues({ ...values, description: e.target.value })}
                  className="mt-1 w-full rounded-[8px] border border-[#E9E5DC] bg-white p-3 text-[14px] text-[#192723] focus:border-[#A83B07] focus:outline-none"
                />
                {errors.description && (
                  <span className="mt-1 block text-[12px] text-[#A83B07]">
                    {ERROR_TEXT[errors.description] ?? errors.description}
                  </span>
                )}
              </label>

              <label className="flex items-start gap-2.5 text-[13px] text-[#485951]">
                <input
                  type="checkbox"
                  checked={values.consent}
                  onChange={(e) => setValues({ ...values, consent: e.target.checked })}
                  className="mt-1 h-4 w-4 accent-[#126343]"
                />
                <span>I understand this is a preview form and no live submission will be sent.</span>
              </label>
              {errors.consent && (
                <p className="text-[12px] text-[#A83B07]">
                  {ERROR_TEXT[errors.consent] ?? errors.consent}
                </p>
              )}

              {previewOk && (
                <div className="rounded-[10px] border border-[#126343]/30 bg-[#126343]/8 p-3 text-[14px] font-medium text-[#126343]">
                  Form validated locally in preview mode — nothing was transmitted to a server.
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="type-btn min-h-[46px] rounded-[10px] bg-[#A83B07] px-6 text-white transition-colors hover:bg-[#8B3005]"
                >
                  Validate preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setValues(INITIAL);
                    setErrors({});
                    setPreviewOk(false);
                  }}
                  className="type-btn min-h-[46px] rounded-[10px] border border-[#E9E5DC] bg-white px-5 text-[#192723] transition-colors hover:border-[#192723]"
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
