export const formatTimestamp = (timestamp: string | Date): string => {
  const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
};

export const formatTimeAgo = (timestamp: string | Date): string => {
  const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  if (diffInSeconds < 2419200) return `${Math.floor(diffInSeconds / 604800)} weeks ago`;
  
  return formatTimestamp(date);
};

export const generateAuditId = (): string => {
  return `AUD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

export const getEventCategory = (eventType: string): string => {
  // Authentication events
  if (['user_login', 'user_logout', 'login_failed', 'password_changed', 'two_factor_enabled'].includes(eventType)) {
    return 'authentication';
  }
  
  // User management events
  if (['user_created', 'user_updated', 'user_deleted', 'role_created', 'permissions_changed'].includes(eventType)) {
    return 'user_management';
  }
  
  // Sales events
  if (['customer_created', 'invoice_created', 'payment_created', 'estimate_created'].includes(eventType)) {
    return 'sales';
  }
  
  // Purchase events
  if (['vendor_created', 'bill_created', 'purchase_order_created'].includes(eventType)) {
    return 'purchases';
  }
  
  // Banking events
  if (['bank_account_created', 'reconciliation_started', 'transfer_created'].includes(eventType)) {
    return 'banking';
  }
  
  // System events
  if (['settings_updated', 'backup_created', 'data_exported', 'system_maintenance_started'].includes(eventType)) {
    return 'system';
  }
  
  // Security events
  if (['suspicious_activity_detected', 'unauthorized_access_attempt', 'security_policy_changed'].includes(eventType)) {
    return 'security';
  }
  
  return 'system'; // Default category
};

export const getSeverityLevel = (eventType: string, context?: any): string => {
  // Critical events
  if (['data_breach_detected', 'unauthorized_access_attempt', 'system_compromise'].includes(eventType)) {
    return 'critical';
  }
  
  // Error events
  if (['login_failed', 'backup_failed', 'data_corruption_detected'].includes(eventType)) {
    return 'error';
  }
  
  // Warning events
  if (['suspicious_activity_detected', 'multiple_failed_logins', 'privilege_escalation'].includes(eventType)) {
    return 'warning';
  }
  
  // Check context for additional severity determination
  if (context?.failedAttempts > 5) return 'warning';
  if (context?.dataSize > 10000) return 'warning';
  
  return 'info'; // Default severity
};

export const getRiskLevel = (eventType: string, severity: string, context?: any): string => {
  if (severity === 'critical') return 'critical';
  if (severity === 'error') return 'high';
  
  // Security-related events are higher risk
  if (['suspicious_activity_detected', 'unauthorized_access_attempt', 'privilege_escalation'].includes(eventType)) {
    return 'high';
  }
  
  // Financial events during off-hours
  if (['invoice_created', 'payment_created', 'transfer_created'].includes(eventType) && context?.afterHours) {
    return 'medium';
  }
  
  // Large data operations
  if (['data_exported', 'backup_created'].includes(eventType) && context?.dataSize > 1000) {
    return 'medium';
  }
  
  return 'low';
};

export const createAuditLog = (
  eventType: string,
  userId: string,
  description: string,
  details?: any,
  entityType?: string,
  entityId?: string,
  result: string = 'success'
): any => {
  const timestamp = new Date().toISOString();
  const auditId = generateAuditId();
  const category = getEventCategory(eventType);
  const severity = getSeverityLevel(eventType, details);
  const riskLevel = getRiskLevel(eventType, severity, details);
  
  return {
    id: auditId,
    eventType,
    category,
    severity,
    riskLevel,
    userId,
    userName: getUserName(userId), // Mock function
    description,
    details: details || {},
    entityType,
    entityId,
    result,
    ipAddress: getClientIP(), // Mock function
    userAgent: getUserAgent(), // Mock function
    sessionId: getSessionId(), // Mock function
    timestamp,
    complianceFlags: getComplianceFlags(eventType),
    metadata: {
      version: '1.0',
      source: 'web_app',
      correlationId: generateCorrelationId()
    }
  };
};

// Mock helper functions (in real app, these would get actual data)
const getUserName = (userId: string): string => {
  const userMap: { [key: string]: string } = {
    'user-1': 'John Smith',
    'user-2': 'Sarah Johnson',
    'user-3': 'Mike Brown',
    'admin': 'System Administrator'
  };
  return userMap[userId] || 'Unknown User';
};

const getClientIP = (): string => {
  // In real app, this would get the actual client IP
  return '192.168.1.' + Math.floor(Math.random() * 255);
};

const getUserAgent = (): string => {
  return navigator.userAgent || 'Unknown';
};

const getSessionId = (): string => {
  return sessionStorage.getItem('sessionId') || `sess_${Date.now()}`;
};

const generateCorrelationId = (): string => {
  return `corr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const getComplianceFlags = (eventType: string): string[] => {
  const flags: string[] = [];
  
  // SOX compliance for financial events
  if (['invoice_created', 'payment_created', 'financial_report_generated'].includes(eventType)) {
    flags.push('sox');
  }
  
  // GDPR compliance for data events
  if (['customer_created', 'user_created', 'data_exported'].includes(eventType)) {
    flags.push('gdpr');
  }
  
  // PCI DSS compliance for payment events
  if (['payment_created', 'payment_updated', 'customer_payment_info_updated'].includes(eventType)) {
    flags.push('pci_dss');
  }
  
  return flags;
};

export const filterAuditLogs = (logs: any[], filters: any): any[] => {
  return logs.filter(log => {
    // Date range filter
    if (filters.startDate && new Date(log.timestamp) < new Date(filters.startDate)) {
      return false;
    }
    if (filters.endDate && new Date(log.timestamp) > new Date(filters.endDate)) {
      return false;
    }
    
    // Category filter
    if (filters.category && filters.category !== 'all' && log.category !== filters.category) {
      return false;
    }
    
    // Severity filter
    if (filters.severity && filters.severity !== 'all' && log.severity !== filters.severity) {
      return false;
    }
    
    // User filter
    if (filters.userId && filters.userId !== 'all' && log.userId !== filters.userId) {
      return false;
    }
    
    // Event type filter
    if (filters.eventType && filters.eventType !== 'all' && log.eventType !== filters.eventType) {
      return false;
    }
    
    // Result filter
    if (filters.result && filters.result !== 'all' && log.result !== filters.result) {
      return false;
    }
    
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      return (
        log.description.toLowerCase().includes(searchLower) ||
        log.userName.toLowerCase().includes(searchLower) ||
        log.eventType.toLowerCase().includes(searchLower) ||
        log.entityType?.toLowerCase().includes(searchLower) ||
        log.ipAddress.includes(searchLower)
      );
    }
    
    return true;
  });
};

