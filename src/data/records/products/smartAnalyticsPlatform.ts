import type { Product } from '@/types/product';

export const SMART_ANALYTICS_PLATFORM: Product = {
  urlId: 'smart-analytics-platform',
  name: 'Smart Analytics Platform',
  icon: 'chartLine',
  initials: 'SA',
  hue: 200,
  category: 'Business intelligence & dashboards',
  isDemo: true,
  audience: 'B2B',
  tagline: 'Business intelligence and data visualization solution.',
  summary:
    'Connects business data sources and turns them into clear dashboards and reports that teams can explore on their own.',
  overview: [
    'The Smart Analytics Platform connects to databases, spreadsheets and business applications and models the data into shared metrics.',
    'Teams build dashboards, schedule reports and drill into the numbers without waiting on manual exports.',
  ],
  businessProblem: [
    'Business data is often spread across many systems. Reports are assembled by hand, numbers disagree between teams and decisions wait on the next spreadsheet.',
    'The platform brings data together and gives everyone the same trusted view.',
  ],
  keyFeatures: [
    {
      title: 'Data connectors',
      description: 'Connect databases, spreadsheets and business applications.',
      icon: 'database',
    },
    {
      title: 'Interactive dashboards',
      description: 'Drag-and-drop charts with filters and drill-downs.',
      icon: 'layoutDashboard',
    },
    {
      title: 'Shared metrics',
      description: 'Define key metrics once and reuse them everywhere.',
      icon: 'target',
    },
    {
      title: 'Scheduled reports',
      description: 'Email reports to teams on a schedule.',
      icon: 'calendarCheck',
    },
    {
      title: 'Access controls',
      description: 'Control who sees which data and dashboards.',
      icon: 'lock',
    },
  ],
  benefits: [
    {
      title: 'Consistent numbers',
      description: 'Teams discuss decisions, not whose spreadsheet is right.',
      icon: 'circleCheck',
    },
    {
      title: 'Self-service insight',
      description: 'Business users explore data without technical help.',
      icon: 'search',
    },
    {
      title: 'Time saved',
      description: 'Automated reports replace manual data gathering.',
      icon: 'clock',
    },
  ],
  targetCustomers: [
    'Leadership and finance teams',
    'Operations and sales managers',
    'Businesses with data spread across several systems',
  ],
  industries: ['enterprise-startups', 'ecommerce-retail', 'healthcare'],
  relatedServices: ['custom-product-development', 'cloud-devops', 'ui-ux-design'],
  screens: [
    {
      title: 'Executive dashboard',
      caption: 'Key metrics with trend lines',
      metrics: [
        { label: 'Revenue', value: '₹4.2M', trend: 'This week' },
        { label: 'Orders', value: '3,180', trend: 'This week' },
        { label: 'Avg. order', value: '₹1,320', trend: 'This week' },
      ],
      rows: [
        { label: 'North region', status: 'On track', value: '₹1.4M' },
        { label: 'South region', status: 'On track', value: '₹1.6M' },
        { label: 'West region', status: 'Review', value: '₹1.2M' },
      ],
      chart: [48, 52, 50, 57, 60, 58, 66, 70, 68, 75],
    },
    {
      title: 'Report scheduler',
      caption: 'Automated reports and recipients',
      metrics: [
        { label: 'Reports', value: '24', trend: 'This week' },
        { label: 'Sources', value: '7', trend: 'Connected' },
        { label: 'Recipients', value: '38', trend: 'Active' },
      ],
      rows: [
        { label: 'Weekly sales summary', status: 'Scheduled', value: 'Mon 9:00' },
        { label: 'Inventory health', status: 'Scheduled', value: 'Daily' },
        { label: 'Finance month-end', status: 'Draft', value: 'Monthly' },
      ],
      chart: [12, 15, 17, 16, 20, 22, 21, 24, 26, 28],
    },
  ],
  seoDescription:
    'Smart Analytics Platform: business intelligence with data connectors, interactive dashboards, shared metrics and scheduled reports.',
};
