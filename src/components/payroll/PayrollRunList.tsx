import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Play, CheckCircle, Clock, DollarSign, Users, Calendar } from 'lucide-react';
import PayrollRunForm from './PayrollRunForm';
import { toast } from 'sonner'
import { formatCurrency, formatDate, formatDateTime } from './utils';

interface PayrollRun {
  id: number;
  payrollId: string;
  payPeriodStart: string;
  payPeriodEnd: string;
  payDate: string;
  frequency: string;
  status: string;
  employeeCount: number;
  totalGrossPay: number;
  totalNetPay: number;
  totalTaxes: number;
  totalDeductions: number;
  
  processedBy: string | null;
  processedAt: string | null;
  approvedBy: string | null;
  approvedAt: string | null;
  paidAt: string | null;
  
  createdAt: string;
  updatedAt: string;
  
  employees: {
    employeeId: number;
    name: string;
    grossPay: number;
    netPay: number;
    taxes: number;
    deductions: number;
  }[];
}

const PayrollRunList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [payrollRuns, setPayrollRuns] = useState<PayrollRun[]>([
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
      
      // Processing details
      processedBy: 'HR Manager',
      processedAt: '2024-02-29T10:00:00Z',
      approvedBy: 'Finance Director',
      approvedAt: '2024-02-29T14:30:00Z',
      paidAt: '2024-03-01T09:00:00Z',
      
      createdAt: '2024-02-28T16:00:00Z',
      updatedAt: '2024-03-01T09:00:00Z',
      
      employees: [
        {
          employeeId: 1,
          name: 'John Smith',
          grossPay: 3653.85,
          netPay: 2789.34,
          taxes: 719.29,
          deductions: 344.23
        },
        {
          employeeId: 2,
          name: 'Sarah Johnson',
          grossPay: 2884.62,
          netPay: 2201.67,
          taxes: 575.44,
          deductions: 287.51
        },
        {
          employeeId: 3,
          name: 'Michael Brown',
          grossPay: 2800.00,
          netPay: 2140.00,
          taxes: 560.00,
          deductions: 100.00
        },
        {
          employeeId: 4,
          name: 'Emily Davis',
          grossPay: 2500.00,
          netPay: 1910.00,
          taxes: 500.00,
          deductions: 90.00
        }
      ]
    },
    {
      id: 2,
      payrollId: 'PR-240215',
      payPeriodStart: '2024-02-01',
      payPeriodEnd: '2024-02-14',
      payDate: '2024-02-16',
      frequency: 'bi_weekly',
      status: 'paid',
      employeeCount: 4,
      totalGrossPay: 14615.38,
      totalNetPay: 11157.36,
      totalTaxes: 2458.02,
      totalDeductions: 1000.00,
      
      processedBy: 'HR Manager',
      processedAt: '2024-02-14T10:00:00Z',
      approvedBy: 'Finance Director',
      approvedAt: '2024-02-14T14:30:00Z',
      paidAt: '2024-02-16T09:00:00Z',
      
      createdAt: '2024-02-13T16:00:00Z',
      updatedAt: '2024-02-16T09:00:00Z',
      
      employees: [
        {
          employeeId: 1,
          name: 'John Smith',
          grossPay: 3653.85,
          netPay: 2789.34,
          taxes: 719.29,
          deductions: 344.23
        },
        {
          employeeId: 2,
          name: 'Sarah Johnson',
          grossPay: 2884.62,
          netPay: 2201.67,
          taxes: 575.44,
          deductions: 287.51
        }
      ]
    },
    {
      id: 3,
      payrollId: 'PR-240315',
      payPeriodStart: '2024-03-01',
      payPeriodEnd: '2024-03-14',
      payDate: '2024-03-15',
      frequency: 'bi_weekly',
      status: 'approved',
      employeeCount: 4,
      totalGrossPay: 14615.38,
      totalNetPay: 11157.36,
      totalTaxes: 2458.02,
      totalDeductions: 1000.00,
      
      processedBy: 'HR Manager',
      processedAt: '2024-03-13T10:00:00Z',
      approvedBy: 'Finance Director',
      approvedAt: '2024-03-13T14:30:00Z',
      paidAt: null,
      
      createdAt: '2024-03-12T16:00:00Z',
      updatedAt: '2024-03-13T14:30:00Z',
      
      employees: []
    },
    {
      id: 4,
      payrollId: 'PR-240401',
      payPeriodStart: '2024-03-15',
      payPeriodEnd: '2024-03-31',
      payDate: '2024-04-01',
      frequency: 'bi_weekly',
      status: 'draft',
      employeeCount: 4,
      totalGrossPay: 0,
      totalNetPay: 0,
      totalTaxes: 0,
      totalDeductions: 0,
      
      processedBy: null,
      processedAt: null,
      approvedBy: null,
      approvedAt: null,
      paidAt: null,
      
      createdAt: '2024-03-25T16:00:00Z',
      updatedAt: '2024-03-25T16:00:00Z',
      
      employees: []
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [frequencyFilter, setFrequencyFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingPayroll, setEditingPayroll] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/payroll/new') {
      setEditingPayroll(null);
      setShowForm(true);
    } else if (path.startsWith('/payroll/edit/') && id) {
      const payrollToEdit = payrollRuns.find(pr => pr.id === parseInt(id));
      if (payrollToEdit) {
        setEditingPayroll(payrollToEdit);
        setShowForm(true);
      } else {
        toast.error('Payroll run not found');
        navigate('/payroll');
      }
    } else {
      setShowForm(false);
      setEditingPayroll(null);
    }
  }, [location.pathname, id, payrollRuns, navigate]);

  const filteredPayrollRuns = payrollRuns.filter(payroll => {
    const matchesSearch = 
      payroll.payrollId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payroll.processedBy?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payroll.approvedBy?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || payroll.status === statusFilter;
    const matchesFrequency = frequencyFilter === 'all' || payroll.frequency === frequencyFilter;
    
    return matchesSearch && matchesStatus && matchesFrequency;
  });

  const handleAddPayroll = () => {
    navigate('/payroll/new');
  };

  const handleViewPayroll = (payrollId: number) => {
    navigate(`/payroll/${payrollId}`);
  };

  const handleEditPayroll = (payroll: any) => {
    if (payroll.status === 'paid') {
      toast.error('Cannot edit a paid payroll run');
      return;
    }
    navigate(`/payroll/edit/${payroll.id}`);
  };

  const handleDeletePayroll = (payrollId: number) => {
    const payroll = payrollRuns.find(pr => pr.id === payrollId);
    if (payroll?.status === 'paid') {
      toast.error('Cannot delete a paid payroll run');
      return;
    }
    setPayrollRuns(prev => prev.filter(pr => pr.id !== payrollId));
    toast.success('Payroll run deleted successfully');
  };

  const handleSavePayroll = (payrollData: any) => {
    if (editingPayroll) {
      setPayrollRuns(prev => prev.map(pr => pr.id === payrollData.id ? payrollData : pr));
    } else {
      setPayrollRuns(prev => [...prev, payrollData]);
    }
    navigate('/payroll');
  };

  const handleCancelForm = () => {
    navigate('/payroll');
  };

  const handleProcessPayroll = (payroll: any) => {
    if (payroll.status !== 'draft') {
      toast.error('Can only process draft payroll runs');
      return;
    }

    // Simulate processing
    toast.success('Processing payroll run...');
    
    setTimeout(() => {
      setPayrollRuns(prev => prev.map(pr => 
        pr.id === payroll.id ? {
          ...pr,
          status: 'processing',
          processedBy: 'Current User',
          processedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          // Simulate calculated values
          totalGrossPay: 14615.38,
          totalNetPay: 11157.36,
          totalTaxes: 2458.02,
          totalDeductions: 1000.00
        } : pr
      ));
      toast.success('Payroll run processed successfully');
    }, 2000);
  };

  const handleApprovePayroll = (payroll: any) => {
    if (payroll.status !== 'processing') {
      toast.error('Can only approve processed payroll runs');
      return;
    }

    setPayrollRuns(prev => prev.map(pr => 
      pr.id === payroll.id ? {
        ...pr,
        status: 'approved',
        approvedBy: 'Current User',
        approvedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      } : pr
    ));
    toast.success('Payroll run approved successfully');
  };

  const handlePayPayroll = (payroll: any) => {
    if (payroll.status !== 'approved') {
      toast.error('Can only pay approved payroll runs');
      return;
    }

    setPayrollRuns(prev => prev.map(pr => 
      pr.id === payroll.id ? {
        ...pr,
        status: 'paid',
        paidAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      } : pr
    ));
    toast.success('Payroll run marked as paid');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: { 
      [key: string]: { 
        label: string; 
        variant: 'outline' | 'default' | 'destructive'; 
        className?: string; 
        icon: React.ForwardRefExoticComponent<React.PropsWithoutRef<React.SVGProps<SVGSVGElement>> & React.RefAttributes<SVGSVGElement>> 
      }
    } = {
      draft: { label: 'Draft', variant: 'outline' as const, icon: Clock },
      processing: { label: 'Processing', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: Play },
      approved: { label: 'Approved', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-purple-100 text-purple-800', icon: DollarSign },
      cancelled: { label: 'Cancelled', variant: 'destructive' as const, icon: Clock }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    const IconComponent = config.icon;
    
    return (
      <Badge variant={config.variant} className={config.className || ''}>
        {IconComponent && <IconComponent className="w-3 h-3 mr-1" />}
        {config.label}
      </Badge>
    );
  };

  const handleExportPayroll = (payroll: any) => {
    toast.success('Exporting payroll data...');
    
    setTimeout(() => {
      const payrollData = `
PAYROLL RUN REPORT
==================

Payroll Information:
Payroll ID: ${payroll.payrollId}
Pay Period: ${formatDate(payroll.payPeriodStart)} - ${formatDate(payroll.payPeriodEnd)}
Pay Date: ${formatDate(payroll.payDate)}
Frequency: ${payroll.frequency.replace('_', ' ').toUpperCase()}
Status: ${payroll.status.toUpperCase()}

Summary:
Total Employees: ${payroll.employeeCount}
Total Gross Pay: ${formatCurrency(payroll.totalGrossPay)}
Total Net Pay: ${formatCurrency(payroll.totalNetPay)}
Total Taxes: ${formatCurrency(payroll.totalTaxes)}
Total Deductions: ${formatCurrency(payroll.totalDeductions)}

Processing Information:
${payroll.processedBy ? `Processed By: ${payroll.processedBy}\n` : ''}${payroll.processedAt ? `Processed At: ${formatDateTime(payroll.processedAt)}\n` : ''}${payroll.approvedBy ? `Approved By: ${payroll.approvedBy}\n` : ''}${payroll.approvedAt ? `Approved At: ${formatDateTime(payroll.approvedAt)}\n` : ''}${payroll.paidAt ? `Paid At: ${formatDateTime(payroll.paidAt)}\n` : ''}

Employee Details:
${payroll.employees.map((emp: any) => `
Employee: ${emp.name}
Gross Pay: ${formatCurrency(emp.grossPay)}
Net Pay: ${formatCurrency(emp.netPay)}
Total Taxes: ${formatCurrency(emp.taxes)}
Total Deductions: ${formatCurrency(emp.deductions)}
`).join('\n')}

Created: ${formatDateTime(payroll.createdAt)}
Last Updated: ${formatDateTime(payroll.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([payrollData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Payroll_Run_${payroll.payrollId}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Payroll data exported successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <PayrollRunForm
        payroll={editingPayroll}
        onSave={handleSavePayroll}
        onCancel={handleCancelForm}
      />
    );
  }

  // Calculate statistics
  const totalRuns = payrollRuns.length;
  const pendingRuns = payrollRuns.filter(pr => pr.status === 'draft' || pr.status === 'processing').length;
  const paidRuns = payrollRuns.filter(pr => pr.status === 'paid').length;
  const totalPayrollValue = payrollRuns.filter(pr => pr.status === 'paid').reduce((sum, pr) => sum + pr.totalGrossPay, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Payroll Runs</h1>
          <p className="text-muted-foreground">Process and manage employee payroll</p>
        </div>
        <Button onClick={handleAddPayroll}>
          <Plus className="w-4 h-4 mr-2" />
          New Payroll Run
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search payroll runs by ID, processor, or approver..."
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
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={frequencyFilter} onValueChange={setFrequencyFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Frequencies</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="bi_weekly">Bi-Weekly</SelectItem>
                  <SelectItem value="semi_monthly">Semi-Monthly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Payroll Runs</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalRuns}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Processing</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{pendingRuns}</div>
            <p className="text-xs text-muted-foreground">
              require attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Paid Runs</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{paidRuns}</div>
            <p className="text-xs text-muted-foreground">
              completed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Payroll Value</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalPayrollValue)}
            </div>
            <p className="text-xs text-muted-foreground">
              paid out
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payroll Runs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Payroll Runs ({filteredPayrollRuns.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payroll Run</TableHead>
                  <TableHead>Pay Period</TableHead>
                  <TableHead>Pay Date</TableHead>
                  <TableHead className="text-right">Employees</TableHead>
                  <TableHead className="text-right">Gross Pay</TableHead>
                  <TableHead className="text-right">Net Pay</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayrollRuns.map((payroll) => (
                  <TableRow key={payroll.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium font-mono">{payroll.payrollId}</div>
                        <div className="text-sm text-muted-foreground">
                          {payroll.frequency.replace('_', '-')} payroll
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span className="text-sm">
                          {formatDate(payroll.payPeriodStart)} - {formatDate(payroll.payPeriodEnd)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(payroll.payDate)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Users className="w-3 h-3" />
                        {payroll.employeeCount}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium">
                        {payroll.totalGrossPay > 0 ? formatCurrency(payroll.totalGrossPay) : '-'}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium">
                        {payroll.totalNetPay > 0 ? formatCurrency(payroll.totalNetPay) : '-'}
                      </span>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(payroll.status)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewPayroll(payroll.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          {payroll.status === 'draft' && (
                            <DropdownMenuItem onClick={() => handleProcessPayroll(payroll)}>
                              <Play className="mr-2 h-4 w-4" />
                              Process
                            </DropdownMenuItem>
                          )}
                          {payroll.status === 'processing' && (
                            <DropdownMenuItem onClick={() => handleApprovePayroll(payroll)}>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve
                            </DropdownMenuItem>
                          )}
                          {payroll.status === 'approved' && (
                            <DropdownMenuItem onClick={() => handlePayPayroll(payroll)}>
                              <DollarSign className="mr-2 h-4 w-4" />
                              Mark as Paid
                            </DropdownMenuItem>
                          )}
                          {payroll.status !== 'paid' && (
                            <DropdownMenuItem onClick={() => handleEditPayroll(payroll)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleExportPayroll(payroll)}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          {payroll.status !== 'paid' && (
                            <DropdownMenuItem
                              onClick={() => handleDeletePayroll(payroll.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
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
          
          {filteredPayrollRuns.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No payroll runs found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || frequencyFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setFrequencyFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddPayroll} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Payroll Run
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PayrollRunList;