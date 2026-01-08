export const SETTING_CATEGORIES = [
  {
    id: 'company',
    name: 'Company',
    description: 'Basic company information and branding',
    icon: 'Building'
  },
  {
    id: 'financial',
    name: 'Financial',
    description: 'Currency, tax rates, and fiscal year settings',
    icon: 'DollarSign'
  },
  {
    id: 'invoicing',
    name: 'Invoicing',
    description: 'Invoice templates, numbering, and document settings',
    icon: 'FileText'
  },
  {
    id: 'users',
    name: 'Users & Security',
    description: 'User preferences and security policies',
    icon: 'Users'
  },
  {
    id: 'notifications',
    name: 'Notifications',
    description: 'Email and system notification settings',
    icon: 'Bell'
  },
  {
    id: 'integrations',
    name: 'Integrations',
    description: 'Third-party service connections and API settings',
    icon: 'Link'
  },
  {
    id: 'backup',
    name: 'Backup & Export',
    description: 'Data backup, export, and import configurations',
    icon: 'Download'
  },
  {
    id: 'advanced',
    name: 'Advanced',
    description: 'System configuration and developer settings',
    icon: 'Settings'
  }
];

export const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' }
];

export const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'AU', name: 'Australia' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'CH', name: 'Switzerland' }
];

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'nl', name: 'Dutch' },
  { code: 'zh', name: 'Chinese' }
];

export const TIMEZONES = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Amsterdam',
  'Europe/Zurich',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Australia/Sydney'
];

export const DATE_FORMATS = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (UK)' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
  { value: 'DD.MM.YYYY', label: 'DD.MM.YYYY (German)' },
  { value: 'DD-MM-YYYY', label: 'DD-MM-YYYY' }
];

export const TIME_FORMATS = [
  { value: '12', label: '12 Hour (AM/PM)' },
  { value: '24', label: '24 Hour' }
];

export const NUMBER_FORMATS = [
  { value: '1,234.56', label: '1,234.56 (US)' },
  { value: '1.234,56', label: '1.234,56 (European)' },
  { value: '1 234,56', label: '1 234,56 (French)' },
  { value: '1\'234.56', label: '1\'234.56 (Swiss)' }
];

export const FISCAL_YEAR_TYPES = [
  { value: 'calendar', label: 'Calendar Year (Jan - Dec)' },
  { value: 'april', label: 'April to March' },
  { value: 'july', label: 'July to June' },
  { value: 'october', label: 'October to September' },
  { value: 'custom', label: 'Custom Period' }
];

export const TAX_SYSTEMS = [
  { value: 'inclusive', label: 'Tax Inclusive Pricing' },
  { value: 'exclusive', label: 'Tax Exclusive Pricing' },
  { value: 'mixed', label: 'Mixed (Both Types)' }
];

export const INVOICE_NUMBERING = [
  { value: 'sequential', label: 'Sequential (1, 2, 3...)' },
  { value: 'yearly', label: 'Yearly Reset (2024001, 2024002...)' },
  { value: 'monthly', label: 'Monthly Reset (202401001, 202401002...)' },
  { value: 'custom', label: 'Custom Format' }
];

export const EMAIL_PROVIDERS = [
  { value: 'smtp', label: 'SMTP Server' },
  { value: 'gmail', label: 'Gmail' },
  { value: 'outlook', label: 'Outlook/Office 365' },
  { value: 'sendgrid', label: 'SendGrid' },
  { value: 'mailgun', label: 'Mailgun' },
  { value: 'ses', label: 'Amazon SES' }
];

export const BACKUP_FREQUENCIES = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'manual', label: 'Manual Only' }
];

export const EXPORT_FORMATS = [
  { value: 'csv', label: 'CSV' },
  { value: 'excel', label: 'Excel (.xlsx)' },
  { value: 'pdf', label: 'PDF' },
  { value: 'json', label: 'JSON' },
  { value: 'xml', label: 'XML' }
];

export const SESSION_TIMEOUTS = [
  { value: 30, label: '30 minutes' },
  { value: 60, label: '1 hour' },
  { value: 120, label: '2 hours' },
  { value: 240, label: '4 hours' },
  { value: 480, label: '8 hours' },
  { value: 0, label: 'Never expire' }
];

export const PASSWORD_POLICIES = [
  { value: 'basic', label: 'Basic (6+ characters)' },
  { value: 'standard', label: 'Standard (8+ chars, mixed case)' },
  { value: 'strong', label: 'Strong (12+ chars, numbers, symbols)' },
  { value: 'enterprise', label: 'Enterprise (16+ chars, all requirements)' }
];

