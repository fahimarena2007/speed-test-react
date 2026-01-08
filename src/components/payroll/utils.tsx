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

export const generateEmployeeId = () => {
  return `EMP-${Date.now().toString().slice(-6)}`;
};

export const generatePayrollId = () => {
  return `PR-${Date.now().toString().slice(-6)}`;
};

export const generatePaySlipId = () => {
  return `PS-${Date.now().toString().slice(-6)}`;
};

export const calculateFederalTax = (grossPay: number, filingStatus: string, allowances: number) => {
  // Simplified federal tax calculation - in real app, use actual tax tables
  let taxRate = 0.12; // Base rate
  
  switch (filingStatus) {
    case 'single':
      taxRate = grossPay > 4000 ? 0.22 : 0.12;
      break;
    case 'married_jointly':
      taxRate = grossPay > 8000 ? 0.22 : 0.12;
      break;
    case 'married_separately':
      taxRate = grossPay > 4000 ? 0.22 : 0.12;
      break;
    case 'head_of_household':
      taxRate = grossPay > 6000 ? 0.22 : 0.12;
      break;
  }
  
  const allowanceDeduction = allowances * 150; // $150 per allowance
  const taxableIncome = Math.max(0, grossPay - allowanceDeduction);
  
  return taxableIncome * taxRate;
};

export const calculateStateTax = (grossPay: number, state: string) => {
  // Simplified state tax calculation - in real app, use actual state tax tables
  const stateTaxRates: { [key: string]: number } = {
    'CA': 0.08,
    'NY': 0.068,
    'TX': 0, // No state income tax
    'FL': 0, // No state income tax
    'WA': 0, // No state income tax
    'NV': 0, // No state income tax
    // Add more states as needed
  };
  
  const rate = stateTaxRates[state] || 0.05; // Default 5% for states not listed
  return grossPay * rate;
};

export const calculateSocialSecurityTax = (grossPay: number, ytdEarnings: number) => {
  const socialSecurityWageBase = 160200; // 2023 limit
  const socialSecurityRate = 0.062;
  
  const applicableWages = Math.min(grossPay, socialSecurityWageBase - ytdEarnings);
  return Math.max(0, applicableWages * socialSecurityRate);
};

export const calculateMedicareTax = (grossPay: number) => {
  const medicareRate = 0.0145;
  return grossPay * medicareRate;
};

export const calculateFUTA = (grossPay: number, ytdEarnings: number) => {
  const futaWageBase = 7000; // Annual limit
  const futaRate = 0.006; // After SUTA credit
  
  const applicableWages = Math.min(grossPay, futaWageBase - ytdEarnings);
  return Math.max(0, applicableWages * futaRate);
};

export const calculateSUTA = (grossPay: number, ytdEarnings: number, state: string) => {
  // Simplified SUTA calculation - varies by state and employer experience rating
  const sutaWageBase = 7000; // Common base, varies by state
  const sutaRate = 0.027; // Average rate, varies by state and employer
  
  const applicableWages = Math.min(grossPay, sutaWageBase - ytdEarnings);
  return Math.max(0, applicableWages * sutaRate);
};

export const calculateOvertimePay = (regularHours: number, overtimeHours: number, hourlyRate: number) => {
  const regularPay = Math.min(regularHours, 40) * hourlyRate;
  const overtimePay = overtimeHours * hourlyRate * 1.5;
  return { regularPay, overtimePay, totalPay: regularPay + overtimePay };
};

export const calculateYearToDateEarnings = (payHistory: any[], currentPeriod: string) => {
  const currentYear = new Date(currentPeriod).getFullYear();
  return payHistory
    .filter(pay => new Date(pay.payPeriodEnd).getFullYear() === currentYear)
    .reduce((total, pay) => total + pay.grossPay, 0);
};

export const getPayPeriodDates = (frequency: string, payDate: string) => {
  const endDate = new Date(payDate);
  let startDate = new Date(payDate);
  
  switch (frequency) {
    case 'weekly':
      startDate.setDate(endDate.getDate() - 6);
      break;
    case 'bi_weekly':
      startDate.setDate(endDate.getDate() - 13);
      break;
    case 'semi_monthly':
      if (endDate.getDate() <= 15) {
        startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
      } else {
        startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 16);
      }
      break;
    case 'monthly':
      startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
      break;
  }
  
  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0]
  };
};

export const validateSSN = (ssn: string) => {
  const ssnRegex = /^\d{3}-\d{2}-\d{4}$/;
  return ssnRegex.test(ssn);
};

export const formatSSN = (ssn: string) => {
  const cleaned = ssn.replace(/\D/g, '');
  if (cleaned.length >= 9) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 5)}-${cleaned.slice(5, 9)}`;
  }
  return ssn;
};

export const maskSSN = (ssn: string) => {
  if (!ssn || ssn.length < 9) return '***-**-****';
  const cleaned = ssn.replace(/\D/g, '');
  return `***-**-${cleaned.slice(-4)}`;
};

export const calculateVacationAccrual = (hoursWorked: number, accrualRate: number) => {
  // accrualRate is typically hours per hour worked (e.g., 0.0769 for 4 weeks per year)
  return hoursWorked * accrualRate;
};

export const calculateSickAccrual = (hoursWorked: number, accrualRate: number) => {
  // Similar to vacation but may have different rates
  return hoursWorked * accrualRate;
};

export const getNextPayDate = (lastPayDate: string, frequency: string) => {
  const lastDate = new Date(lastPayDate);
  const nextDate = new Date(lastDate);
  
  switch (frequency) {
    case 'weekly':
      nextDate.setDate(lastDate.getDate() + 7);
      break;
    case 'bi_weekly':
      nextDate.setDate(lastDate.getDate() + 14);
      break;
    case 'semi_monthly':
      if (lastDate.getDate() <= 15) {
        nextDate.setMonth(lastDate.getMonth(), 31);
        if (nextDate.getDate() !== 31) {
          nextDate.setDate(0); // Last day of month
        }
      } else {
        nextDate.setMonth(lastDate.getMonth() + 1, 15);
      }
      break;
    case 'monthly':
      nextDate.setMonth(lastDate.getMonth() + 1);
      break;
  }
  
  return nextDate.toISOString().split('T')[0];
};