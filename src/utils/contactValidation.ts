export interface ContactFormValues {
  fullName: string;
  mobile: string;
  locality: string;
  category: string;
  subject: string;
  description: string;
  consent: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'required_name';
  }

  const digits = values.mobile.replace(/\D/g, '');
  if (digits.length !== 10 || !/^[6-9]/.test(digits)) {
    errors.mobile = 'invalid_mobile';
  }

  if (!values.locality.trim() || values.locality.trim().length < 2) {
    errors.locality = 'required_locality';
  }

  if (!values.category.trim()) {
    errors.category = 'required_category';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'required_subject';
  }

  if (!values.description.trim() || values.description.trim().length < 10) {
    errors.description = 'required_description';
  }

  if (!values.consent) {
    errors.consent = 'required_consent';
  }

  return errors;
}

export function isContactFormValid(values: ContactFormValues): boolean {
  return Object.keys(validateContactForm(values)).length === 0;
}
