import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Search, MoreHorizontal, Eye, Download, Send, User, Calendar, DollarSign, FileText, Mail } from 'lucide-react';
import { toast } from 'sonner'
import { formatCurrency, formatDate, formatDateTime } from './utils';

interface PaySlip {
  id: number;
  paySlipId: string;
  payrollRunId: string;
  employeeId: number;
  employeeName: string;
  position: string;
  payPeriodStart: string;
  payPeriodEnd: string;
  payDate: string;
  
  regularHours: number;
  overtimeHours: number;
  grossPay: number;
  
  federalTax: number;
  stateTax: number;
  socialSecurity: number;
  medicare: number;
  totalTaxes: number;
  
  healthInsurance: number;
  dentalInsurance: number;
  visionInsurance?: number | null;
  retirement401k: number;
  totalDeductions: number;
  
  netPay: number;
  
  ytdGross: number;
  ytdTaxes: number;
  ytdDeductions: number;
  ytdNet: number;
  
  status: string;
  generatedAt: string;
  sentAt: string | null;
  viewedAt: string | null;
  
  createdAt: string;
  updatedAt: string;
}

const PaySlipList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [paySlips, setPaySlips] = useState<PaySlip[]>([
    {
      id: 1,
      paySlipId: 'PS-240301-001',
      payrollRunId: 'PR-240301',
      employeeId: 1,
      employeeName: 'John Smith',
      position: 'Senior Software Engineer',
      payPeriodStart: '2024-02-15',
      payPeriodEnd: '2024-02-28',
      payDate: '2024-03-01',
      
      regularHours: 80,
      overtimeHours: 0,
      grossPay: 3653.85,
      
      // Taxes
      federalTax: 438.46,
      stateTax: 292.31,
      socialSecurity: 226.54,
      medicare: 52.98,
      totalTaxes: 1010.29,
      
      // Deductions
      healthInsurance: 125.00,
      dentalInsurance: 25.00,
      retirement401k: 219.23,
      totalDeductions: 369.23,
      
      netPay: 2274.33,
      
      // Year-to-date
      ytdGross: 36538.50,
      ytdTaxes: 10102.90,
      ytdDeductions: 3692.30,
      ytdNet: 22743.30,
      
      status: 'generated',
      generatedAt: '2024-03-01T09:00:00Z',
      sentAt: '2024-03-01T09:30:00Z',
      viewedAt: '2024-03-01T14:15:00Z',
      
      createdAt: '2024-03-01T09:00:00Z',
      updatedAt: '2024-03-01T14:15:00Z'
    },
    {
      id: 2,
      paySlipId: 'PS-240301-002',
      payrollRunId: 'PR-240301',
      employeeId: 2,
      employeeName: 'Sarah Johnson',
      position: 'Marketing Manager',
      payPeriodStart: '2024-02-15',
      payPeriodEnd: '2024-02-28',
      payDate: '2024-03-01',
      
      regularHours: 80,
      overtimeHours: 5,
      grossPay: 3059.62,
      
      federalTax: 367.15,
      stateTax: 244.77,
      socialSecurity: 189.70,
      medicare: 44.36,
      totalTaxes: 845.98,
      
      healthInsurance: 125.00,
      dentalInsurance: 25.00,
      visionInsurance: 15.00,
      retirement401k: 244.77,
      totalDeductions: 409.77,
      
      netPay: 1803.87,
      
      ytdGross: 30596.20,
      ytdTaxes: 8459.80,
      ytdDeductions: 4097.70,
      ytdNet: 18038.70,
      
      status: 'sent',
      generatedAt: '2024-03-01T09:00:00Z',
      sentAt: '2024-03-01T09:30:00Z',
      viewedAt: null,
      
      createdAt: '2024-03-01T09:00:00Z',
      updatedAt: '2024-03-01T09:30:00Z'
    },
    {
      id: 3,
      paySlipId: 'PS-240301-003',
      payrollRunId: 'PR-240301',
      employeeId: 3,
      employeeName: 'Michael Brown',
      position: 'Junior Developer',
      payPeriodStart: '2024-02-15',
      payPeriodEnd: '2024-02-28',
      payDate: '2024-03-01',
      
      regularHours: 80,
      overtimeHours: 0,
      grossPay: 2800.00,
      
      federalTax: 336.00,
      stateTax: 224.00,
      socialSecurity: 173.60,
      medicare: 40.60,
      totalTaxes: 774.20,
      
      healthInsurance: 0,
      dentalInsurance: 0,
      retirement401k: 0,
      totalDeductions: 0,
      
      netPay: 2025.80,
      
      ytdGross: 22400.00,
      ytdTaxes: 6193.60,
      ytdDeductions: 0,
      ytdNet: 16206.40,
      
      status: 'generated',
      generatedAt: '2024-03-01T09:00:00Z',
      sentAt: null,
      viewedAt: null,
      
      createdAt: '2024-03-01T09:00:00Z',
      updatedAt: '2024-03-01T09:00:00Z'
    },
    {
      id: 4,
      paySlipId: 'PS-240215-001',
      payrollRunId: 'PR-240215',
      employeeId: 1,
      employeeName: 'John Smith',
      position: 'Senior Software Engineer',
      payPeriodStart: '2024-02-01',
      payPeriodEnd: '2024-02-14',
      payDate: '2024-02-16',
      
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
      
      ytdGross: 32884.65,
      ytdTaxes: 9092.61,
      ytdDeductions: 3323.07,
      ytdNet: 20468.97,
      
      status: 'viewed',
      generatedAt: '2024-02-16T09:00:00Z',
      sentAt: '2024-02-16T09:30:00Z',
      viewedAt: '2024-02-16T11:45:00Z',
      
      createdAt: '2024-02-16T09:00:00Z',
      updatedAt: '2024-02-16T11:45:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [employeeFilter, setEmployeeFilter] = useState('all');
  const [payrollRunFilter, setPayrollRunFilter] = useState('all');

  const filteredPaySlips = paySlips.filter(paySlip => {
    const matchesSearch = 
      paySlip.paySlipId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paySlip.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paySlip.payrollRunId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || paySlip.status === statusFilter;
    const matchesEmployee = employeeFilter === 'all' || paySlip.employeeId.toString() === employeeFilter;
    const matchesPayrollRun = payrollRunFilter === 'all' || paySlip.payrollRunId === payrollRunFilter;
    
    return matchesSearch && matchesStatus && matchesEmployee && matchesPayrollRun;
  });

  const handleViewPaySlip = (paySlipId: number) => {
    navigate(`/payslips/${paySlipId}`);
  };

  const handleSendPaySlip = (paySlip: PaySlip) => {
    if (paySlip.status === 'sent' || paySlip.status === 'viewed') {
      toast.error('Pay slip has already been sent');
      return;
    }

    setPaySlips(prev => prev.map(ps => 
      ps.id === paySlip.id ? {
        ...ps,
        status: 'sent',
        sentAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      } : ps
    ));
    toast.success('Pay slip sent successfully');
  };

  const handleDownloadPaySlip = (paySlip: PaySlip) => {
    toast.success('Downloading pay slip...');
    
    setTimeout(() => {
      const paySlipData = `
PAY SLIP
========

Employee: ${paySlip.employeeName}
Employee ID: ${paySlip.employeeId}
Position: ${paySlip.position}
Pay Slip ID: ${paySlip.paySlipId}

Pay Period: ${formatDate(paySlip.payPeriodStart)} - ${formatDate(paySlip.payPeriodEnd)}
Pay Date: ${formatDate(paySlip.payDate)}

EARNINGS:
Regular Hours (${paySlip.regularHours}): ${formatCurrency(paySlip.regularHours * (paySlip.grossPay / (paySlip.regularHours + paySlip.overtimeHours * 1.5)))}
${paySlip.overtimeHours > 0 ? `Overtime Hours (${paySlip.overtimeHours}): ${formatCurrency(paySlip.overtimeHours * (paySlip.grossPay / (paySlip.regularHours + paySlip.overtimeHours * 1.5)) * 1.5)}\n` : ''}
GROSS PAY: ${formatCurrency(paySlip.grossPay)}

DEDUCTIONS:
Federal Tax: ${formatCurrency(paySlip.federalTax)}
State Tax: ${formatCurrency(paySlip.stateTax)}
Social Security: ${formatCurrency(paySlip.socialSecurity)}
Medicare: ${formatCurrency(paySlip.medicare)}
${paySlip.healthInsurance > 0 ? `Health Insurance: ${formatCurrency(paySlip.healthInsurance)}\n` : ''}${paySlip.dentalInsurance > 0 ? `Dental Insurance: ${formatCurrency(paySlip.dentalInsurance)}\n` : ''}${paySlip.visionInsurance !== undefined && paySlip.visionInsurance !== null ? `Vision Insurance: ${formatCurrency(paySlip.visionInsurance)}\n` : ''}${paySlip.retirement401k > 0 ? `401(k): ${formatCurrency(paySlip.retirement401k)}\n` : ''}
TOTAL DEDUCTIONS: ${formatCurrency(paySlip.totalTaxes + paySlip.totalDeductions)}

NET PAY: ${formatCurrency(paySlip.netPay)}

YEAR TO DATE:
YTD Gross: ${formatCurrency(paySlip.ytdGross)}
YTD Taxes: ${formatCurrency(paySlip.ytdTaxes)}
YTD Deductions: ${formatCurrency(paySlip.ytdDeductions)}
YTD Net: ${formatCurrency(paySlip.ytdNet)}

Generated: ${formatDateTime(paySlip.generatedAt)}

This is not a check. Please retain for your records.
      `.trim();

      const blob = new Blob([paySlipData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `PaySlip_${paySlip.paySlipId}_${paySlip.employeeName.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Pay slip downloaded successfully');
    }, 1000);
  };

  const handleBulkSend = () => {
    const generatedPaySlips = paySlips.filter(ps => ps.status === 'generated');
    
    if (generatedPaySlips.length === 0) {
      toast.error('No pay slips available to send');
      return;
    }

    setPaySlips(prev => prev.map(ps => 
      ps.status === 'generated' ? {
        ...ps,
        status: 'sent',
        sentAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      } : ps
    ));
    
    toast.success(`${generatedPaySlips.length} pay slips sent successfully`);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: {
      [key: string]: {
        label: string;
        variant: 'outline' | 'default';
        className?: string;
      };
    } = {
      generated: { label: 'Generated', variant: 'outline' as const },
      sent: { label: 'Sent', variant: 'default' as const, className: 'bg-blue-100 text-blue-800' },
      viewed: { label: 'Viewed', variant: 'default' as const, className: 'bg-green-100 text-green-800' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.generated;
    
    return (
      <Badge variant={config.variant} className={config.className || ''}>
        {config.label}
      </Badge>
    );
  };

  // Get unique values for filters - Fix for duplicate keys
  const uniqueEmployees = paySlips.reduce((acc, ps) => {
    const existing = acc.find(emp => emp.id === ps.employeeId);
    if (!existing) {
      acc.push({ id: ps.employeeId, name: ps.employeeName });
    }
    return acc;
  }, [] as { id: number; name: string }[]);

  const uniquePayrollRuns = [...new Set(paySlips.map(ps => ps.payrollRunId))];
  
  // Calculate statistics
  const totalPaySlips = paySlips.length;
  const generatedPaySlips = paySlips.filter(ps => ps.status === 'generated').length;
  const sentPaySlips = paySlips.filter(ps => ps.status === 'sent').length;
  const viewedPaySlips = paySlips.filter(ps => ps.status === 'viewed').length;

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Pay Slips</h1>
          <p className="text-muted-foreground">View and manage employee pay slips</p>
        </div>
        <div className="flex gap-2">
          {generatedPaySlips > 0 && (
            <Button variant="outline" onClick={handleBulkSend}>
              <Send className="w-4 h-4 mr-2" />
              Send All ({generatedPaySlips})
            </Button>
          )}
          <Button onClick={() => navigate('/payroll/new')}>
            <FileText className="w-4 h-4 mr-2" />
            Generate Pay Slips
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search pay slips by ID, employee name, or payroll run..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="generated">Generated</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="viewed">Viewed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={employeeFilter} onValueChange={setEmployeeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by employee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Employees</SelectItem>
                  {uniqueEmployees.map(employee => (
                    <SelectItem key={`employee-${employee.id}`} value={employee.id.toString()}>
                      {employee.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={payrollRunFilter} onValueChange={setPayrollRunFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by payroll run" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Payroll Runs</SelectItem>
                  {uniquePayrollRuns.map(payrollRun => (
                    <SelectItem key={`payroll-${payrollRun}`} value={payrollRun}>
                      {payrollRun}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Pay Slips</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalPaySlips}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Generated</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-600">{generatedPaySlips}</div>
            <p className="text-xs text-muted-foreground">
              ready to send
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Sent</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-blue-600">{sentPaySlips}</div>
            <p className="text-xs text-muted-foreground">
              delivered
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Viewed</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{viewedPaySlips}</div>
            <p className="text-xs text-muted-foreground">
              by employees
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Pay Slips Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pay Slips ({filteredPaySlips.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pay Slip</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Pay Period</TableHead>
                  <TableHead>Pay Date</TableHead>
                  <TableHead className="text-right">Gross Pay</TableHead>
                  <TableHead className="text-right">Net Pay</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPaySlips.map((paySlip) => (
                  <TableRow key={paySlip.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium font-mono">{paySlip.paySlipId}</div>
                        <div className="text-sm text-muted-foreground">
                          {paySlip.payrollRunId}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{paySlip.employeeName}</div>
                          <div className="text-sm text-muted-foreground">
                            {paySlip.position}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span className="text-sm">
                          {formatDate(paySlip.payPeriodStart)} - {formatDate(paySlip.payPeriodEnd)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(paySlip.payDate)}</TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium">
                        {formatCurrency(paySlip.grossPay)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium text-green-600">
                        {formatCurrency(paySlip.netPay)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(paySlip.status)}
                      {paySlip.viewedAt && (
                        <div className="text-xs text-muted-foreground mt-1">
                          Viewed {formatDate(paySlip.viewedAt)}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewPaySlip(paySlip.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownloadPaySlip(paySlip)}>
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </DropdownMenuItem>
                          {paySlip.status === 'generated' && (
                            <DropdownMenuItem onClick={() => handleSendPaySlip(paySlip)}>
                              <Send className="mr-2 h-4 w-4" />
                              Send to Employee
                            </DropdownMenuItem>
                          )}
                          {(paySlip.status === 'sent' || paySlip.status === 'viewed') && (
                            <DropdownMenuItem onClick={() => handleSendPaySlip(paySlip)}>
                              <Mail className="mr-2 h-4 w-4" />
                              Resend
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredPaySlips.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No pay slips found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || employeeFilter !== 'all' || payrollRunFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setEmployeeFilter('all');
                    setPayrollRunFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={() => navigate('/payroll/new')} className="mt-2">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Your First Pay Slips
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaySlipList;