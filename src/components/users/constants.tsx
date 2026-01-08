export const USER_STATUSES = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'pending', label: 'Pending Activation' },
  { value: 'locked', label: 'Locked' }
];

export const USER_TYPES = [
  { value: 'admin', label: 'Administrator' },
  { value: 'manager', label: 'Manager' },
  { value: 'employee', label: 'Employee' },
  { value: 'accountant', label: 'Accountant' },
  { value: 'client', label: 'Client' },
  { value: 'vendor', label: 'Vendor' },
  { value: 'guest', label: 'Guest' }
];

export const DEPARTMENTS = [
  'Administration',
  'Accounting',
  'Sales',
  'Marketing',
  'Development',
  'Design',
  'Support',
  'Human Resources',
  'Operations',
  'Finance',
  'Legal',
  'IT'
];

export const ACCESS_LEVELS = [
  { value: 'full', label: 'Full Access' },
  { value: 'read_write', label: 'Read & Write' },
  { value: 'read_only', label: 'Read Only' },
  { value: 'no_access', label: 'No Access' }
];

export const PERMISSION_MODULES = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    description: 'Access to main dashboard and analytics',
    permissions: ['view']
  },
  {
    id: 'sales',
    name: 'Sales Management',
    description: 'Customers, invoices, estimates, payments',
    permissions: ['view', 'create', 'edit', 'delete', 'approve']
  },
  {
    id: 'purchases',
    name: 'Purchase Management', 
    description: 'Vendors, bills, purchase orders',
    permissions: ['view', 'create', 'edit', 'delete', 'approve']
  },
  {
    id: 'banking',
    name: 'Banking & Finance',
    description: 'Bank accounts, reconciliation, transfers',
    permissions: ['view', 'create', 'edit', 'delete', 'reconcile']
  },
  {
    id: 'inventory',
    name: 'Inventory Management',
    description: 'Products, stock adjustments, inventory tracking',
    permissions: ['view', 'create', 'edit', 'delete', 'adjust']
  },
  {
    id: 'payroll',
    name: 'Payroll & HR',
    description: 'Employees, payroll runs, pay slips',
    permissions: ['view', 'create', 'edit', 'delete', 'process']
  },
  {
    id: 'projects',
    name: 'Project Management',
    description: 'Projects, timesheets, time tracking',
    permissions: ['view', 'create', 'edit', 'delete', 'approve']
  },
  {
    id: 'users',
    name: 'User Management',
    description: 'Users, roles, permissions',
    permissions: ['view', 'create', 'edit', 'delete', 'manage_roles']
  },
  {
    id: 'reports',
    name: 'Reports & Analytics',
    description: 'Financial reports, analytics, exports',
    permissions: ['view', 'export', 'schedule']
  },
  {
    id: 'settings',
    name: 'System Settings',
    description: 'Application configuration, preferences',
    permissions: ['view', 'edit', 'configure']
  },
  {
    id: 'audit',
    name: 'Audit & Compliance',
    description: 'Audit logs, compliance tracking',
    permissions: ['view', 'export']
  }
];

export const ROLE_TYPES = [
  { value: 'system', label: 'System Role' },
  { value: 'custom', label: 'Custom Role' },
  { value: 'department', label: 'Department Role' },
  { value: 'project', label: 'Project Role' }
];

export const DEFAULT_ROLES = [
  {
    id: 'admin',
    name: 'Administrator',
    description: 'Full system access with all permissions',
    type: 'system',
    isDefault: true,
    permissions: {} // Full access to all modules
  },
  {
    id: 'manager',
    name: 'Manager',
    description: 'Management level access with approval permissions',
    type: 'system',
    isDefault: true,
    permissions: {}
  },
  {
    id: 'accountant',
    name: 'Accountant',
    description: 'Financial and accounting access',
    type: 'system',
    isDefault: true,
    permissions: {}
  },
  {
    id: 'employee',
    name: 'Employee',
    description: 'Basic employee access for timesheets and projects',
    type: 'system',
    isDefault: true,
    permissions: {}
  },
  {
    id: 'client',
    name: 'Client',
    description: 'Limited client access to invoices and projects',
    type: 'system',
    isDefault: true,
    permissions: {}
  }
];

