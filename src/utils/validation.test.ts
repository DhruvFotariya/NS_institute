import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BATCH_PREFERENCES,
  INQUIRY_TOPICS,
  generateSafeDocId,
  validateAdmissionInput,
  validateInquiryInput,
} from './validation';

test('validateAdmissionInput accepts a valid application', () => {
  const result = validateAdmissionInput({
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    courseId: 'office_computing',
    courseTitle: 'Practical Office Computing & Tally ERP',
    batchPreference: BATCH_PREFERENCES[0],
    educationLevel: '12th Pass / Higher Secondary',
    goals: 'Build practical accounting and spreadsheet skills for local office roles.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateAdmissionInput rejects invalid email, phone, and empty fields', () => {
  const result = validateAdmissionInput({
    fullName: 'A',
    email: 'invalid-email',
    phone: '123',
    courseId: 'bad id with spaces!',
    courseTitle: 'X',
    batchPreference: 'Midnight Shift',
    educationLevel: '',
    goals: '',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.courseId);
  assert.ok(result.errors.batchPreference);
  assert.ok(result.errors.educationLevel);
});

test('validateInquiryInput accepts valid inquiry and rejects short message', () => {
  const valid = validateInquiryInput({
    senderName: 'Meera Nair',
    senderEmail: 'meera@example.org',
    phone: '9820012345',
    topic: INQUIRY_TOPICS[0],
    message: 'I would like to visit the campus on Saturday morning.',
  });
  assert.equal(valid.valid, true);

  const invalid = validateInquiryInput({
    senderName: 'Meera Nair',
    senderEmail: 'meera@example.org',
    phone: '9820012345',
    topic: 'Unknown',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.topic);
  assert.ok(invalid.errors.message);
});

test('generateSafeDocId returns blueprint-compliant alphanumeric IDs', () => {
  const id = generateSafeDocId('adm');
  assert.ok(id.startsWith('adm_'));
  assert.ok(/^[a-zA-Z0-9_-]+$/.test(id));
  assert.ok(id.length <= 64);
});
