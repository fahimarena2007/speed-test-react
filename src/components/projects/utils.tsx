export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

export const formatDate = (dateString: string | null) => {
  if (!dateString) return 'Not set';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const formatDateTime = (dateString: string | null) => {
  if (!dateString) return 'Never';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatTime = (dateString: string | null) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const generateProjectId = () => {
  return `PRJ-${Date.now().toString().slice(-6)}`;
};

export const generateTimesheetId = () => {
  return `TS-${Date.now().toString().slice(-6)}`;
};

export const calculateHours = (startTime: string, endTime: string) => {
  if (!startTime || !endTime) return 0;
  
  const start = new Date(`2000-01-01T${startTime}`);
  const end = new Date(`2000-01-01T${endTime}`);
  
  if (end <= start) return 0;
  
  const diffMs = end.getTime() - start.getTime();
  return diffMs / (1000 * 60 * 60); // Convert to hours
};

export const formatHours = (hours: number, format: 'decimal' | 'time' = 'decimal') => {
  if (format === 'time') {
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    return `${wholeHours}:${minutes.toString().padStart(2, '0')}`;
  }
  return hours.toFixed(2);
};

export const parseHours = (timeString: string) => {
  if (!timeString) return 0;
  
  // Handle decimal format (8.5)
  if (timeString.includes('.') || !timeString.includes(':')) {
    return parseFloat(timeString) || 0;
  }
  
  // Handle time format (8:30)
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours + (minutes || 0) / 60;
};

export const calculateProjectProgress = (startDate: string, endDate: string, currentDate?: string) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const current = currentDate ? new Date(currentDate) : new Date();
  
  if (current <= start) return 0;
  if (current >= end) return 100;
  
  const totalDuration = end.getTime() - start.getTime();
  const currentDuration = current.getTime() - start.getTime();
  
  return Math.round((currentDuration / totalDuration) * 100);
};

export const calculateBudgetUtilization = (budgetHours: number, actualHours: number) => {
  if (budgetHours === 0) return 0;
  return Math.round((actualHours / budgetHours) * 100);
};

export const calculateCostUtilization = (budgetCost: number, actualCost: number) => {
  if (budgetCost === 0) return 0;
  return Math.round((actualCost / budgetCost) * 100);
};

export const calculateBillableHours = (timeEntries: any[]) => {
  return timeEntries
    .filter(entry => entry.billable)
    .reduce((total, entry) => total + entry.hours, 0);
};

export const calculateNonBillableHours = (timeEntries: any[]) => {
  return timeEntries
    .filter(entry => !entry.billable)
    .reduce((total, entry) => total + entry.hours, 0);
};

export const calculateTotalRevenue = (timeEntries: any[]) => {
  return timeEntries
    .filter(entry => entry.billable)
    .reduce((total, entry) => total + (entry.hours * (entry.rate || 0)), 0);
};

export const getProjectStatusColor = (status: string) => {
  const colors = {
    planning: 'bg-gray-100 text-gray-800',
    active: 'bg-green-100 text-green-800',
    on_hold: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-blue-100 text-blue-800',
    cancelled: 'bg-red-100 text-red-800'
  };
  return colors[status as keyof typeof colors] || colors.planning;
};

export const getTimesheetStatusColor = (status: string) => {
  const colors = {
    draft: 'bg-gray-100 text-gray-800',
    submitted: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    billed: 'bg-purple-100 text-purple-800'
  };
  return colors[status as keyof typeof colors] || colors.draft;
};

export const getPriorityColor = (priority: string) => {
  const colors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800'
  };
  return colors[priority as keyof typeof colors] || colors.medium;
};

export const validateTimeEntry = (startTime: string, endTime: string) => {
  if (!startTime || !endTime) return false;
  
  const start = new Date(`2000-01-01T${startTime}`);
  const end = new Date(`2000-01-01T${endTime}`);
  
  return end > start;
};

export const isWorkingDay = (date: Date) => {
  const day = date.getDay();
  return day >= 1 && day <= 5; // Monday to Friday
};

export const getWeekStart = (date: Date) => {
  const start = new Date(date);
  const day = start.getDay();
  const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  start.setDate(diff);
  start.setHours(0, 0, 0, 0);
  return start;
};

export const getWeekEnd = (date: Date) => {
  const start = getWeekStart(date);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return end;
};

export const formatWeekRange = (date: Date) => {
  const start = getWeekStart(date);
  const end = getWeekEnd(date);
  
  return `${formatDate(start.toISOString())} - ${formatDate(end.toISOString())}`;
};

export const calculateOvertimeHours = (totalHours: number, regularHours: number = 40) => {
  return Math.max(0, totalHours - regularHours);
};

export const validateProjectDates = (startDate: string, endDate: string) => {
  if (!startDate || !endDate) return false;
  return new Date(endDate) >= new Date(startDate);
};

export const calculateProjectDuration = (startDate: string, endDate: string) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const formatDuration = (days: number) => {
  if (days === 1) return '1 day';
  if (days < 7) return `${days} days`;
  
  const weeks = Math.floor(days / 7);
  const remainingDays = days % 7;
  
  let result = weeks === 1 ? '1 week' : `${weeks} weeks`;
  if (remainingDays > 0) {
    result += `, ${remainingDays} day${remainingDays > 1 ? 's' : ''}`;
  }
  
  return result;
};