export const PASSWORD_POLICIES = [
  { value: 'weak', label: 'Weak (6+ characters)' },
  { value: 'medium', label: 'Medium (8+ chars, mixed case)' },
  { value: 'strong', label: 'Strong (12+ chars, mixed case, numbers, symbols)' },
  { value: 'very_strong', label: 'Very Strong (16+ chars, all requirements)' }
];

export const SESSION_TIMEOUTS = [
  { value: 15, label: '15 minutes' },
  { value: 30, label: '30 minutes' },
  { value: 60, label: '1 hour' },
  { value: 120, label: '2 hours' },
  { value: 240, label: '4 hours' },
  { value: 480, label: '8 hours' },
  { value: 0, label: 'Never' }
];

export const TWO_FACTOR_METHODS = [
  { value: 'none', label: 'Disabled' },
  { value: 'sms', label: 'SMS' },
  { value: 'email', label: 'Email' },
  { value: 'app', label: 'Authenticator App' }
];

export const USER_ACTIVITY_TYPES = [
  'login',
  'logout',
  'password_change',
  'role_change',
  'account_locked',
  'account_unlocked',
  'permission_change',
  'profile_update',
  'failed_login',
  'session_timeout'
];

export const INVITATION_STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'expired', label: 'Expired' },
  { value: 'revoked', label: 'Revoked' }
];

export const NOTIFICATION_PREFERENCES = [
  {
    id: 'email_notifications',
    name: 'Email Notifications',
    description: 'Receive notifications via email'
  },
  {
    id: 'invoice_notifications',
    name: 'Invoice Notifications',
    description: 'Notifications for invoice status changes'
  },
  {
    id: 'payment_notifications',
    name: 'Payment Notifications',
    description: 'Notifications for payment receipts'
  },
  {
    id: 'project_notifications',
    name: 'Project Notifications',
    description: 'Notifications for project updates'
  },
  {
    id: 'timesheet_notifications',
    name: 'Timesheet Notifications',
    description: 'Notifications for timesheet approvals'
  },
  {
    id: 'system_notifications',
    name: 'System Notifications',
    description: 'System maintenance and updates'
  }
];

export const USER_PREFERENCES = [
  {
    id: 'timezone',
    name: 'Timezone',
    type: 'select',
    options: [
      'UTC',
      'America/New_York',
      'America/Los_Angeles',
      'Europe/London',
      'Europe/Paris',
      'Asia/Tokyo',
      'Australia/Sydney'
    ]
  },
  {
    id: 'date_format',
    name: 'Date Format',
    type: 'select',
    options: ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']
  },
  {
    id: 'time_format',
    name: 'Time Format',
    type: 'select',
    options: ['12 Hour', '24 Hour']
  },
  {
    id: 'currency',
    name: 'Default Currency',
    type: 'select',
    options: ['USD', 'EUR', 'GBP', 'CAD', 'AUD']
  },
  {
    id: 'language',
    name: 'Language',
    type: 'select',
    options: ['English', 'Spanish', 'French', 'German']
  },
  {
    id: 'theme',
    name: 'Theme',
    type: 'select',
    options: ['Light', 'Dark', 'Auto']
  }
];

export const API_PERMISSIONS = [
  { value: 'read', label: 'Read Access' },
  { value: 'write', label: 'Write Access' },
  { value: 'delete', label: 'Delete Access' },
  { value: 'admin', label: 'Admin Access' }
];

export const IP_RESTRICTIONS = [
  { value: 'none', label: 'No Restrictions' },
  { value: 'whitelist', label: 'Whitelist Only' },
  { value: 'blacklist', label: 'Blacklist Blocked' }
];