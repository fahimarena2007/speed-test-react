export const HELP_CATEGORIES = [
  {
    id: 'getting_started',
    name: 'Getting Started',
    description: 'Basic setup and initial configuration',
    icon: 'PlayCircle',
    color: 'bg-green-100 text-green-800'
  },
  {
    id: 'sales',
    name: 'Sales & Invoicing',
    description: 'Customer management, invoices, estimates, and payments',
    icon: 'DollarSign',
    color: 'bg-blue-100 text-blue-800'
  },
  {
    id: 'purchases',
    name: 'Purchases & Vendors',
    description: 'Vendor management, bills, and purchase orders',
    icon: 'ShoppingCart',
    color: 'bg-purple-100 text-purple-800'
  },
  {
    id: 'banking',
    name: 'Banking & Reconciliation',
    description: 'Bank accounts, transfers, and reconciliation',
    icon: 'CreditCard',
    color: 'bg-indigo-100 text-indigo-800'
  },
  {
    id: 'inventory',
    name: 'Inventory Management',
    description: 'Products, stock tracking, and adjustments',
    icon: 'Package',
    color: 'bg-orange-100 text-orange-800'
  },
  {
    id: 'payroll',
    name: 'Payroll & HR',
    description: 'Employee management and payroll processing',
    icon: 'Users',
    color: 'bg-pink-100 text-pink-800'
  },
  {
    id: 'projects',
    name: 'Project Management',
    description: 'Project tracking and time management',
    icon: 'FolderOpen',
    color: 'bg-cyan-100 text-cyan-800'
  },
  {
    id: 'reports',
    name: 'Reports & Analytics',
    description: 'Financial reports and business insights',
    icon: 'BarChart3',
    color: 'bg-emerald-100 text-emerald-800'
  },
  {
    id: 'settings',
    name: 'Settings & Configuration',
    description: 'System settings and preferences',
    icon: 'Settings',
    color: 'bg-gray-100 text-gray-800'
  },
  {
    id: 'security',
    name: 'Security & Compliance',
    description: 'User management, roles, and audit logs',
    icon: 'Shield',
    color: 'bg-red-100 text-red-800'
  }
];

export const FAQ_ITEMS = [
  {
    id: 'faq-001',
    category: 'getting_started',
    question: 'How do I set up my company information?',
    answer: 'Go to Settings > Company Settings to enter your business details, logo, and contact information. This information will appear on your invoices and other documents.',
    tags: ['setup', 'company', 'configuration'],
    popularity: 95
  },
  {
    id: 'faq-002',
    category: 'sales',
    question: 'How do I create my first invoice?',
    answer: 'Navigate to Sales > Invoices and click "New Invoice". Select a customer, add your products or services, and click Save. You can then send the invoice via email or download as PDF.',
    tags: ['invoice', 'sales', 'billing'],
    popularity: 90
  },
  {
    id: 'faq-003',
    category: 'sales',
    question: 'How do I record a payment for an invoice?',
    answer: 'Go to the invoice detail page and click "Record Payment". Enter the payment amount, method, and date. The invoice status will automatically update.',
    tags: ['payment', 'invoice', 'collection'],
    popularity: 88
  },
  {
    id: 'faq-004',
    category: 'banking',
    question: 'How do I connect my bank account?',
    answer: 'Visit Banking > Bank Accounts and click "Add Account". Enter your bank details or use our secure bank connection service to automatically import transactions.',
    tags: ['banking', 'connection', 'setup'],
    popularity: 85
  },
  {
    id: 'faq-005',
    category: 'inventory',
    question: 'How do I track inventory levels?',
    answer: 'Add products in Inventory > Products with initial stock quantities. The system automatically updates stock levels when you create invoices or receive purchase orders.',
    tags: ['inventory', 'stock', 'tracking'],
    popularity: 82
  },
  {
    id: 'faq-006',
    category: 'reports',
    question: 'Which reports should I run monthly?',
    answer: 'Key monthly reports include Profit & Loss, Balance Sheet, Cash Flow, and Accounts Receivable Aging. These give you a complete financial overview.',
    tags: ['reports', 'monthly', 'financial'],
    popularity: 80
  },
  {
    id: 'faq-007',
    category: 'payroll',
    question: 'How do I set up employee payroll?',
    answer: 'Add employees in Payroll > Employees with their salary details and tax information. Then create payroll runs to process payments automatically.',
    tags: ['payroll', 'employees', 'setup'],
    popularity: 78
  },
  {
    id: 'faq-008',
    category: 'security',
    question: 'How do I manage user permissions?',
    answer: 'Go to Users > Roles to create custom roles with specific permissions. Then assign these roles to users to control what they can access.',
    tags: ['users', 'permissions', 'security'],
    popularity: 75
  },
  {
    id: 'faq-009',
    category: 'purchases',
    question: 'How do I create a purchase order?',
    answer: 'Navigate to Purchases > Purchase Orders and click "New PO". Select a vendor, add items, and send the PO. You can convert it to a bill when goods are received.',
    tags: ['purchase order', 'vendors', 'procurement'],
    popularity: 72
  },
  {
    id: 'faq-010',
    category: 'projects',
    question: 'How do I track time for projects?',
    answer: 'Create projects in Projects > Projects, then use Timesheets to log time spent. You can generate invoices directly from tracked time.',
    tags: ['projects', 'timesheet', 'billing'],
    popularity: 70
  }
];

