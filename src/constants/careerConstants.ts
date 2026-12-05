export const JOBS_REVALIDATE_SECONDS = 60;

export const RESUME_EXTENSIONS = ['.pdf', '.doc', '.docx'] as const;

export const RESUME_ACCEPT = [
  ...RESUME_EXTENSIONS,
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
].join(',');