export const exportAuditLogs = (logs: any[], format: string = 'csv'): string => {
  if (format === 'json') {
    return JSON.stringify(logs, null, 2);
  }
  
  if (format === 'csv') {
    const headers = [
      'Audit ID',
      'Timestamp',
      'Event Type',
      'Category',
      'Severity',
      'User',
      'Description',
      'Result',
      'IP Address',
      'Entity Type',
      'Entity ID'
    ];
    
    const rows = logs.map(log => [
      log.id,
      formatTimestamp(log.timestamp),
      log.eventType,
      log.category,
      log.severity,
      log.userName,
      log.description,
      log.result,
      log.ipAddress,
      log.entityType || '',
      log.entityId || ''
    ]);
    
    return [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell || ''}"`).join(','))
    ].join('\n');
  }
  
  return '';
};

export const getTimeRangeFilter = (range: string): { startDate: Date | null; endDate: Date | null } => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  switch (range) {
    case 'today':
      return { startDate: today, endDate: null };
    
    case 'yesterday':
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      return { startDate: yesterday, endDate: today };
    
    case 'last_7_days':
      const last7Days = new Date(today);
      last7Days.setDate(last7Days.getDate() - 7);
      return { startDate: last7Days, endDate: null };
    
    case 'last_30_days':
      const last30Days = new Date(today);
      last30Days.setDate(last30Days.getDate() - 30);
      return { startDate: last30Days, endDate: null };
    
    case 'last_90_days':
      const last90Days = new Date(today);
      last90Days.setDate(last90Days.getDate() - 90);
      return { startDate: last90Days, endDate: null };
    
    case 'this_month':
      const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      return { startDate: thisMonthStart, endDate: null };
    
    case 'last_month':
      const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
      return { startDate: lastMonthStart, endDate: lastMonthEnd };
    
    case 'this_year':
      const thisYearStart = new Date(now.getFullYear(), 0, 1);
      return { startDate: thisYearStart, endDate: null };
    
    default:
      return { startDate: null, endDate: null };
  }
};

