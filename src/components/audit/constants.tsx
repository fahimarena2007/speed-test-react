export const AUDIT_EVENT_TYPES = [
  // Authentication Events
  'user_login',
  'user_logout',
  'login_failed',
  'password_changed',
  'password_reset_requested',
  'password_reset_completed',
  'two_factor_enabled',
  'two_factor_disabled',
  'account_locked',
  'account_unlocked',
  
  // User Management Events
  'user_created',
  'user_updated',
  'user_deleted',
  'user_activated',
  'user_deactivated',
  'user_role_changed',
  'role_created',
  'role_updated',
  'role_deleted',
  'permissions_changed',
  
  // Sales Events
  'customer_created',
  'customer_updated',
  'customer_deleted',
  'invoice_created',
  'invoice_updated',
  'invoice_deleted',
  'invoice_sent',
  'invoice_paid',
  'invoice_voided',
  'estimate_created',
  'estimate_updated',
  'estimate_deleted',
  'estimate_sent',
  'estimate_accepted',
  'estimate_declined',
  'payment_created',
  'payment_updated',
  'payment_deleted',
  
  // Purchase Events
  'vendor_created',
  'vendor_updated',
  'vendor_deleted',
  'bill_created',
  'bill_updated',
  'bill_deleted',
  'bill_paid',
  'purchase_order_created',
  'purchase_order_updated',
  'purchase_order_deleted',
  'purchase_order_sent',
  'purchase_order_received',
  
  // Banking Events
  'bank_account_created',
  'bank_account_updated',
  'bank_account_deleted',
  'bank_transaction_created',
  'bank_transaction_updated',
  'bank_transaction_deleted',
  'reconciliation_started',
  'reconciliation_completed',
  'transfer_created',
  'transfer_updated',
  'transfer_deleted',
  
  // Inventory Events
  'product_created',
  'product_updated',
  'product_deleted',
  'stock_adjustment_created',
  'stock_adjustment_updated',
  'stock_adjustment_deleted',
  'low_stock_alert',
  'stock_reorder_triggered',
  
  // Payroll Events
  'employee_created',
  'employee_updated',
  'employee_deleted',
  'payroll_run_created',
  'payroll_run_processed',
  'payroll_run_deleted',
  'payslip_generated',
  'payslip_sent',
  'salary_changed',
  
  // Project Events
  'project_created',
  'project_updated',
  'project_deleted',
  'timesheet_created',
  'timesheet_updated',
  'timesheet_deleted',
  'timesheet_approved',
  'timesheet_rejected',
  'project_completed',
  
  // System Events
  'settings_updated',
  'backup_created',
  'backup_restored',
  'data_exported',
  'data_imported',
  'system_maintenance_started',
  'system_maintenance_completed',
  'integration_connected',
  'integration_disconnected',
  'api_key_generated',
  'api_key_revoked',
  
  // Security Events
  'suspicious_activity_detected',
  'unauthorized_access_attempt',
  'data_breach_detected',
  'security_policy_changed',
  'audit_log_accessed',
  'audit_log_exported',
  
  // Financial Events
  'tax_calculation_updated',
  'financial_report_generated',
  'fiscal_year_closed',
  'currency_rate_updated',
  'chart_of_accounts_modified'
];

export const AUDIT_CATEGORIES = [
  { value: 'authentication', label: 'Authentication', color: 'bg-blue-100 text-blue-800' },
  { value: 'user_management', label: 'User Management', color: 'bg-purple-100 text-purple-800' },
  { value: 'sales', label: 'Sales', color: 'bg-green-100 text-green-800' },
  { value: 'purchases', label: 'Purchases', color: 'bg-orange-100 text-orange-800' },
  { value: 'banking', label: 'Banking', color: 'bg-indigo-100 text-indigo-800' },
  { value: 'inventory', label: 'Inventory', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'payroll', label: 'Payroll', color: 'bg-pink-100 text-pink-800' },
  { value: 'projects', label: 'Projects', color: 'bg-cyan-100 text-cyan-800' },
  { value: 'system', label: 'System', color: 'bg-gray-100 text-gray-800' },
  { value: 'security', label: 'Security', color: 'bg-red-100 text-red-800' },
  { value: 'financial', label: 'Financial', color: 'bg-emerald-100 text-emerald-800' }
];

