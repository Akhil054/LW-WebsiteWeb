export const API_ENDPOINTS = {
  DEMO_REQUESTS: '/api/v1/demo-requests',
  CONTACT_ENQUIRIES: '/api/v1/contact-enquiries',
  JOB_APPLICATIONS: '/api/v1/job-applications',
  LIST_OPEN_JOBS: '/api/v1/jobs/list_open_jobs',
  LIST_PUBLISHED_CUSTOMERS: '/api/v1/customers/list_published_customers',
  GET_CUSTOMER_LOGO: '/api/v1/customers/get_customer_logo',
} as const;

export const CUSTOMER_LOGO_PATH = '/customer-logos';

export const API_CONFIG = {
  TIMEOUT_MS: 15000,
  UPLOAD_TIMEOUT_MS: 60000,
  JOBS_TIMEOUT_MS: 5000,
  CUSTOMERS_TIMEOUT_MS: 5000,
} as const;

export const HTTP_STATUS = {
  TOO_MANY_REQUESTS: 429,
  SERVER_ERROR: 500,
} as const;
