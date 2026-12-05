export const formatExperience = (min: number, max: number | null): string => {
  if (max === null) return `${min}+ years`;
  if (max === 0) return 'Freshers';
  if (min === max) return `${min} ${min === 1 ? 'year' : 'years'}`;
  return `${min}–${max} years`;
};

const deadlineFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });

export const formatDeadline = (isoDate: string): string =>
  deadlineFormat.format(new Date(`${isoDate}T00:00:00Z`));
