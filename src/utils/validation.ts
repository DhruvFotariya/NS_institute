export const BATCH_PREFERENCES = [
  'Morning (9:00 AM - 12:00 PM)',
  'Afternoon (1:30 PM - 4:30 PM)',
  'Evening (5:30 PM - 8:00 PM)',
  'Weekend Intensive',
] as const;

export type BatchPreference = (typeof BATCH_PREFERENCES)[number];

export const INQUIRY_TOPICS = [
  'Course Counseling',
  'Admissions & Fees',
  'Corporate / Group Training',
  'Campus Visit',
  'General Inquiry',
] as const;

export type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

export const VALIDATION_LIMITS = {
  idMin: 2,
  idMax: 64,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  fullNameMin: 2,
  fullNameMax: 100,
  emailMin: 5,
  emailMax: 120,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phoneMin: 7,
  phoneMax: 20,
  phonePattern: /^[0-9+\-\s()]{7,20}$/,
  educationMin: 2,
  educationMax: 80,
  goalsMax: 600,
  messageMin: 5,
  messageMax: 1000,
  svgTitleMin: 2,
  svgTitleMax: 100,
  svgPromptMax: 400,
} as const;

export interface AdmissionFormInput {
  fullName: string;
  email: string;
  phone: string;
  courseId: string;
  courseTitle: string;
  batchPreference: string;
  educationLevel: string;
  goals: string;
}

export interface InquiryFormInput {
  senderName: string;
  senderEmail: string;
  phone: string;
  topic: string;
  message: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function validateAdmissionInput(input: AdmissionFormInput): {
  valid: boolean;
  errors: FieldErrors<AdmissionFormInput>;
  sanitized: AdmissionFormInput;
} {
  const sanitized: AdmissionFormInput = {
    fullName: input.fullName.trim().slice(0, VALIDATION_LIMITS.fullNameMax),
    email: input.email.trim().slice(0, VALIDATION_LIMITS.emailMax),
    phone: input.phone.trim().slice(0, VALIDATION_LIMITS.phoneMax),
    courseId: input.courseId.trim().slice(0, VALIDATION_LIMITS.idMax),
    courseTitle: input.courseTitle.trim().slice(0, 140),
    batchPreference: input.batchPreference.trim(),
    educationLevel: input.educationLevel.trim().slice(0, VALIDATION_LIMITS.educationMax),
    goals: input.goals.trim().slice(0, VALIDATION_LIMITS.goalsMax),
  };

  const errors: FieldErrors<AdmissionFormInput> = {};

  if (sanitized.fullName.length < VALIDATION_LIMITS.fullNameMin) {
    errors.fullName = 'Enter your full name (at least 2 characters).';
  }
  if (
    sanitized.email.length < VALIDATION_LIMITS.emailMin ||
    !VALIDATION_LIMITS.emailPattern.test(sanitized.email)
  ) {
    errors.email = 'Enter a valid email address.';
  }
  if (
    sanitized.phone.length < VALIDATION_LIMITS.phoneMin ||
    !VALIDATION_LIMITS.phonePattern.test(sanitized.phone)
  ) {
    errors.phone = 'Enter a valid phone number (7 to 20 digits/characters).';
  }
  if (
    sanitized.courseId.length < VALIDATION_LIMITS.idMin ||
    !VALIDATION_LIMITS.idPattern.test(sanitized.courseId) ||
    sanitized.courseTitle.length < 2
  ) {
    errors.courseId = 'Please select a valid course.';
  }
  if (!(BATCH_PREFERENCES as readonly string[]).includes(sanitized.batchPreference)) {
    errors.batchPreference = 'Please choose a batch schedule preference.';
  }
  if (sanitized.educationLevel.length < VALIDATION_LIMITS.educationMin) {
    errors.educationLevel = 'Enter your highest qualification or current level.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function validateInquiryInput(input: InquiryFormInput): {
  valid: boolean;
  errors: FieldErrors<InquiryFormInput>;
  sanitized: InquiryFormInput;
} {
  const sanitized: InquiryFormInput = {
    senderName: input.senderName.trim().slice(0, VALIDATION_LIMITS.fullNameMax),
    senderEmail: input.senderEmail.trim().slice(0, VALIDATION_LIMITS.emailMax),
    phone: input.phone.trim().slice(0, VALIDATION_LIMITS.phoneMax),
    topic: input.topic.trim(),
    message: input.message.trim().slice(0, VALIDATION_LIMITS.messageMax),
  };

  const errors: FieldErrors<InquiryFormInput> = {};

  if (sanitized.senderName.length < VALIDATION_LIMITS.fullNameMin) {
    errors.senderName = 'Enter your name (at least 2 characters).';
  }
  if (
    sanitized.senderEmail.length < VALIDATION_LIMITS.emailMin ||
    !VALIDATION_LIMITS.emailPattern.test(sanitized.senderEmail)
  ) {
    errors.senderEmail = 'Enter a valid email address.';
  }
  if (
    sanitized.phone.length < VALIDATION_LIMITS.phoneMin ||
    !VALIDATION_LIMITS.phonePattern.test(sanitized.phone)
  ) {
    errors.phone = 'Enter a valid contact phone number.';
  }
  if (!(INQUIRY_TOPICS as readonly string[]).includes(sanitized.topic)) {
    errors.topic = 'Select an inquiry topic.';
  }
  if (sanitized.message.length < VALIDATION_LIMITS.messageMin) {
    errors.message = 'Please enter a brief message (at least 5 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function generateSafeDocId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 16) || 'rec';
  const timePart = Date.now().toString(36);
  const randPart = Math.random().toString(36).slice(2, 8);
  return `${cleanPrefix}_${timePart}_${randPart}`.slice(0, 64);
}