export const AUDIT_SEVERITY_LEVELS = [
  { value: 'info', label: 'Info', color: 'bg-blue-100 text-blue-800', icon: 'Info' },
  { value: 'warning', label: 'Warning', color: 'bg-yellow-100 text-yellow-800', icon: 'AlertTriangle' },
  { value: 'error', label: 'Error', color: 'bg-red-100 text-red-800', icon: 'AlertCircle' },
  { value: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800', icon: 'AlertOctagon' }
];

export const AUDIT_RESULT_TYPES = [
  { value: 'success', label: 'Success', color: 'bg-green-100 text-green-800' },
  { value: 'failure', label: 'Failure', color: 'bg-red-100 text-red-800' },
  { value: 'partial', label: 'Partial', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-gray-100 text-gray-800' }
];

export const TIME_RANGES = [
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: 'last_7_days', label: 'Last 7 days' },
  { value: 'last_30_days', label: 'Last 30 days' },
  { value: 'last_90_days', label: 'Last 90 days' },
  { value: 'this_month', label: 'This month' },
  { value: 'last_month', label: 'Last month' },
  { value: 'this_year', label: 'This year' },
  { value: 'custom', label: 'Custom range' }
];

export const EXPORT_FORMATS = [
  { value: 'csv', label: 'CSV', icon: 'FileText' },
  { value: 'excel', label: 'Excel', icon: 'FileSpreadsheet' },
  { value: 'pdf', label: 'PDF', icon: 'FileType' },
  { value: 'json', label: 'JSON', icon: 'Code' }
];

export const COMPLIANCE_FRAMEWORKS = [
  { value: 'sox', label: 'Sarbanes-Oxley (SOX)' },
  { value: 'gdpr', label: 'GDPR' },
  { value: 'hipaa', label: 'HIPAA' },
  { value: 'pci_dss', label: 'PCI DSS' },
  { value: 'iso27001', label: 'ISO 27001' },
  { value: 'gaap', label: 'GAAP' },
  { value: 'ifrs', label: 'IFRS' }
];

export const AUDIT_RETENTION_POLICIES = [
  { value: 90, label: '90 days' },
  { value: 180, label: '6 months' },
  { value: 365, label: '1 year' },
  { value: 1095, label: '3 years' },
  { value: 2555, label: '7 years' },
  { value: 3650, label: '10 years' },
  { value: 0, label: 'Indefinite' }
];

// Map event types to categories
export const EVENT_CATEGORY_MAP: { [key: string]: string } = {
  // Authentication
  'user_login': 'authentication',
  'user_logout': 'authentication',
  'login_failed': 'authentication',
  'password_changed': 'authentication',
  'password_reset_requested': 'authentication',
  'password_reset_completed': 'authentication',
  'two_factor_enabled': 'authentication',
  'two_factor_disabled': 'authentication',
  'account_locked': 'authentication',
  'account_unlocked': 'authentication',
  
  // User Management
  'user_created': 'user_management',
  'user_updated': 'user_management',
  'user_deleted': 'user_management',
  'user_activated': 'user_management',
  'user_deactivated': 'user_management',
  'user_role_changed': 'user_management',
  'role_created': 'user_management',
  'role_updated': 'user_management',
  'role_deleted': 'user_management',
  'permissions_changed': 'user_management',
  
  // Sales
  'customer_created': 'sales',
  'customer_updated': 'sales',
  'customer_deleted': 'sales',
  'invoice_created': 'sales',
  'invoice_updated': 'sales',
  'invoice_deleted': 'sales',
  'invoice_sent': 'sales',
  'invoice_paid': 'sales',
  'invoice_voided': 'sales',
  'estimate_created': 'sales',
  'estimate_updated': 'sales',
  'estimate_deleted': 'sales',
  'estimate_sent': 'sales',
  'estimate_accepted': 'sales',
  'estimate_declined': 'sales',
  'payment_created': 'sales',
  'payment_updated': 'sales',
  'payment_deleted': 'sales',
  
  // And so on for other categories...
};

export const RISK_LEVELS = [
  { value: 'low', label: 'Low Risk', color: 'bg-green-100 text-green-800' },
  { value: 'medium', label: 'Medium Risk', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'high', label: 'High Risk', color: 'bg-orange-100 text-orange-800' },
  { value: 'critical', label: 'Critical Risk', color: 'bg-red-100 text-red-800' }
];

export const ALERT_RULES = [
  {
    id: 'multiple_failed_logins',
    name: 'Multiple Failed Logins',
    description: 'Alert when user has multiple failed login attempts',
    threshold: 5,
    timeWindow: '15 minutes',
    severity: 'warning'
  },
  {
    id: 'suspicious_ip_access',
    name: 'Suspicious IP Access',
    description: 'Alert when login from new/suspicious IP address',
    severity: 'warning'
  },
  {
    id: 'privilege_escalation',
    name: 'Privilege Escalation',
    description: 'Alert when user permissions are elevated',
    severity: 'critical'
  },
  {
    id: 'large_data_export',
    name: 'Large Data Export',
    description: 'Alert when large amounts of data are exported',
    threshold: 10000,
    severity: 'warning'
  },
  {
    id: 'admin_action_outside_hours',
    name: 'Admin Action Outside Hours',
    description: 'Alert when admin actions performed outside business hours',
    severity: 'warning'
  }
];

export const COMPLIANCE_EVENTS = {
  sox: [
    'financial_report_generated',
    'fiscal_year_closed',
    'invoice_created',
    'invoice_updated',
    'invoice_deleted',
    'payment_created',
    'settings_updated'
  ],
  gdpr: [
    'user_created',
    'user_updated',
    'user_deleted',
    'data_exported',
    'data_imported',
    'customer_created',
    'customer_updated',
    'customer_deleted'
  ],
  pci_dss: [
    'payment_created',
    'payment_updated',
    'payment_deleted',
    'customer_created',
    'customer_updated',
    'security_policy_changed'
  ]
};