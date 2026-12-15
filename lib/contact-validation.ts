export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
  sanitized: ContactPayload;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(input: Partial<ContactPayload>): ContactValidationResult {
  const sanitized: ContactPayload = {
    name: typeof input.name === 'string' ? input.name.trim() : '',
    email: typeof input.email === 'string' ? input.email.trim() : '',
    subject: typeof input.subject === 'string' ? input.subject.trim() : '',
    message: typeof input.message === 'string' ? input.message.trim() : '',
  };

  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  if (sanitized.name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (sanitized.subject.length < 3) {
    errors.subject = 'Please specify a short subject or role context.';
  }

  if (sanitized.message.length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
