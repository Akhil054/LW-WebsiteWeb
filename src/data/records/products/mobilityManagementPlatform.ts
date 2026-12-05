import type { Product } from '@/types/product';

export const MOBILITY_MANAGEMENT_PLATFORM: Product = {
  urlId: 'mobility-management-platform',
  name: 'Mobility Management Platform',
  icon: 'car',
  initials: 'MM',
  hue: 220,
  category: 'Vehicle rental & fleet management',
  isDemo: true,
  audience: 'B2B + B2C',
  tagline: 'End-to-end vehicle rental and fleet management solution.',
  summary:
    'One platform for bookings, vehicles, hubs and maintenance, so rental and fleet teams run daily operations from a single view.',
  overview: [
    'The Mobility Management Platform brings customer bookings, vehicle availability, hub operations and maintenance into one system.',
    'Operators see every vehicle and booking in real time, while customers book, pay and manage trips through web and mobile apps.',
  ],
  businessProblem: [
    'Rental and fleet operators often juggle spreadsheets, separate booking tools and manual handovers. Availability is unclear, vehicles sit idle and maintenance is missed.',
    'The platform replaces these disconnected tools with one source of truth for bookings, vehicles and hubs.',
  ],
  keyFeatures: [
    {
      title: 'Online bookings',
      description: 'Customers search, book and pay for vehicles on web and mobile.',
      icon: 'calendarCheck',
    },
    {
      title: 'Fleet management',
      description: 'Track every vehicle’s status, location and documents in one list.',
      icon: 'truck',
    },
    {
      title: 'Hub operations',
      description: 'Manage pickups, returns and vehicle handovers across locations.',
      icon: 'mapPin',
    },
    {
      title: 'Maintenance scheduling',
      description: 'Plan service intervals and block vehicles that are due for work.',
      icon: 'wrench',
    },
    {
      title: 'Payments & invoicing',
      description: 'Collect deposits and payments and generate invoices automatically.',
      icon: 'creditCard',
    },
    {
      title: 'Operations dashboard',
      description: 'See bookings, utilisation and pending tasks at a glance.',
      icon: 'layoutDashboard',
    },
  ],
  benefits: [
    {
      title: 'Clear availability',
      description: 'Teams and customers always see which vehicles can be booked.',
      icon: 'eye',
    },
    {
      title: 'Less manual work',
      description: 'Bookings, handovers and invoices flow through one system.',
      icon: 'workflow',
    },
    {
      title: 'Better fleet care',
      description: 'Scheduled maintenance keeps vehicles safe and on the road.',
      icon: 'shieldCheck',
    },
  ],
  targetCustomers: [
    'Vehicle and bike rental companies',
    'Fleet operators and mobility start-ups',
    'Businesses running multi-hub vehicle operations',
  ],
  industries: ['automotive-mobility', 'logistics-transportation'],
  relatedServices: ['custom-product-development', 'mobile-application-development', 'cloud-devops'],
  screens: [
    {
      title: 'Fleet overview',
      caption: 'Vehicle status and bookings across hubs',
      metrics: [
        { label: 'Vehicles', value: '240', trend: 'This week' },
        { label: 'On trip', value: '162', trend: 'Live view' },
        { label: 'In service', value: '11', trend: 'Scheduled' },
      ],
      rows: [
        { label: 'Hub A · Hatchback 14', status: 'On trip', value: '2h left' },
        { label: 'Hub B · SUV 07', status: 'Ready', value: 'Available' },
        { label: 'Hub A · Scooter 31', status: 'Service', value: 'Due today' },
      ],
      chart: [40, 46, 44, 58, 61, 57, 66, 72, 69, 78],
    },
    {
      title: 'Booking calendar',
      caption: 'Upcoming pickups and returns',
      metrics: [
        { label: 'Pickups today', value: '38', trend: 'This week' },
        { label: 'Returns today', value: '35', trend: 'This week' },
        { label: 'Pending KYC', value: '4', trend: 'To review' },
      ],
      rows: [
        { label: 'Booking #1042', status: 'Confirmed', value: '10:30' },
        { label: 'Booking #1043', status: 'Pickup', value: '11:00' },
        { label: 'Booking #1044', status: 'Return', value: '12:15' },
      ],
      chart: [22, 30, 28, 35, 41, 38, 44, 40, 47, 52],
    },
  ],
  seoDescription:
    'Mobility Management Platform: vehicle rental bookings, fleet tracking, hub operations and maintenance scheduling in one system.',
};
