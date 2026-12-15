import type { Product } from '@/types/product';

export const BUSINESS_MANAGEMENT_PLATFORM: Product = {
  urlId: 'business-management-platform',
  name: 'Business Management Platform',
  icon: 'layoutDashboard',
  initials: 'BM',
  hue: 204,
  category: 'Business operations & workflows',
  isDemo: true,
  audience: 'B2B',
  tagline: 'Centralized business operations and workflow management solution.',
  summary:
    'Inventory, orders, tasks and approvals managed in one place, so growing teams can run operations without juggling tools.',
  overview: [
    'The Business Management Platform centralises everyday operations: orders, inventory, customers, tasks and approvals.',
    'Configurable workflows and role-based access let each team work its own way while leadership sees the whole business in one dashboard.',
  ],
  businessProblem: [
    'Growing businesses often run on a mix of spreadsheets, chat messages and single-purpose apps. Information is duplicated, approvals stall and nobody has a reliable view of operations.',
    'The platform brings these processes into one system with shared data and clear workflows.',
  ],
  keyFeatures: [
    {
      title: 'Order management',
      description: 'Capture, track and fulfil orders from one queue.',
      icon: 'shoppingCart',
    },
    {
      title: 'Inventory control',
      description: 'Track stock across stores and warehouses with low-stock alerts.',
      icon: 'package',
    },
    {
      title: 'Workflow builder',
      description: 'Configure approval steps and task flows without code.',
      icon: 'workflow',
    },
    {
      title: 'Customer records',
      description: 'Keep contacts, history and documents together.',
      icon: 'users',
    },
    {
      title: 'Role-based access',
      description: 'Give each team member exactly the access they need.',
      icon: 'lock',
    },
    {
      title: 'Reports',
      description: 'Operational reports for sales, stock and team activity.',
      icon: 'chartColumn',
    },
  ],
  benefits: [
    {
      title: 'One source of truth',
      description: 'Every team works from the same, up-to-date data.',
      icon: 'database',
    },
    {
      title: 'Faster approvals',
      description: 'Requests move through defined steps instead of inboxes.',
      icon: 'zap',
    },
    {
      title: 'Room to grow',
      description: 'Add locations, users and workflows as the business scales.',
      icon: 'trendingUp',
    },
  ],
  targetCustomers: [
    'Small and mid-sized businesses',
    'Multi-store retail and distribution companies',
    'Operations teams replacing spreadsheet-based processes',
  ],
  industries: ['ecommerce-retail', 'enterprise-startups', 'food-hospitality'],
  relatedServices: [
    'custom-product-development',
    'web-application-development',
    'ai-business-automation',
  ],
  screens: [
    {
      title: 'Operations dashboard',
      caption: 'Orders, stock and approvals in one view',
      metrics: [
        { label: 'Open orders', value: '86', trend: 'This week' },
        { label: 'Low stock', value: '12', trend: 'Alerts' },
        { label: 'Approvals', value: '5', trend: 'Waiting' },
      ],
      rows: [
        {
          label: 'Order #5821 · Store 3',
          status: 'Packing',
          value: '14 items',
        },
        { label: 'PO #219 · Supplier', status: 'Approval', value: 'Level 2' },
        { label: 'SKU 1180 · Warehouse', status: 'Low stock', value: '8 left' },
      ],
      chart: [35, 38, 45, 43, 50, 56, 54, 61, 65, 70],
    },
    {
      title: 'Workflow builder',
      caption: 'Configurable approval steps',
      metrics: [
        { label: 'Workflows', value: '14', trend: 'This week' },
        { label: 'Steps', value: '52', trend: 'Configured' },
        { label: 'Teams', value: '6', trend: 'Active' },
      ],
      rows: [
        { label: 'Purchase request', status: 'Active', value: '3 steps' },
        { label: 'Discount approval', status: 'Active', value: '2 steps' },
        { label: 'Vendor onboarding', status: 'Draft', value: '4 steps' },
      ],
      chart: [10, 14, 18, 22, 25, 30, 33, 38, 41, 45],
    },
    {
      title: 'Inventory',
      caption: 'Stock levels across locations',
      metrics: [
        { label: 'SKUs', value: '1,240', trend: 'This week' },
        { label: 'Locations', value: '5', trend: 'Synced' },
        { label: 'Reorders', value: '9', trend: 'Suggested' },
      ],
      rows: [
        { label: 'Store 1', status: 'Healthy', value: '96%' },
        { label: 'Store 3', status: 'Review', value: '81%' },
        { label: 'Warehouse', status: 'Healthy', value: '93%' },
      ],
      chart: [70, 68, 72, 66, 71, 74, 69, 75, 73, 77],
    },
  ],
  seoDescription:
    'Business Management Platform: orders, inventory, customer records and approval workflows managed in one central system.',
};
