import { fetchOpenJobs } from '@/services/job/jobService';
import { formatDeadline, formatExperience } from '@/utils/jobs';

const PUBLIC_JOB = {
  slug: 'qa-engineer',
  title: 'QA Engineer',
  headline: 'Plan and run testing across our web and mobile apps.',
  requirements: ['Basic SQL'],
  responsibilities: ['Write test plans'],
  experienceMinYears: 1,
  experienceMaxYears: null,
  employmentType: 'full_time',
  workMode: 'onsite',
  location: 'Bengaluru, India',
  applicationDeadline: null,
};
const JOB = { ...PUBLIC_JOB, publishedAt: '2026-12-01T10:00:00.000Z' };

const fetchMock = vi.fn();
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterAll(() => {
  vi.unstubAllGlobals();
});

const reply = (status: number, body: unknown) =>
  fetchMock.mockResolvedValueOnce(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  );

describe('fetchOpenJobs', () => {
  it('reads the open jobs and asks Next.js to refresh them every 60 seconds', async () => {
    reply(200, { success: true, message: 'ok', data: { items: [JOB] } });
    const jobs = await fetchOpenJobs();
    expect(jobs).toEqual([PUBLIC_JOB]);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('http://localhost:5000/api/v1/jobs/list_open_jobs');
    expect(init).toMatchObject({ next: { revalidate: 60 } });
  });

  it.each([
    ['a server error', () => reply(500, { success: false, message: 'boom' })],
    ['an unexpected shape', () => reply(200, { success: true, data: { items: [{ title: 'x' }] } })],
    ['no connection', () => fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'))],
  ])(
    'returns an empty list on %s (the page then shows "no current openings")',
    async (_label, arrange) => {
      arrange();
      expect(await fetchOpenJobs()).toEqual([]);
    }
  );
});

describe('job card text', () => {
  it.each([
    [0, 0, 'Freshers'],
    [0, 1, '0–1 years'],
    [1, 1, '1 year'],
    [2, 2, '2 years'],
    [5, null, '5+ years'],
  ])('experience %i–%s → %s', (min, max, text) => {
    expect(formatExperience(min, max)).toBe(text);
  });

  it('shows a deadline as a calendar date', () => {
    expect(formatDeadline('2027-01-31')).toBe('31 Jan 2027');
  });
});
