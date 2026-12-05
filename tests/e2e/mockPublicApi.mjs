import { createServer } from 'node:http';

export const MOCK_JOBS = [
  {
    slug: 'qa-engineer',
    title: 'QA Engineer',
    headline: 'Plan and run functional, API and automation testing across web and mobile apps.',
    requirements: ['1+ year of manual or automated testing', 'Working knowledge of SQL'],
    responsibilities: ['Write and run test plans', 'Report, track and verify bugs'],
    experienceMinYears: 1,
    experienceMaxYears: 3,
    employmentType: 'full_time',
    workMode: 'hybrid',
    location: 'Bengaluru, India',
    applicationDeadline: null,
    publishedAt: '2026-12-01T10:00:00.000Z',
  },
  {
    slug: 'backend-intern',
    title: 'Backend Intern',
    headline: 'Help build the APIs behind our products and customer projects.',
    requirements: ['Basic Node.js or Java', 'Basic SQL'],
    responsibilities: ['Write API endpoints with tests'],
    experienceMinYears: 0,
    experienceMaxYears: 0,
    employmentType: 'internship',
    workMode: 'remote',
    location: 'Bengaluru, India',
    applicationDeadline: '2099-01-31',
    publishedAt: '2026-11-20T10:00:00.000Z',
  },
];

const result = (title, description, icon) => ({ title, description, icon });

export const MOCK_CUSTOMERS = [
  ['steedgo', 'SteedGo', 'Mobility & vehicle rental', 'mobility-management-platform', '1'],
  ['urbannest', 'UrbanNest', 'Residential management', 'society-management-system', '1'],
  ['retailconnect', 'RetailConnect', 'Retail management', 'business-management-platform', '1'],
  ['smartfleet', 'SmartFleet', 'Fleet management', 'mobility-management-platform', null],
  ['bizflow', 'BizFlow', 'Enterprise automation', 'ai-automation-platform', '1'],
].map(([slug, name, industry, productSlug, logoVersion]) => ({
  slug,
  name,
  industry,
  productSlug,
  outcome: `${name} runs its daily operations on one platform.`,
  summary: `${name} moved its daily operations from spreadsheets onto one platform.`,
  challenge: ['Work was tracked in spreadsheets.', 'Nobody could see what was pending.'],
  delivered: ['One shared dashboard', 'A mobile app for the team'],
  results: [
    result('One source of truth', 'Everyone sees the same data in real time.', 'eye'),
    result('Faster work', 'Tasks follow one guided flow.', 'clock'),
    result('Room to grow', 'New teams join the same platform.', 'trendingUp'),
  ],
  logoVersion,
}));

const LOGO_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64'
);
const LOGO_PATH = /^\/api\/v1\/customers\/get_customer_logo\/([^/?]+)(\?.*)?$/;

const port = Number(process.argv[2] ?? 5098);

createServer((req, res) => {
  const json = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (req.method === 'GET' && req.url === '/api/v1/jobs/list_open_jobs') {
    return json(200, { success: true, message: 'ok', data: { items: MOCK_JOBS } });
  }
  if (req.method === 'GET' && req.url === '/api/v1/customers/list_published_customers') {
    return json(200, { success: true, message: 'ok', data: { items: MOCK_CUSTOMERS } });
  }
  const logo = req.method === 'GET' && req.url?.match(LOGO_PATH);
  if (logo && MOCK_CUSTOMERS.some((c) => c.slug === logo[1] && c.logoVersion)) {
    res.writeHead(200, { 'Content-Type': 'image/png' });
    return res.end(LOGO_PNG);
  }
  if (req.method === 'GET' && req.url === '/api/v1/health') return json(200, { success: true });
  return json(404, { success: false, message: 'Not found' });
}).listen(port);
