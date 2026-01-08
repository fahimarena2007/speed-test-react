// Report categories and metadata
export const REPORT_CATEGORIES = [
  {
    id: 'financial',
    title: 'Financial Reports',
    description: 'Core financial statements and analysis',
    color: 'bg-blue-500',
    count: 8,
    reports: [
      { name: 'Income Statement', description: 'Revenue and expenses overview', popular: true },
      { name: 'Balance Sheet', description: 'Assets, liabilities, and equity', popular: true },
      { name: 'Cash Flow Statement', description: 'Cash inflows and outflows', popular: true },
      { name: 'Trial Balance', description: 'Account balances verification' },
      { name: 'General Ledger', description: 'Complete transaction history' },
      { name: 'Chart of Accounts', description: 'Account structure overview' },
      { name: 'Budget vs Actual', description: 'Performance against budget' },
      { name: 'Financial Ratios', description: 'Key performance indicators' }
    ]
  },
  {
    id: 'sales',
    title: 'Sales Reports',
    description: 'Customer and revenue analysis',
    color: 'bg-green-500',
    count: 6,
    reports: [
      { name: 'Sales Summary', description: 'Overall sales performance', popular: true },
      { name: 'Customer Aging', description: 'Outstanding customer balances', popular: true },
      { name: 'Sales by Customer', description: 'Revenue breakdown by customer' },
      { name: 'Sales by Product', description: 'Product performance analysis' },
      { name: 'Payment Summary', description: 'Payment collection overview' },
      { name: 'Sales Tax Report', description: 'Tax collected on sales' }
    ]
  },
  {
    id: 'purchases',
    title: 'Purchase Reports',
    description: 'Vendor and expense analysis',
    color: 'bg-orange-500',
    count: 5,
    reports: [
      { name: 'Purchase Summary', description: 'Overall purchase analysis' },
      { name: 'Vendor Aging', description: 'Outstanding vendor balances', popular: true },
      { name: 'Expense Report', description: 'Detailed expense breakdown' },
      { name: 'Purchase by Vendor', description: 'Spending by vendor analysis' },
      { name: 'Purchase Tax Report', description: 'Tax paid on purchases' }
    ]
  },
  {
    id: 'tax',
    title: 'Tax Reports',
    description: 'Tax compliance and filing',
    color: 'bg-purple-500',
    count: 4,
    reports: [
      { name: 'VAT Return', description: 'Value Added Tax filing report' },
      { name: 'Tax Summary', description: 'Overall tax liability overview' },
      { name: 'Tax by Period', description: 'Tax analysis by time period' },
      { name: 'Tax Audit Report', description: 'Detailed tax audit trail' }
    ]
  },
  {
    id: 'custom',
    title: 'Custom Reports',
    description: 'Build your own reports',
    color: 'bg-gray-500',
    count: 3,
    reports: [
      { name: 'Report Builder', description: 'Create custom reports', popular: true },
      { name: 'Saved Reports', description: 'Your saved custom reports' },
      { name: 'Scheduled Reports', description: 'Automated report delivery' }
    ]
  }
];

export const QUICK_STATS = [
  { label: 'Total Reports', value: '26', color: 'text-blue-600' },
  { label: 'Generated Today', value: '12', color: 'text-green-600' },
  { label: 'Scheduled', value: '5', color: 'text-orange-600' },
  { label: 'Favorites', value: '8', color: 'text-purple-600' }
];

export const CHART_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

// Custom Report Builder Constants
export const REPORT_FIELDS = {
  sales: [
    { id: 'customer_name', label: 'Customer Name', type: 'text' },
    { id: 'invoice_date', label: 'Invoice Date', type: 'date' },
    { id: 'amount', label: 'Amount', type: 'currency' },
    { id: 'payment_status', label: 'Payment Status', type: 'select' },
    { id: 'sales_rep', label: 'Sales Rep', type: 'text' },
    { id: 'product', label: 'Product', type: 'text' }
  ],
  purchases: [
    { id: 'vendor_name', label: 'Vendor Name', type: 'text' },
    { id: 'bill_date', label: 'Bill Date', type: 'date' },
    { id: 'due_date', label: 'Due Date', type: 'date' },
    { id: 'amount', label: 'Amount', type: 'currency' },
    { id: 'status', label: 'Status', type: 'select' },
    { id: 'category', label: 'Category', type: 'text' }
  ],
  financial: [
    { id: 'account_name', label: 'Account Name', type: 'text' },
    { id: 'account_type', label: 'Account Type', type: 'select' },
    { id: 'debit', label: 'Debit', type: 'currency' },
    { id: 'credit', label: 'Credit', type: 'currency' },
    { id: 'balance', label: 'Balance', type: 'currency' },
    { id: 'period', label: 'Period', type: 'date' }
  ]
};

export const FILTER_OPERATORS = [
  { value: 'equals', label: 'Equals' },
  { value: 'not_equals', label: 'Does not equal' },
  { value: 'contains', label: 'Contains' },
  { value: 'starts_with', label: 'Starts with' },
  { value: 'ends_with', label: 'Ends with' },
  { value: 'greater_than', label: 'Greater than' },
  { value: 'less_than', label: 'Less than' },
  { value: 'between', label: 'Between' }
];

export const SCHEDULE_OPTIONS = [
  { value: 'manual', label: 'Manual' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' }
];