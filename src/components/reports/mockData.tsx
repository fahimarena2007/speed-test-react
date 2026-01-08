// Mock data for financial reports
export const INCOME_STATEMENT_DATA = {
  period: 'January 2024',
  revenue: {
    totalRevenue: 125000,
    salesRevenue: 118000,
    otherRevenue: 7000,
    previousPeriod: 110000,
    change: 13.6
  },
  expenses: {
    totalExpenses: 85000,
    costOfGoodsSold: 45000,
    operatingExpenses: 35000,
    otherExpenses: 5000,
    previousPeriod: 78000,
    change: 9.0
  },
  netIncome: {
    amount: 40000,
    previousPeriod: 32000,
    change: 25.0,
    margin: 32.0
  }
};

export const BALANCE_SHEET_DATA = {
  assets: {
    currentAssets: {
      cash: 45000,
      accountsReceivable: 28000,
      inventory: 35000,
      total: 108000
    },
    fixedAssets: {
      equipment: 85000,
      depreciation: -15000,
      total: 70000
    },
    totalAssets: 178000
  },
  liabilities: {
    currentLiabilities: {
      accountsPayable: 18000,
      shortTermDebt: 12000,
      total: 30000
    },
    longTermLiabilities: {
      longTermDebt: 25000,
      total: 25000
    },
    totalLiabilities: 55000
  },
  equity: {
    retainedEarnings: 98000,
    currentEarnings: 25000,
    totalEquity: 123000
  }
};

export const CASH_FLOW_DATA = [
  { month: 'Jan', operating: 25000, investing: -5000, financing: -3000 },
  { month: 'Feb', operating: 28000, investing: -2000, financing: 0 },
  { month: 'Mar', operating: 32000, investing: -8000, financing: 15000 },
  { month: 'Apr', operating: 29000, investing: -1000, financing: -2000 },
  { month: 'May', operating: 35000, investing: -3000, financing: 0 },
  { month: 'Jun', operating: 38000, investing: -6000, financing: -5000 }
];

export const TRIAL_BALANCE_DATA = [
  { account: 'Cash', debit: 45000, credit: 0, balance: 45000 },
  { account: 'Accounts Receivable', debit: 28000, credit: 0, balance: 28000 },
  { account: 'Inventory', debit: 35000, credit: 0, balance: 35000 },
  { account: 'Equipment', debit: 85000, credit: 0, balance: 85000 },
  { account: 'Accumulated Depreciation', debit: 0, credit: 15000, balance: -15000 },
  { account: 'Accounts Payable', debit: 0, credit: 18000, balance: -18000 },
  { account: 'Revenue', debit: 0, credit: 125000, balance: -125000 },
  { account: 'Cost of Goods Sold', debit: 45000, credit: 0, balance: 45000 },
  { account: 'Operating Expenses', debit: 35000, credit: 0, balance: 35000 }
];

export const SALES_SUMMARY_DATA = {
  totalSales: 125000,
  totalOrders: 342,
  averageOrderValue: 365.50,
  newCustomers: 28,
  previousPeriod: {
    totalSales: 108000,
    totalOrders: 298,
    averageOrderValue: 362.42,
    newCustomers: 23
  }
};

export const TOP_CUSTOMERS_DATA = [
  { name: 'Acme Corporation', sales: 25000, orders: 12, lastOrder: '2024-01-15', status: 'active' },
  { name: 'Global Industries', sales: 22000, orders: 8, lastOrder: '2024-01-12', status: 'active' },
  { name: 'Tech Solutions Ltd', sales: 18500, orders: 15, lastOrder: '2024-01-14', status: 'active' },
  { name: 'Modern Enterprises', sales: 16000, orders: 6, lastOrder: '2024-01-10', status: 'active' },
  { name: 'Digital Dynamics', sales: 14200, orders: 9, lastOrder: '2024-01-13', status: 'active' },
  { name: 'Innovation Inc', sales: 12800, orders: 7, lastOrder: '2024-01-11', status: 'pending' },
  { name: 'Future Systems', sales: 11500, orders: 5, lastOrder: '2024-01-09', status: 'active' },
  { name: 'Smart Solutions', sales: 10200, orders: 8, lastOrder: '2024-01-08', status: 'overdue' }
];

