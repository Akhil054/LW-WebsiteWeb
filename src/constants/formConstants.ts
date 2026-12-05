export const FORM_LABELS = {
  FULL_NAME: 'Full name',
  EMAIL: 'Email address',
  BUSINESS_EMAIL: 'Business email',
  PHONE: 'Contact number',
  COUNTRY_CODE: 'Country code',
  COMPANY: 'Company name',
  INTEREST: 'Product or service of interest',
  INTEREST_PLACEHOLDER: 'Select a product or service',
  ENQUIRY_TYPE: 'Enquiry type',
  ENQUIRY_TYPE_PLACEHOLDER: 'Select an enquiry type',
  PREFERRED_DATE: 'Preferred demo date',
  SUBJECT: 'Subject',
  MESSAGE: 'Message',
  BUSINESS_REQUIREMENTS: 'Business requirements',
  ADDITIONAL_COMMENTS: 'Additional comments',
  CONSENT_PREFIX: 'I agree to the',
  CONSENT_LINK: 'Privacy Policy',
  CONSENT_SUFFIX: 'and consent to Lead Wisdom Solutions contacting me about my enquiry.',
  RESUME: 'Resume',
  FILE_CHOOSE: 'Choose a file',
  FILE_REMOVE: 'Remove',
  fileRemoveAria: (name: string) => `Remove ${name}`,
  SPAM_TRAP: 'Leave this field empty',
  OPTIONAL: '(optional)',
  REQUIRED_MARK: '*',
} as const;

export const FORM_HINTS = {
  PHONE: 'Numbers only, without the country code.',
  BUSINESS_EMAIL: 'We will send the meeting invite here.',
  BUSINESS_REQUIREMENTS:
    'What should the demo cover? For example, your goals or current challenges.',
  PREFERRED_DATE: 'Choose any date in the next 12 months.',
  CONTACT_MESSAGE: 'Tell us what you need — at least 10 characters.',
  RESUME: 'PDF, DOC or DOCX, up to 5 MB.',
  fileSelected: (name: string, size: string) => `${name} (${size})`,
  counter: (count: number, max: number) => `${count} of ${max} characters`,
} as const;

export const FORM_ACTIONS = {
  DEMO_SUBMIT: 'Request my demo',
  CONTACT_SUBMIT: 'Send message',
  APPLICATION_SUBMIT: 'Submit application',
  SUBMITTING: 'Sending…',
} as const;

export const FORM_MESSAGES = {
  NETWORK_ERROR:
    'We couldn’t reach our server. Please check your connection and try again — your details are still here.',
  RATE_LIMITED:
    'You’ve sent several requests in a short time. Please wait a minute and try again — your details are still here.',
  SERVER_ERROR:
    'Something went wrong on our side. Please try again in a moment — your details are still here.',
  UNKNOWN_ERROR: 'We couldn’t send your request. Please try again.',
  FALLBACK_CONTACT: 'You can also email us at',
  DEMO_SUCCESS_TITLE: 'Thank you — your demo request is in',
  DEMO_SUCCESS_BODY: 'Our team will contact you shortly to confirm a time.',
  DEMO_DUPLICATE_TITLE: 'We already have your request',
  DEMO_DUPLICATE_BODY:
    'You asked about this in the last 24 hours, so we haven’t created a new request. Our team will contact you shortly.',
  CONTACT_SUCCESS_TITLE: 'Thank you — we’ve received your message',
  CONTACT_SUCCESS_BODY: 'The right person on our team will get back to you soon.',
  APPLICATION_SUCCESS_TITLE: 'Thank you — your application is in',
  APPLICATION_SUCCESS_BODY:
    'Our hiring team will review your resume and contact you if there is a match.',
  REFERENCE_LABEL: 'Your reference number',
  REFERENCE_HINT: 'Please quote this reference if you contact us about this request.',
} as const;
