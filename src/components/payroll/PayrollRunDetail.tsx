import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Edit, Download, Play, CheckCircle, DollarSign, Users, Calendar, Clock, User, FileText } from 'lucide-react';
import { toast } from 'sonner'
import { formatCurrency, formatDate, formatDateTime } from './utils';

const PayrollRunDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [payrollRun, setPayrollRun] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch payroll run details
    const fetchPayrollRun = () => {
      const mockPayrollRuns = [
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
              ytdNet: 22743.30
            },
            {
              id: 2,
              employeeId: 'EMP-001235',
              name: 'Sarah Johnson',
              position: 'Marketing Manager',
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
              ytdNet: 18038.70
            },
            {
              id: 3,
              employeeId: 'EMP-001236',
              name: 'Michael Brown',
              position: 'Junior Developer',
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
              visionInsurance: 0,
              retirement401k: 0,
              totalDeductions: 0,
              
              netPay: 2025.80,
              
              ytdGross: 22400.00,
              ytdTaxes: 6193.60,
              ytdDeductions: 0,
              ytdNet: 16206.40
            },
            {
              id: 4,
              employeeId: 'EMP-001237',
              name: 'Emily Davis',
              position: 'HR Specialist',
              regularHours: 0,
              overtimeHours: 0,
              grossPay: 0,
              
              federalTax: 0,
              stateTax: 0,
              socialSecurity: 0,
              medicare: 0,
              totalTaxes: 0,
              
              healthInsurance: 0,
              dentalInsurance: 0,
              visionInsurance: 0,
              retirement401k: 0,
              totalDeductions: 0,
              
              netPay: 0,
              
              ytdGross: 15000.00,
              ytdTaxes: 4150.00,
              ytdDeductions: 850.00,
              ytdNet: 10000.00,
              
              note: 'On unpaid leave'
            }
          ],
          
          // Tax summary
          taxSummary: {
            totalFederalTax: 1141.61,
            totalStateTax: 761.08,
            totalSocialSecurity: 589.84,
            totalMedicare: 137.94,
            totalSUTA: 87.69,
            totalFUTA: 14.62
          },
          
          // Deduction summary  
          deductionSummary: {
            totalHealthInsurance: 250.00,
            totalDentalInsurance: 50.00,
            totalVisionInsurance: 15.00,
            total401k: 464.00,
            totalOther: 0
          }
        }
      ];
      
      const found = mockPayrollRuns.find(pr => pr.id === parseInt(id || '0'));
      setPayrollRun(found);
      setLoading(false);
    };

    fetchPayrollRun();
  }, [id]);

  const handleEdit = () => {
    if (payrollRun?.status === 'paid') {
      toast.error('Cannot edit a paid payroll run');
      return;
    }
    navigate(`/payroll/edit/${id}`);
  };

  const handleExport = () => {
    if (!payrollRun) return;
    
    toast.success('Exporting payroll details...');
    
    setTimeout(() => {
      const payrollData = `
PAYROLL RUN DETAILS
===================

Payroll Information:
Payroll ID: ${payrollRun.payrollId}
Pay Period: ${formatDate(payrollRun.payPeriodStart)} - ${formatDate(payrollRun.payPeriodEnd)}
Pay Date: ${formatDate(payrollRun.payDate)}
Frequency: ${payrollRun.frequency.replace('_', ' ').toUpperCase()}
Status: ${payrollRun.status.toUpperCase()}

Summary:
Total Employees: ${payrollRun.employeeCount}
Total Gross Pay: ${formatCurrency(payrollRun.totalGrossPay)}
Total Net Pay: ${formatCurrency(payrollRun.totalNetPay)}
Total Taxes: ${formatCurrency(payrollRun.totalTaxes)}
Total Deductions: ${formatCurrency(payrollRun.totalDeductions)}

Processing Information:
${payrollRun.processedBy ? `Processed By: ${payrollRun.processedBy}\n` : ''}${payrollRun.processedAt ? `Processed At: ${formatDateTime(payrollRun.processedAt)}\n` : ''}${payrollRun.approvedBy ? `Approved By: ${payrollRun.approvedBy}\n` : ''}${payrollRun.approvedAt ? `Approved At: ${formatDateTime(payrollRun.approvedAt)}\n` : ''}${payrollRun.paidAt ? `Paid At: ${formatDateTime(payrollRun.paidAt)}\n` : ''}

Employee Details:
${payrollRun.employees.map((emp: any) => `
Employee: ${emp.name} (${emp.employeeId})
Position: ${emp.position}
Regular Hours: ${emp.regularHours}
Overtime Hours: ${emp.overtimeHours}
Gross Pay: ${formatCurrency(emp.grossPay)}

Taxes:
Federal Tax: ${formatCurrency(emp.federalTax)}
State Tax: ${formatCurrency(emp.stateTax)}
Social Security: ${formatCurrency(emp.socialSecurity)}
Medicare: ${formatCurrency(emp.medicare)}
Total Taxes: ${formatCurrency(emp.totalTaxes)}

Deductions:
Health Insurance: ${formatCurrency(emp.healthInsurance)}
Dental Insurance: ${formatCurrency(emp.dentalInsurance)}
${emp.visionInsurance ? `Vision Insurance: ${formatCurrency(emp.visionInsurance)}\n` : ''}401(k): ${formatCurrency(emp.retirement401k)}
Total Deductions: ${formatCurrency(emp.totalDeductions)}

Net Pay: ${formatCurrency(emp.netPay)}

Year-to-Date:
YTD Gross: ${formatCurrency(emp.ytdGross)}
YTD Taxes: ${formatCurrency(emp.ytdTaxes)}
YTD Deductions: ${formatCurrency(emp.ytdDeductions)}
YTD Net: ${formatCurrency(emp.ytdNet)}

${emp.note ? `Note: ${emp.note}\n` : ''}
`).join('\n')}

Tax Summary:
Federal Tax: ${formatCurrency(payrollRun.taxSummary.totalFederalTax)}
State Tax: ${formatCurrency(payrollRun.taxSummary.totalStateTax)}
Social Security: ${formatCurrency(payrollRun.taxSummary.totalSocialSecurity)}
Medicare: ${formatCurrency(payrollRun.taxSummary.totalMedicare)}
SUTA: ${formatCurrency(payrollRun.taxSummary.totalSUTA)}
FUTA: ${formatCurrency(payrollRun.taxSummary.totalFUTA)}

Deduction Summary:
Health Insurance: ${formatCurrency(payrollRun.deductionSummary.totalHealthInsurance)}
Dental Insurance: ${formatCurrency(payrollRun.deductionSummary.totalDentalInsurance)}
Vision Insurance: ${formatCurrency(payrollRun.deductionSummary.totalVisionInsurance)}
401(k): ${formatCurrency(payrollRun.deductionSummary.total401k)}

Created: ${formatDateTime(payrollRun.createdAt)}
Last Updated: ${formatDateTime(payrollRun.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([payrollData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Payroll_Details_${payrollRun.payrollId}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Payroll details exported successfully');
    }, 1000);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { label: 'Draft', variant: 'outline' as const, icon: Clock , className: ''},
      processing: { label: 'Processing', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: Play },
      approved: { label: 'Approved', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-purple-100 text-purple-800', icon: DollarSign },
      cancelled: { label: 'Cancelled', variant: 'destructive' as const, icon: Clock , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    const IconComponent = config.icon;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {IconComponent && <IconComponent className="w-3 h-3 mr-1" />}
        {config.label}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading payroll details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!payrollRun) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Payroll Run Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The payroll run you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/payroll')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Payroll Runs
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/payroll')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Payroll Runs
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>Payroll Run Details</h1>
            <p className="text-muted-foreground">
              {payrollRun.payrollId} - {formatDate(payrollRun.payPeriodStart)} to {formatDate(payrollRun.payPeriodEnd)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            {payrollRun.status !== 'paid' && (
              <Button onClick={handleEdit}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Payroll Run
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Payroll Overview</CardTitle>
            {getStatusBadge(payrollRun.status)}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Pay Period</div>
                  <div className="text-sm text-muted-foreground">
                    {formatDate(payrollRun.payPeriodStart)} - {formatDate(payrollRun.payPeriodEnd)}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Pay Date</div>
                  <div className="text-sm text-muted-foreground">{formatDate(payrollRun.payDate)}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Employees</div>
                  <div className="text-sm text-muted-foreground">{payrollRun.employeeCount} employees</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-green-600" />
                <div>
                  <div className="font-medium">Total Gross Pay</div>
                  <div className="text-lg font-bold text-green-600">
                    {formatCurrency(payrollRun.totalGrossPay)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium">Total Net Pay</div>
                  <div className="text-lg font-bold text-blue-600">
                    {formatCurrency(payrollRun.totalNetPay)}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {payrollRun.processedBy && (
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Processed By</div>
                    <div className="text-sm text-muted-foreground">
                      {payrollRun.processedBy}
                      {payrollRun.processedAt && (
                        <div>{formatDateTime(payrollRun.processedAt)}</div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {payrollRun.approvedBy && (
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-medium">Approved By</div>
                    <div className="text-sm text-muted-foreground">
                      {payrollRun.approvedBy}
                      {payrollRun.approvedAt && (
                        <div>{formatDateTime(payrollRun.approvedAt)}</div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {payrollRun.paidAt && (
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                  <div>
                    <div className="font-medium">Paid</div>
                    <div className="text-sm text-muted-foreground">
                      {formatDateTime(payrollRun.paidAt)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="employees" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="employees">Employee Details</TabsTrigger>
          <TabsTrigger value="taxes">Tax Summary</TabsTrigger>
          <TabsTrigger value="deductions">Deductions</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
        </TabsList>

        {/* Employee Details Tab */}
        <TabsContent value="employees">
          <Card>
            <CardHeader>
              <CardTitle>Employee Pay Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead className="text-right">Hours</TableHead>
                      <TableHead className="text-right">Gross Pay</TableHead>
                      <TableHead className="text-right">Taxes</TableHead>
                      <TableHead className="text-right">Deductions</TableHead>
                      <TableHead className="text-right">Net Pay</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payrollRun.employees.map((employee: any) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{employee.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {employee.employeeId} | {employee.position}
                            </div>
                            {employee.note && (
                              <div className="text-xs text-yellow-600 mt-1">
                                {employee.note}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div>
                            <div>Reg: {employee.regularHours}</div>
                            {employee.overtimeHours > 0 && (
                              <div className="text-sm text-muted-foreground">
                                OT: {employee.overtimeHours}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrency(employee.grossPay)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div>
                            <div>{formatCurrency(employee.totalTaxes)}</div>
                            <div className="text-xs text-muted-foreground">
                              Fed: {formatCurrency(employee.federalTax)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div>
                            <div>{formatCurrency(employee.totalDeductions)}</div>
                            {employee.retirement401k > 0 && (
                              <div className="text-xs text-muted-foreground">
                                401k: {formatCurrency(employee.retirement401k)}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium text-green-600">
                          {formatCurrency(employee.netPay)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tax Summary Tab */}
        <TabsContent value="taxes">
          <Card>
            <CardHeader>
              <CardTitle>Tax Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Federal Taxes</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Federal Income Tax:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.taxSummary.totalFederalTax)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Social Security:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.taxSummary.totalSocialSecurity)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Medicare:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.taxSummary.totalMedicare)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>FUTA:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.taxSummary.totalFUTA)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">State/Local Taxes</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>State Income Tax:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.taxSummary.totalStateTax)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>SUTA:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.taxSummary.totalSUTA)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Tax Liability:</span>
                  <span className="font-bold text-lg">
                    {formatCurrency(payrollRun.totalTaxes)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Deductions Tab */}
        <TabsContent value="deductions">
          <Card>
            <CardHeader>
              <CardTitle>Deduction Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Insurance Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Health Insurance:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.deductionSummary.totalHealthInsurance)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dental Insurance:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.deductionSummary.totalDentalInsurance)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Vision Insurance:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.deductionSummary.totalVisionInsurance)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Retirement Contributions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>401(k) Contributions:</span>
                      <span className="font-medium">
                        {formatCurrency(payrollRun.deductionSummary.total401k)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Deductions:</span>
                  <span className="font-bold text-lg">
                    {formatCurrency(payrollRun.totalDeductions)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Summary Tab */}
        <TabsContent value="summary">
          <Card>
            <CardHeader>
              <CardTitle>Payroll Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-sm text-muted-foreground">Total Employees</div>
                    <div className="text-2xl font-bold">{payrollRun.employeeCount}</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-sm text-muted-foreground">Total Hours</div>
                    <div className="text-2xl font-bold">
                      {payrollRun.employees.reduce((sum: number, emp: any) => 
                        sum + emp.regularHours + emp.overtimeHours, 0
                      )}
                    </div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-sm text-muted-foreground">Average Net Pay</div>
                    <div className="text-2xl font-bold">
                      {formatCurrency(payrollRun.totalNetPay / payrollRun.employeeCount)}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Total Gross Pay:</span>
                    <span className="font-bold text-lg">
                      {formatCurrency(payrollRun.totalGrossPay)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-muted-foreground">Less: Total Taxes</span>
                    <span className="text-red-600">
                      -{formatCurrency(payrollRun.totalTaxes)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-muted-foreground">Less: Total Deductions</span>
                    <span className="text-red-600">
                      -{formatCurrency(payrollRun.totalDeductions)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t-2">
                    <span className="font-medium text-lg">Total Net Pay:</span>
                    <span className="font-bold text-xl text-green-600">
                      {formatCurrency(payrollRun.totalNetPay)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 text-center text-sm text-muted-foreground">
                  <p>
                    Last updated: {formatDateTime(payrollRun.updatedAt)}
                  </p>
                  <p>
                    Created: {formatDateTime(payrollRun.createdAt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PayrollRunDetail;