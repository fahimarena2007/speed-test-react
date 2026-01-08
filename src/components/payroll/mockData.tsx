export const MOCK_PAY_SLIPS = [
  {
    id: 1,
    paySlipId: 'PS-240301-001',
    payrollRunId: 'PR-240301',
    employeeId: 1,
    employeeName: 'John Smith',
    position: 'Senior Software Engineer',
    department: 'Information Technology',
    employeeAddress: '123 Main St\nSan Francisco, CA 94102',
    
    payPeriodStart: '2024-02-15',
    payPeriodEnd: '2024-02-28',
    payDate: '2024-03-01',
    
    regularHours: 80,
    regularRate: 45.67,
    regularPay: 3653.60,
    overtimeHours: 0,
    overtimeRate: 0,
    overtimePay: 0,
    bonusPay: 0,
    commissionPay: 0,
    
    grossPay: 3653.85,
    
    federalTax: 438.46,
    stateTax: 292.31,
    socialSecurity: 226.54,
    medicare: 52.98,
    suta: 21.92,
    totalTaxes: 1032.21,
    
    healthInsurance: 125.00,
    dentalInsurance: 25.00,
    visionInsurance: 0,
    retirement401k: 219.23,
    flexibleSpending: 0,
    totalPreTaxDeductions: 369.23,
    
    lifeInsurance: 15.00,
    parkingFee: 0,
    unionDues: 0,
    totalPostTaxDeductions: 15.00,
    
    netPay: 2237.41,
    
    ytdGross: 36538.50,
    ytdFederalTax: 4384.60,
    ytdStateTax: 2923.10,
    ytdSocialSecurity: 2265.40,
    ytdMedicare: 529.80,
    ytdTotalTaxes: 10102.90,
    ytdPreTaxDeductions: 3692.30,
    ytdPostTaxDeductions: 150.00,
    ytdNet: 22593.30,
    
    companyName: 'AccounTech Solutions',
    companyAddress: '456 Business Ave\nSan Francisco, CA 94105',
    companyPhone: '(555) 123-4567',
    companyEmail: 'payroll@accountech.com',
    taxId: '12-3456789',
    
    status: 'viewed',
    generatedAt: '2024-03-01T09:00:00Z',
    sentAt: '2024-03-01T09:30:00Z',
    viewedAt: '2024-03-01T14:15:00Z',
    
    createdAt: '2024-03-01T09:00:00Z',
    updatedAt: '2024-03-01T14:15:00Z',
    
    bankAccount: '****5678',
    directDepositAmount: 2237.41,
    
    notes: 'This pay slip is for your records. Please retain for tax purposes.'
  }
];

export const MOCK_PAYROLL_RUNS = [
  {
    id: 1,
    payrollId: 'PR-240301',
    payPeriodStart: '2024-02-15',
    payPeriodEnd: '2024-02-28',
    payDate: '2024-03-01',
    frequency: 'bi_weekly',
    status: 'paid',
    employeeCount: 4,
    totalGrossPay: 14615.38,
    totalNetPay: 11157.36,
    totalTaxes: 2458.02,
    totalDeductions: 1000.00,
    
    processedBy: 'HR Manager',
    processedAt: '2024-02-29T10:00:00Z',
    approvedBy: 'Finance Director',
    approvedAt: '2024-02-29T14:30:00Z',
    paidAt: '2024-03-01T09:00:00Z',
    
    createdAt: '2024-02-28T16:00:00Z',
    updatedAt: '2024-03-01T09:00:00Z',
    
    employees: [
      {
        id: 1,
        employeeId: 'EMP-001234',
        name: 'John Smith',
        position: 'Senior Software Engineer',
        regularHours: 80,
        overtimeHours: 0,
        grossPay: 3653.85,
        federalTax: 438.46,
        stateTax: 292.31,
        socialSecurity: 226.54,
        medicare: 52.98,
        totalTaxes: 1010.29,
        healthInsurance: 125.00,
        dentalInsurance: 25.00,
        retirement401k: 219.23,
        totalDeductions: 369.23,
        netPay: 2274.33,
        ytdGross: 36538.50,
        ytdTaxes: 10102.90,
        ytdDeductions: 3692.30,
        ytdNet: 22743.30
      }
    ],
    
    taxSummary: {
      totalFederalTax: 1141.61,
      totalStateTax: 761.08,
      totalSocialSecurity: 589.84,
      totalMedicare: 137.94,
      totalSUTA: 87.69,
      totalFUTA: 14.62
    },
    
    deductionSummary: {
      totalHealthInsurance: 250.00,
      totalDentalInsurance: 50.00,
      totalVisionInsurance: 15.00,
      total401k: 464.00,
      totalOther: 0
    }
  }
];