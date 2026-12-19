import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm, isContactFormValid } from './contactValidation';

test('rejects empty or invalid form submission', () => {
  const errors = validateContactForm({
    fullName: 'A',
    mobile: '12345',
    locality: '',
    category: '',
    subject: 'Hi',
    description: 'Short',
    consent: false,
  });
  assert.ok(errors.fullName);
  assert.ok(errors.mobile);
  assert.ok(errors.locality);
  assert.ok(errors.category);
  assert.ok(errors.subject);
  assert.ok(errors.description);
  assert.ok(errors.consent);
  assert.equal(
    isContactFormValid({
      fullName: 'A',
      mobile: '12345',
      locality: '',
      category: '',
      subject: 'Hi',
      description: 'Short',
      consent: false,
    }),
    false,
  );
});

test('accepts valid enquiry details', () => {
  const valid = {
    fullName: 'Ramesh Patil',
    mobile: '9876543210',
    locality: 'Nalasopara West',
    category: 'civic',
    subject: 'Streetlight repair',
    description: 'Requesting inspection of the streetlight near station road.',
    consent: true,
  };
  assert.deepEqual(validateContactForm(valid), {});
  assert.equal(isContactFormValid(valid), true);
});