export const TUTORIALS = [
  {
    id: 'tut-001',
    category: 'getting_started',
    title: 'Complete Setup Guide',
    description: 'Step-by-step guide to setting up your accounting system from scratch',
    duration: '15 min',
    difficulty: 'Beginner',
    videoUrl: 'https://example.com/tutorial-1',
    steps: [
      'Create your account and log in',
      'Set up company information',
      'Configure financial settings',
      'Add your first customer',
      'Create your first invoice'
    ],
    tags: ['setup', 'beginner', 'complete guide']
  },
  {
    id: 'tut-002',
    category: 'sales',
    title: 'Mastering Sales Workflow',
    description: 'Learn the complete sales process from estimates to payments',
    duration: '20 min',
    difficulty: 'Intermediate',
    videoUrl: 'https://example.com/tutorial-2',
    steps: [
      'Create and send estimates',
      'Convert estimates to invoices',
      'Track invoice status',
      'Record payments',
      'Generate sales reports'
    ],
    tags: ['sales', 'workflow', 'invoicing']
  },
  {
    id: 'tut-003',
    category: 'banking',
    title: 'Bank Reconciliation Made Easy',
    description: 'Master the art of reconciling your bank accounts',
    duration: '12 min',
    difficulty: 'Intermediate',
    videoUrl: 'https://example.com/tutorial-3',
    steps: [
      'Import bank transactions',
      'Match transactions with records',
      'Handle unmatched items',
      'Complete reconciliation',
      'Review reconciliation report'
    ],
    tags: ['banking', 'reconciliation', 'financial']
  },
  {
    id: 'tut-004',
    category: 'reports',
    title: 'Financial Reports Deep Dive',
    description: 'Understanding and interpreting key financial reports',
    duration: '25 min',
    difficulty: 'Advanced',
    videoUrl: 'https://example.com/tutorial-4',
    steps: [
      'Generate Profit & Loss statements',
      'Create Balance Sheet reports',
      'Analyze Cash Flow statements',
      'Customize report parameters',
      'Export and share reports'
    ],
    tags: ['reports', 'financial analysis', 'advanced']
  },
  {
    id: 'tut-005',
    category: 'inventory',
    title: 'Inventory Management Fundamentals',
    description: 'Set up and manage your product inventory effectively',
    duration: '18 min',
    difficulty: 'Beginner',
    videoUrl: 'https://example.com/tutorial-5',
    steps: [
      'Add products and services',
      'Set up inventory tracking',
      'Create stock adjustments',
      'Monitor low stock alerts',
      'Generate inventory reports'
    ],
    tags: ['inventory', 'products', 'stock management']
  }
];

export const SUPPORT_TOPICS = [
  {
    id: 'technical',
    name: 'Technical Issues',
    description: 'Login problems, bugs, and system errors',
    icon: 'AlertTriangle',
    priority: 'high',
    estimatedResponse: '2-4 hours'
  },
  {
    id: 'billing',
    name: 'Billing & Payments',
    description: 'Subscription, invoicing, and payment issues',
    icon: 'CreditCard',
    priority: 'medium',
    estimatedResponse: '4-8 hours'
  },
  {
    id: 'features',
    name: 'Feature Requests',
    description: 'Suggestions for new features or improvements',
    icon: 'Lightbulb',
    priority: 'low',
    estimatedResponse: '1-2 days'
  },
  {
    id: 'training',
    name: 'Training & Onboarding',
    description: 'Help with setup and learning the system',
    icon: 'GraduationCap',
    priority: 'medium',
    estimatedResponse: '4-8 hours'
  },
  {
    id: 'integration',
    name: 'Integrations',
    description: 'Third-party app connections and API support',
    icon: 'Link2',
    priority: 'medium',
    estimatedResponse: '6-12 hours'
  },
  {
    id: 'data',
    name: 'Data Import/Export',
    description: 'Help with migrating data or bulk operations',
    icon: 'Database',
    priority: 'medium',
    estimatedResponse: '4-8 hours'
  }
];

