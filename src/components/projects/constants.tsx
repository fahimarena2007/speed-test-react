export const PROJECT_STATUSES = [
  { value: 'planning', label: 'Planning' },
  { value: 'active', label: 'Active' },
  { value: 'on_hold', label: 'On Hold' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' }
];

export const PROJECT_TYPES = [
  { value: 'fixed_price', label: 'Fixed Price' },
  { value: 'time_material', label: 'Time & Material' },
  { value: 'retainer', label: 'Retainer' },
  { value: 'internal', label: 'Internal' },
  { value: 'pro_bono', label: 'Pro Bono' }
];

export const PROJECT_PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'urgent', label: 'Urgent' }
];

export const BILLING_TYPES = [
  { value: 'billable', label: 'Billable' },
  { value: 'non_billable', label: 'Non-Billable' },
  { value: 'internal', label: 'Internal' }
];

export const TIMESHEET_STATUSES = [
  { value: 'draft', label: 'Draft' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'billed', label: 'Billed' }
];

export const TIME_ENTRY_TYPES = [
  { value: 'regular', label: 'Regular Time' },
  { value: 'overtime', label: 'Overtime' },
  { value: 'holiday', label: 'Holiday' },
  { value: 'sick', label: 'Sick Leave' },
  { value: 'vacation', label: 'Vacation' },
  { value: 'personal', label: 'Personal Time' },
  { value: 'training', label: 'Training' },
  { value: 'meeting', label: 'Meeting' }
];

export const TASK_CATEGORIES = [
  'Development',
  'Design',
  'Testing',
  'Documentation',
  'Meeting',
  'Research',
  'Review',
  'Planning',
  'Support',
  'Training',
  'Administration',
  'Other'
];

export const PROJECT_ROLES = [
  { value: 'project_manager', label: 'Project Manager' },
  { value: 'team_lead', label: 'Team Lead' },
  { value: 'developer', label: 'Developer' },
  { value: 'designer', label: 'Designer' },
  { value: 'tester', label: 'Tester' },
  { value: 'consultant', label: 'Consultant' },
  { value: 'client', label: 'Client' }
];

export const APPROVAL_LEVELS = [
  { value: 'manager', label: 'Manager Approval' },
  { value: 'client', label: 'Client Approval' },
  { value: 'auto', label: 'Auto Approve' }
];

export const BUDGET_TYPES = [
  { value: 'hours', label: 'Hours Budget' },
  { value: 'cost', label: 'Cost Budget' },
  { value: 'both', label: 'Both' }
];

export const RATE_TYPES = [
  { value: 'standard', label: 'Standard Rate' },
  { value: 'project_specific', label: 'Project Specific' },
  { value: 'role_based', label: 'Role Based' }
];

export const TIME_FORMATS = [
  { value: 'decimal', label: 'Decimal (8.5)' },
  { value: 'time', label: 'Time (8:30)' }
];

export const INVOICE_FREQUENCIES = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'bi_weekly', label: 'Bi-Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'milestone', label: 'Milestone Based' },
  { value: 'on_completion', label: 'On Completion' }
];