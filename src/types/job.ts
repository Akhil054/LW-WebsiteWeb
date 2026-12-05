export type EmploymentType = 'full_time' | 'internship';

export type WorkMode = 'onsite' | 'hybrid' | 'remote';

export interface Job {
  slug: string;
  title: string;
  headline: string;
  requirements: string[];
  responsibilities: string[];
  experienceMinYears: number;
  experienceMaxYears: number | null;
  employmentType: EmploymentType;
  workMode: WorkMode;
  location: string;
  applicationDeadline: string | null;
}
