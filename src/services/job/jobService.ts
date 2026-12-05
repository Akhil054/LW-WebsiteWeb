import { z } from 'zod';
import { ENV } from '@/config/env';
import { API_CONFIG, API_ENDPOINTS } from '@/constants/apiConstants';
import { JOBS_REVALIDATE_SECONDS } from '@/constants/careerConstants';
import type { Job } from '@/types/job';

const jobSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  headline: z.string(),
  requirements: z.array(z.string()),
  responsibilities: z.array(z.string()),
  experienceMinYears: z.number().int().min(0),
  experienceMaxYears: z.number().int().min(0).nullable(),
  employmentType: z.enum(['full_time', 'internship']),
  workMode: z.enum(['onsite', 'hybrid', 'remote']),
  location: z.string(),
  applicationDeadline: z.string().nullable(),
}) satisfies z.ZodType<Job>;

const jobsEnvelopeSchema = z.object({
  success: z.literal(true),
  data: z.object({ items: z.array(jobSchema) }),
});

export const fetchOpenJobs = async (): Promise<Job[]> => {
  try {
    const response = await fetch(`${ENV.API_BASE_URL}${API_ENDPOINTS.LIST_OPEN_JOBS}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: JOBS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(API_CONFIG.JOBS_TIMEOUT_MS),
    });
    if (!response.ok) return [];
    const parsed = jobsEnvelopeSchema.safeParse(await response.json());
    return parsed.success ? parsed.data.data.items : [];
  } catch {
    return [];
  }
};
