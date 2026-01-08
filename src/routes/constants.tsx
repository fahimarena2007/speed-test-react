// Route path constants
export const ROUTES = {
  // Authentication
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  
  // Main App
  DASHBOARD: '/dashboard',
  
  // Sales
  CUSTOMERS: '/customers',
  CUSTOMER_DETAIL: '/customers/:id',
  ESTIMATES: '/estimates',
  ESTIMATE_NEW: '/estimates/new',
  ESTIMATE_EDIT: '/estimates/edit/:id',
  ESTIMATE_DETAIL: '/estimates/:id',
  INVOICES: '/invoices',
  INVOICE_NEW: '/invoices/new',
  INVOICE_EDIT: '/invoices/edit/:id',
  INVOICE_DETAIL: '/invoices/:id',
  PAYMENTS: '/payments',
  PAYMENT_NEW: '/payments/new',
  PAYMENT_EDIT: '/payments/edit/:id',
  PAYMENT_DETAIL: '/payments/:id',
  
  // Purchases
  VENDORS: '/vendors',
  VENDOR_NEW: '/vendors/new',
  VENDOR_EDIT: '/vendors/edit/:id',
  VENDOR_DETAIL: '/vendors/:id',
  BILLS: '/bills',
  BILL_NEW: '/bills/new',
  BILL_EDIT: '/bills/edit/:id',
  BILL_DETAIL: '/bills/:id',
  PURCHASE_ORDERS: '/purchase-orders',
  PURCHASE_ORDER_NEW: '/purchase-orders/new',
  PURCHASE_ORDER_EDIT: '/purchase-orders/edit/:id',
  PURCHASE_ORDER_DETAIL: '/purchase-orders/:id',
  
  // Banking
  BANK_ACCOUNTS: '/bank-accounts',
  BANK_ACCOUNT_NEW: '/bank-accounts/new',
  BANK_ACCOUNT_EDIT: '/bank-accounts/edit/:id',
  BANK_ACCOUNT_DETAIL: '/bank-accounts/:id',
  RECONCILIATIONS: '/reconciliations',
  RECONCILIATION_NEW: '/reconciliations/new',
  RECONCILIATION_EDIT: '/reconciliations/edit/:id',
  RECONCILIATION_DETAIL: '/reconciliations/:id',
  TRANSFERS: '/transfers',
  TRANSFER_NEW: '/transfers/new',
  TRANSFER_EDIT: '/transfers/edit/:id',
  TRANSFER_DETAIL: '/transfers/:id',
  
  // Inventory
  PRODUCTS: '/products',
  PRODUCT_NEW: '/products/new',
  PRODUCT_EDIT: '/products/edit/:id',
  PRODUCT_DETAIL: '/products/:id',
  STOCK_ADJUSTMENTS: '/stock-adjustments',
  STOCK_ADJUSTMENT_NEW: '/stock-adjustments/new',
  STOCK_ADJUSTMENT_EDIT: '/stock-adjustments/edit/:id',
  STOCK_ADJUSTMENT_DETAIL: '/stock-adjustments/:id',
  
  // Payroll
  EMPLOYEES: '/employees',
  EMPLOYEE_NEW: '/employees/new',
  EMPLOYEE_EDIT: '/employees/edit/:id',
  EMPLOYEE_DETAIL: '/employees/:id',
  PAYROLL: '/payroll',
  PAYROLL_NEW: '/payroll/new',
  PAYROLL_EDIT: '/payroll/edit/:id',
  PAYROLL_DETAIL: '/payroll/:id',
  PAYSLIPS: '/payslips',
  PAYSLIP_DETAIL: '/payslips/:id',
  
  // Projects
  PROJECTS: '/projects',
  PROJECT_NEW: '/projects/new',
  PROJECT_EDIT: '/projects/edit/:id',
  PROJECT_DETAIL: '/projects/:id',
  TIMESHEETS: '/timesheets',
  TIMESHEET_NEW: '/timesheets/new',
  TIMESHEET_EDIT: '/timesheets/edit/:id',
  TIMESHEET_DETAIL: '/timesheets/:id',
  
  // User Management
  USERS: '/users',
  USER_NEW: '/users/new',
  USER_EDIT: '/users/edit/:id',
  USER_DETAIL: '/users/:id',
  ROLES: '/roles',
  ROLE_NEW: '/roles/new',
  ROLE_EDIT: '/roles/edit/:id',
  ROLE_DETAIL: '/roles/:id',
  
  // Audit & Support
  AUDIT: '/audit',
  AUDIT_DETAIL: '/audit/:id',
  HELP: '/help',
  SUPPORT: '/help', // Alias for Help & Support
  
  // Reports & Settings
  REPORTS: '/reports',
  SETTINGS: '/settings'
} as const;

// Navigation helper functions
export const createPath = (template: string, params: Record<string, string | number>): string => {
  let path = template;
  Object.entries(params).forEach(([key, value]) => {
    path = path.replace(`:${key}`, String(value));
  });
  return path;
};