export const detectAnomalies = (logs: any[]): any[] => {
  const anomalies: { type: string; severity: string; description: string; userId?: string; count?: number; timestamp?: string; }[] = [];
  
  // Detect multiple failed logins
  const failedLogins = logs.filter(log => log.eventType === 'login_failed');
  const loginsByUser = failedLogins.reduce((acc: { [key: string]: number }, log) => {
    acc[log.userId] = (acc[log.userId] || 0) + 1;
    return acc;
  }, {});
  
  Object.entries(loginsByUser).forEach(([userId, count]) => {
    if (count >= 5) {
      anomalies.push({
        type: 'multiple_failed_logins',
        severity: 'warning',
        description: `User ${getUserName(userId)} has ${count as number} failed login attempts`,
        userId,
        count: count as number
      });
    }
  });
  
  // Detect unusual activity times (outside 9 AM - 6 PM)
  const afterHoursActivity = logs.filter(log => {
    const hour = new Date(log.timestamp).getHours();
    return hour < 9 || hour > 18;
  });
  
  if (afterHoursActivity.length > 10) {
    anomalies.push({
      type: 'after_hours_activity',
      severity: 'warning',
      description: `${afterHoursActivity.length} activities detected outside business hours`,
      count: afterHoursActivity.length
    });
  }
  
  // Detect privilege escalations
  const privilegeChanges = logs.filter(log => 
    log.eventType === 'user_role_changed' || log.eventType === 'permissions_changed'
  );
  
  privilegeChanges.forEach(log => {
    anomalies.push({
      type: 'privilege_escalation',
      severity: 'critical',
      description: `User permissions modified: ${log.description}`,
      userId: log.userId,
      timestamp: log.timestamp
    });
  });
  
  return anomalies;
};

export const generateComplianceReport = (logs: any[], framework: string): any => {
  const relevantLogs = logs.filter(log => 
    log.complianceFlags && log.complianceFlags.includes(framework)
  );
  
  const report = {
    framework,
    totalEvents: relevantLogs.length,
    timeRange: {
      start: relevantLogs.length > 0 ? relevantLogs[relevantLogs.length - 1].timestamp : null,
      end: relevantLogs.length > 0 ? relevantLogs[0].timestamp : null
    },
    eventsByCategory: relevantLogs.reduce((acc, log) => {
      acc[log.category] = (acc[log.category] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number }),
    criticalEvents: relevantLogs.filter(log => log.severity === 'critical').length,
    failedEvents: relevantLogs.filter(log => log.result === 'failure').length,
    complianceScore: calculateComplianceScore(relevantLogs, framework)
  };
  
  return report;
};

const calculateComplianceScore = (logs: any[], framework: string): number => {
  if (logs.length === 0) return 100;
  
  const criticalEvents = logs.filter(log => log.severity === 'critical').length;
  const failedEvents = logs.filter(log => log.result === 'failure').length;
  
  // Base score of 100, deduct points for issues
  let score = 100;
  score -= (criticalEvents * 10); // -10 points per critical event
  score -= (failedEvents * 5);    // -5 points per failed event
  
  return Math.max(0, Math.min(100, score));
};

export const downloadAuditReport = (data: string, filename: string, contentType: string = 'text/csv'): void => {
  const blob = new Blob([data], { type: contentType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const maskSensitiveData = (data: any): any => {
  const sensitiveFields = ['password', 'ssn', 'creditCard', 'bankAccount', 'apiKey'];
  
  if (typeof data === 'object' && data !== null) {
    const masked = { ...data };
    
    Object.keys(masked).forEach(key => {
      if (sensitiveFields.some(field => key.toLowerCase().includes(field.toLowerCase()))) {
        if (typeof masked[key] === 'string' && masked[key].length > 4) {
          masked[key] = '*'.repeat(masked[key].length - 4) + masked[key].slice(-4);
        } else {
          masked[key] = '***';
        }
      } else if (typeof masked[key] === 'object') {
        masked[key] = maskSensitiveData(masked[key]);
      }
    });
    
    return masked;
  }
  
  return data;
};