export const AUDIT_RETENTION = [
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
  { value: 180, label: '6 months' },
  { value: 365, label: '1 year' },
  { value: 1095, label: '3 years' },
  { value: 2555, label: '7 years' },
  { value: 0, label: 'Keep forever' }
];

export const NOTIFICATION_TYPES = [
  {
    id: 'invoice_created',
    name: 'Invoice Created',
    description: 'When a new invoice is created',
    category: 'invoicing'
  },
  {
    id: 'invoice_paid',
    name: 'Invoice Paid',
    description: 'When an invoice is marked as paid',
    category: 'invoicing'
  },
  {
    id: 'invoice_overdue',
    name: 'Invoice Overdue',
    description: 'When an invoice becomes overdue',
    category: 'invoicing'
  },
  {
    id: 'payment_received',
    name: 'Payment Received',
    description: 'When a payment is recorded',
    category: 'payments'
  },
  {
    id: 'expense_submitted',
    name: 'Expense Submitted',
    description: 'When an expense is submitted for approval',
    category: 'expenses'
  },
  {
    id: 'low_stock',
    name: 'Low Stock Alert',
    description: 'When inventory falls below minimum levels',
    category: 'inventory'
  },
  {
    id: 'user_login',
    name: 'User Login',
    description: 'When a user logs into the system',
    category: 'security'
  },
  {
    id: 'backup_completed',
    name: 'Backup Completed',
    description: 'When scheduled backup is completed',
    category: 'system'
  }
];

export const INTEGRATION_SERVICES = [
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Payment processing',
    category: 'payments',
    icon: 'CreditCard'
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Payment processing',
    category: 'payments',
    icon: 'CreditCard'
  },
  {
    id: 'quickbooks',
    name: 'QuickBooks',
    description: 'Accounting software integration',
    category: 'accounting',
    icon: 'Calculator'
  },
  {
    id: 'xero',
    name: 'Xero',
    description: 'Accounting software integration',
    category: 'accounting',
    icon: 'Calculator'
  },
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'E-commerce platform',
    category: 'ecommerce',
    icon: 'ShoppingCart'
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    description: 'Email marketing',
    category: 'marketing',
    icon: 'Mail'
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Team communication',
    category: 'communication',
    icon: 'MessageSquare'
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    description: 'File storage and sync',
    category: 'storage',
    icon: 'Cloud'
  }
];

export const DEFAULT_SETTINGS = {
  company: {
    name: '',
    email: '',
    phone: '',
    website: '',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'US'
    },
    taxId: '',
    registrationNumber: '',
    logo: null,
    currency: 'USD',
    language: 'en',
    timezone: 'America/New_York'
  },
  financial: {
    fiscalYearType: 'calendar',
    fiscalYearStart: '01-01',
    taxSystem: 'exclusive',
    defaultTaxRate: 10,
    currencyDisplayFormat: '$1,234.56',
    numberFormat: '1,234.56',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12'
  },
  invoicing: {
    numberingScheme: 'sequential',
    invoicePrefix: 'INV-',
    estimatePrefix: 'EST-',
    nextInvoiceNumber: 1,
    nextEstimateNumber: 1,
    defaultPaymentTerms: 'Net 30',
    defaultNotes: '',
    showLogo: true,
    showTaxNumber: true,
    autoSend: false
  },
  users: {
    sessionTimeout: 60,
    passwordPolicy: 'standard',
    requireTwoFactor: false,
    allowApiAccess: false,
    auditRetention: 365
  },
  notifications: {
    emailEnabled: true,
    smsEnabled: false,
    enabledTypes: ['invoice_overdue', 'payment_received']
  },
  integrations: {
    enabled: {},
    configurations: {}
  },
  backup: {
    enabled: true,
    frequency: 'weekly',
    retention: 30,
    includeFiles: true,
    autoExport: false,
    exportFormat: 'json'
  },
  advanced: {
    debugMode: false,
    apiRateLimit: 1000,
    maintenanceMode: false,
    customCSS: '',
    webhookUrl: ''
  }
};

export const TEMPLATE_VARIABLES = [
  { variable: '{company_name}', description: 'Company name' },
  { variable: '{company_email}', description: 'Company email address' },
  { variable: '{company_phone}', description: 'Company phone number' },
  { variable: '{company_address}', description: 'Company address' },
  { variable: '{invoice_number}', description: 'Invoice number' },
  { variable: '{invoice_date}', description: 'Invoice date' },
  { variable: '{due_date}', description: 'Invoice due date' },
  { variable: '{customer_name}', description: 'Customer name' },
  { variable: '{customer_email}', description: 'Customer email' },
  { variable: '{amount}', description: 'Invoice amount' },
  { variable: '{balance}', description: 'Outstanding balance' }
];