export const TICKET_STATUSES = [
  { value: 'open', label: 'Open', color: 'bg-blue-100 text-blue-800' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'waiting_customer', label: 'Waiting for Customer', color: 'bg-orange-100 text-orange-800' },
  { value: 'resolved', label: 'Resolved', color: 'bg-green-100 text-green-800' },
  { value: 'closed', label: 'Closed', color: 'bg-gray-100 text-gray-800' }
];

export const TICKET_PRIORITIES = [
  { value: 'low', label: 'Low', color: 'bg-gray-100 text-gray-800' },
  { value: 'medium', label: 'Medium', color: 'bg-blue-100 text-blue-800' },
  { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-800' },
  { value: 'urgent', label: 'Urgent', color: 'bg-red-100 text-red-800' }
];

export const KEYBOARD_SHORTCUTS = [
  {
    category: 'Navigation',
    shortcuts: [
      { keys: ['G', 'D'], description: 'Go to Dashboard' },
      { keys: ['G', 'I'], description: 'Go to Invoices' },
      { keys: ['G', 'C'], description: 'Go to Customers' },
      { keys: ['G', 'R'], description: 'Go to Reports' },
      { keys: ['G', 'S'], description: 'Go to Settings' }
    ]
  },
  {
    category: 'Actions',
    shortcuts: [
      { keys: ['N'], description: 'Create New (context dependent)' },
      { keys: ['E'], description: 'Edit current item' },
      { keys: ['D'], description: 'Delete current item' },
      { keys: ['S'], description: 'Save current form' },
      { keys: ['Esc'], description: 'Cancel or close modal' }
    ]
  },
  {
    category: 'Search & Filters',
    shortcuts: [
      { keys: ['Ctrl', 'K'], description: 'Global search' },
      { keys: ['F'], description: 'Filter current view' },
      { keys: ['Ctrl', 'F'], description: 'Find in page' },
      { keys: ['/'], description: 'Focus search box' }
    ]
  },
  {
    category: 'General',
    shortcuts: [
      { keys: ['?'], description: 'Show keyboard shortcuts' },
      { keys: ['Ctrl', 'Z'], description: 'Undo last action' },
      { keys: ['Ctrl', 'Y'], description: 'Redo last action' },
      { keys: ['Ctrl', 'P'], description: 'Print current page' }
    ]
  }
];

export const SYSTEM_STATUS = {
  overall: 'operational',
  services: [
    {
      name: 'Web Application',
      status: 'operational',
      uptime: '99.9%',
      description: 'Main application and user interface'
    },
    {
      name: 'API Services',
      status: 'operational',
      uptime: '99.8%',
      description: 'REST API and data processing'
    },
    {
      name: 'Database',
      status: 'operational',
      uptime: '99.9%',
      description: 'Data storage and retrieval'
    },
    {
      name: 'File Storage',
      status: 'operational',
      uptime: '99.7%',
      description: 'Document and attachment storage'
    },
    {
      name: 'Email Services',
      status: 'maintenance',
      uptime: '98.5%',
      description: 'Email notifications and delivery'
    },
    {
      name: 'Payment Processing',
      status: 'operational',
      uptime: '99.9%',
      description: 'Payment gateway integration'
    }
  ]
};

export const RELEASE_NOTES = [
  {
    version: '2.4.0',
    releaseDate: '2024-03-15',
    type: 'major',
    title: 'Enhanced Payroll Management',
    description: 'Major improvements to payroll processing and employee management',
    features: [
      'Advanced payroll calculations with multiple pay periods',
      'Automated tax withholding calculations',
      'Employee self-service portal',
      'Enhanced payslip templates',
      'Bulk payroll processing improvements'
    ],
    bugFixes: [
      'Fixed timezone issues in payroll runs',
      'Resolved rounding errors in tax calculations',
      'Improved performance for large employee datasets'
    ],
    breaking: []
  },
  {
    version: '2.3.5',
    releaseDate: '2024-03-01',
    type: 'patch',
    title: 'Bug Fixes and Performance',
    description: 'Important bug fixes and performance improvements',
    features: [],
    bugFixes: [
      'Fixed invoice PDF generation issues',
      'Resolved bank reconciliation matching problems',
      'Fixed export functionality for large datasets',
      'Improved mobile responsiveness on tablets'
    ],
    breaking: []
  },
  {
    version: '2.3.0',
    releaseDate: '2024-02-15',
    type: 'minor',
    title: 'Project Management & Time Tracking',
    description: 'New project management features and enhanced time tracking',
    features: [
      'Project-based time tracking and billing',
      'Enhanced timesheet management',
      'Project profitability analysis',
      'Client portal improvements',
      'Advanced project reporting'
    ],
    bugFixes: [
      'Fixed duplicate customer creation issue',
      'Resolved email template formatting problems',
      'Improved search functionality across modules'
    ],
    breaking: []
  }
];

export const HELP_SECTIONS = [
  {
    id: 'documentation',
    name: 'Documentation',
    description: 'Comprehensive guides and documentation',
    icon: 'BookOpen'
  },
  {
    id: 'faq',
    name: 'FAQ',
    description: 'Frequently asked questions and answers',
    icon: 'HelpCircle'
  },
  {
    id: 'tutorials',
    name: 'Video Tutorials',
    description: 'Step-by-step video guides',
    icon: 'Play'
  },
  {
    id: 'support',
    name: 'Contact Support',
    description: 'Get help from our support team',
    icon: 'MessageCircle'
  },
  {
    id: 'tickets',
    name: 'Support Tickets',
    description: 'Track your support requests',
    icon: 'Ticket'
  },
  {
    id: 'status',
    name: 'System Status',
    description: 'Current system health and uptime',
    icon: 'Activity'
  },
  {
    id: 'shortcuts',
    name: 'Keyboard Shortcuts',
    description: 'Speed up your workflow',
    icon: 'Keyboard'
  },
  {
    id: 'releases',
    name: 'Release Notes',
    description: 'Latest updates and changes',
    icon: 'GitBranch'
  }
];

export const CONTACT_METHODS = [
  {
    id: 'ticket',
    name: 'Support Ticket',
    description: 'Create a support ticket for detailed assistance',
    icon: 'Ticket',
    responseTime: '2-24 hours',
    available: '24/7'
  },
  {
    id: 'chat',
    name: 'Live Chat',
    description: 'Chat with our support team in real-time',
    icon: 'MessageCircle',
    responseTime: 'Immediate',
    available: 'Mon-Fri 9AM-6PM EST'
  },
  {
    id: 'email',
    name: 'Email Support',
    description: 'Send us an email for non-urgent matters',
    icon: 'Mail',
    responseTime: '4-12 hours',
    available: '24/7'
  },
  {
    id: 'phone',
    name: 'Phone Support',
    description: 'Call us for urgent technical issues',
    icon: 'Phone',
    responseTime: 'Immediate',
    available: 'Mon-Fri 9AM-6PM EST'
  }
];

export const POPULAR_ARTICLES = [
  {
    id: 'art-001',
    title: 'Getting Started with Your First Invoice',
    category: 'sales',
    views: 15420,
    helpful: 142,
    lastUpdated: '2024-03-10'
  },
  {
    id: 'art-002',
    title: 'Setting Up Bank Account Integration',
    category: 'banking',
    views: 12350,
    helpful: 118,
    lastUpdated: '2024-03-08'
  },
  {
    id: 'art-003',
    title: 'Understanding Financial Reports',
    category: 'reports',
    views: 9870,
    helpful: 95,
    lastUpdated: '2024-03-05'
  },
  {
    id: 'art-004',
    title: 'Managing User Permissions and Roles',
    category: 'security',
    views: 8420,
    helpful: 78,
    lastUpdated: '2024-03-12'
  },
  {
    id: 'art-005',
    title: 'Inventory Tracking Best Practices',
    category: 'inventory',
    views: 7890,
    helpful: 72,
    lastUpdated: '2024-03-07'
  }
];

export const SEARCH_SUGGESTIONS = [
  'How to create invoice',
  'Bank reconciliation',
  'Add new customer',
  'Generate reports',
  'Set up payroll',
  'Import data',
  'User permissions',
  'Tax settings',
  'Backup data',
  'API integration'
];