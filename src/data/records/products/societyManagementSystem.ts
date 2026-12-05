import type { Product } from '@/types/product';

export const SOCIETY_MANAGEMENT_SYSTEM: Product = {
  urlId: 'society-management-system',
  name: 'Society Management System',
  icon: 'building',
  initials: 'SM',
  hue: 170,
  category: 'Residential society management',
  isDemo: true,
  audience: 'B2B + B2C',
  tagline: 'Digital residential society and financial management platform.',
  summary:
    'Billing, accounts, maintenance requests and resident communication for housing societies, in one easy-to-use platform.',
  overview: [
    'The Society Management System helps managing committees and facility teams run a residential community digitally.',
    'Residents pay dues, raise requests and receive notices through an app, while the committee manages accounts and approvals online.',
  ],
  businessProblem: [
    'Many housing societies still track dues, expenses and complaints on paper or in spreadsheets. Collections are delayed, accounts are hard to audit and residents lack visibility.',
    'The system digitises billing, accounting and service requests so committees save time and residents stay informed.',
  ],
  keyFeatures: [
    {
      title: 'Maintenance billing',
      description: 'Generate recurring bills and collect payments online.',
      icon: 'receipt',
    },
    {
      title: 'Society accounts',
      description: 'Record income and expenses with clear, audit-ready ledgers.',
      icon: 'wallet',
    },
    {
      title: 'Service requests',
      description: 'Residents raise complaints and track them to resolution.',
      icon: 'wrench',
    },
    {
      title: 'Notices & polls',
      description: 'Share announcements and collect resident opinions digitally.',
      icon: 'megaphone',
    },
    {
      title: 'Visitor & staff records',
      description: 'Log visitors, staff attendance and vendor access.',
      icon: 'users',
    },
    {
      title: 'Resident app',
      description: 'One mobile app for dues, requests, notices and bookings.',
      icon: 'smartphone',
    },
  ],
  benefits: [
    {
      title: 'Faster collections',
      description: 'Online billing and reminders make paying dues simple.',
      icon: 'creditCard',
    },
    {
      title: 'Transparent accounts',
      description: 'Committees and residents see where money is spent.',
      icon: 'eye',
    },
    {
      title: 'Happier residents',
      description: 'Requests are tracked and closed, not lost on paper.',
      icon: 'circleCheck',
    },
  ],
  targetCustomers: [
    'Residential housing societies and apartment associations',
    'Facility management companies',
    'Real estate developers handing over communities',
  ],
  industries: ['real-estate-housing'],
  relatedServices: [
    'web-application-development',
    'mobile-application-development',
    'ui-ux-design',
  ],
  screens: [
    {
      title: 'Dues & collections',
      caption: 'Monthly billing status by block',
      metrics: [
        { label: 'Bills raised', value: '480', trend: 'This week' },
        { label: 'Paid', value: '412', trend: 'This month' },
        { label: 'Pending', value: '68', trend: 'Reminders on' },
      ],
      rows: [
        { label: 'Block A · Flat 302', status: 'Paid', value: '₹3,200' },
        { label: 'Block B · Flat 104', status: 'Pending', value: '₹3,200' },
        { label: 'Block C · Flat 501', status: 'Paid', value: '₹4,100' },
      ],
      chart: [30, 42, 51, 58, 64, 70, 76, 80, 84, 86],
    },
    {
      title: 'Service requests',
      caption: 'Open and resolved resident requests',
      metrics: [
        { label: 'Open', value: '17', trend: 'This week' },
        { label: 'In progress', value: '9', trend: 'Assigned' },
        { label: 'Closed', value: '124', trend: 'This quarter' },
      ],
      rows: [
        { label: 'Lift not working · Tower 2', status: 'In progress', value: 'Today' },
        { label: 'Water leakage · B-104', status: 'Open', value: '1 day' },
        { label: 'Gym light · Clubhouse', status: 'Closed', value: 'Done' },
      ],
      chart: [18, 22, 19, 25, 21, 17, 20, 15, 14, 12],
    },
  ],
  seoDescription:
    'Society Management System: maintenance billing, society accounts, service requests and resident communication for housing societies.',
};
