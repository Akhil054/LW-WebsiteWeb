import type { Product } from '@/types/product';

export const AI_AUTOMATION_PLATFORM: Product = {
  urlId: 'ai-automation-platform',
  name: 'AI Automation Platform',
  icon: 'bot',
  initials: 'AI',
  hue: 262,
  category: 'AI workflow & process automation',
  isDemo: true,
  audience: 'B2B',
  tagline: 'Intelligent workflow and business process automation solution.',
  summary:
    'Automates repetitive work such as approvals, document handling and data entry with configurable workflows and AI assistance.',
  overview: [
    'The AI Automation Platform combines a visual workflow engine with AI capabilities such as document extraction, classification and assistants.',
    'Teams automate routine processes end to end, with human review steps wherever judgement is needed.',
  ],
  businessProblem: [
    'Teams spend hours on repetitive tasks: copying data between systems, reading documents and chasing approvals. This work is slow, error-prone and hard to scale.',
    'The platform automates these steps while keeping people in control of important decisions.',
  ],
  keyFeatures: [
    {
      title: 'Visual workflows',
      description: 'Design multi-step processes with triggers, conditions and actions.',
      icon: 'workflow',
    },
    {
      title: 'Document processing',
      description: 'Extract and validate data from invoices, forms and PDFs.',
      icon: 'fileText',
    },
    {
      title: 'AI agents',
      description: 'Assistants that classify requests and draft responses.',
      icon: 'bot',
    },
    {
      title: 'Human-in-the-loop',
      description: 'Add review and approval steps wherever they are needed.',
      icon: 'users',
    },
    {
      title: 'System integrations',
      description: 'Connect to business apps through APIs and webhooks.',
      icon: 'network',
    },
    {
      title: 'Audit trail',
      description: 'Every automated and manual step is logged.',
      icon: 'clipboardCheck',
    },
  ],
  benefits: [
    {
      title: 'Less repetitive work',
      description: 'Teams focus on decisions instead of data entry.',
      icon: 'sparkles',
    },
    {
      title: 'Consistent processes',
      description: 'Every request follows the same defined steps.',
      icon: 'refresh',
    },
    {
      title: 'Faster turnaround',
      description: 'Approvals and documents move without waiting in inboxes.',
      icon: 'zap',
    },
    {
      title: 'Full visibility',
      description: 'See where each request is and who acted on it.',
      icon: 'eye',
    },
  ],
  targetCustomers: [
    'Finance, HR and operations teams',
    'Enterprises with high-volume document workflows',
    'Start-ups automating back-office processes',
  ],
  industries: ['enterprise-startups', 'logistics-transportation', 'healthcare'],
  relatedServices: ['ai-business-automation', 'custom-product-development', 'cloud-devops'],
  screens: [
    {
      title: 'Workflow runs',
      caption: 'Automated processes and their status',
      metrics: [
        { label: 'Runs today', value: '1,204', trend: 'This week' },
        { label: 'Auto-completed', value: '1,088', trend: 'This week' },
        { label: 'For review', value: '23', trend: 'Waiting' },
      ],
      rows: [
        { label: 'Invoice intake', status: 'Running', value: '312 today' },
        { label: 'Leave approval', status: 'Running', value: '48 today' },
        { label: 'Vendor KYC', status: 'Review', value: '6 pending' },
      ],
      chart: [30, 36, 41, 47, 52, 58, 63, 67, 72, 79],
    },
    {
      title: 'Document extraction',
      caption: 'Fields extracted from an uploaded invoice',
      metrics: [
        { label: 'Fields', value: '14', trend: 'This week' },
        { label: 'Validated', value: '13', trend: 'Auto' },
        { label: 'Flagged', value: '1', trend: 'Review' },
      ],
      rows: [
        { label: 'Invoice number', status: 'Validated', value: 'INV-0931' },
        { label: 'Total amount', status: 'Validated', value: '₹58,400' },
        { label: 'Tax ID', status: 'Review', value: 'Check' },
      ],
      chart: [60, 62, 65, 63, 68, 70, 72, 71, 74, 76],
    },
  ],
  seoDescription:
    'AI Automation Platform: visual workflows, AI document processing, AI agents and human review steps to automate business processes.',
};