export const PURCHASE_SUMMARY_DATA = {
  totalPurchases: 85000,
  totalOrders: 156,
  averageOrderValue: 544.87,
  activeVendors: 24,
  previousPeriod: {
    totalPurchases: 78000,
    totalOrders: 142,
    averageOrderValue: 549.30,
    activeVendors: 22
  }
};

export const TOP_VENDORS_DATA = [
  { name: 'Office Supply Co', purchases: 15000, orders: 24, lastOrder: '2024-01-15', status: 'active', paymentTerms: 'Net 30' },
  { name: 'Tech Equipment Ltd', purchases: 12500, orders: 8, lastOrder: '2024-01-12', status: 'active', paymentTerms: 'Net 15' },
  { name: 'Industrial Materials', purchases: 10800, orders: 15, lastOrder: '2024-01-14', status: 'active', paymentTerms: 'Net 30' },
  { name: 'Professional Services', purchases: 9600, orders: 12, lastOrder: '2024-01-10', status: 'active', paymentTerms: 'Due on Receipt' },
  { name: 'Manufacturing Parts', purchases: 8200, orders: 9, lastOrder: '2024-01-13', status: 'active', paymentTerms: 'Net 45' },
  { name: 'Software Solutions', purchases: 7800, orders: 6, lastOrder: '2024-01-11', status: 'pending', paymentTerms: 'Net 30' },
  { name: 'Logistics Partner', purchases: 6500, orders: 18, lastOrder: '2024-01-09', status: 'active', paymentTerms: 'Net 15' },
  { name: 'Utilities & Services', purchases: 5200, orders: 12, lastOrder: '2024-01-08', status: 'overdue', paymentTerms: 'Net 30' }
];

export const TAX_SUMMARY_DATA = {
  currentPeriod: {
    salesTax: 7800,
    purchaseTax: 4200,
    netTaxLiability: 3600,
    filingDue: '2024-02-15'
  },
  previousPeriod: {
    salesTax: 7200,
    purchaseTax: 3900,
    netTaxLiability: 3300
  },
  yearToDate: {
    salesTax: 45600,
    purchaseTax: 24800,
    netTaxLiability: 20800
  }
};

export const CUSTOM_REPORTS_DATA = [
  {
    id: '1',
    name: 'Monthly Customer Revenue',
    description: 'Revenue breakdown by customer for monthly analysis',
    category: 'Sales',
    fields: ['Customer', 'Invoice Date', 'Amount', 'Payment Status'],
    filters: [{ field: 'Date Range', value: 'Last 30 days' }],
    schedule: 'Monthly',
    lastRun: '2024-01-01',
    nextRun: '2024-02-01',
    createdBy: 'John Doe',
    createdDate: '2023-12-15',
    status: 'active',
    emails: ['john.doe@example.com'],
    format: 'pdf',
    time: '09:00'
  },
  {
    id: '2',
    name: 'Vendor Payment Summary',
    description: 'Outstanding payments to vendors with aging analysis',
    category: 'Purchases',
    fields: ['Vendor', 'Bill Date', 'Due Date', 'Amount', 'Days Overdue'],
    filters: [{ field: 'Status', value: 'Unpaid' }],
    schedule: 'Weekly',
    lastRun: '2024-01-08',
    nextRun: '2024-01-15',
    createdBy: 'Jane Smith',
    createdDate: '2023-11-22',
    status: 'active',
    emails: ['jane.smith@example.com', 'finance@example.com'],
    format: 'csv',
    time: '10:30'
  },
  {
    id: '3',
    name: 'Quarterly Tax Summary',
    description: 'Comprehensive tax analysis for quarterly filing',
    category: 'Tax',
    fields: ['Period', 'Sales Tax', 'Purchase Tax', 'Net Tax'],
    filters: [{ field: 'Quarter', value: 'Q4 2023' }],
    schedule: 'Quarterly',
    lastRun: '2023-12-31',
    nextRun: '2024-03-31',
    createdBy: 'Admin',
    createdDate: '2023-10-01',
    status: 'active',
    emails: ['admin@example.com', 'auditor@example.com'],
    format: 'excel',
    time: '11:00'
  }
];