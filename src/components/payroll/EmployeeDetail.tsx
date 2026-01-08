import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Edit, Download, Copy, User, DollarSign, Shield, Calendar, Phone, Mail, MapPin, FileText, Clock } from 'lucide-react';
import { toast } from 'sonner'
import { formatCurrency, formatDate, formatDateTime, maskSSN } from './utils';

const EmployeeDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch employee details
    const fetchEmployee = () => {
      const mockEmployees = [
        {
          id: 1,
          employeeId: 'EMP-001234',
          firstName: 'John',
          lastName: 'Smith',
          email: 'john.smith@company.com',
          phone: '(555) 123-4567',
          position: 'Senior Software Engineer',
          department: 'Information Technology',
          employeeType: 'full_time',
          status: 'active',
          hireDate: '2022-03-15',
          terminationDate: null,
          
          address: '123 Main St',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94102',
          
          payType: 'salary',
          payRate: 95000,
          payFrequency: 'bi_weekly',
          lastPayDate: '2024-02-28',
          nextPayDate: '2024-03-15',
          
          ssn: '123-45-6789',
          dateOfBirth: '1990-05-20',
          emergencyContactName: 'Jane Smith',
          emergencyContactPhone: '(555) 987-6543',
          emergencyContactRelationship: 'Spouse',
          
          taxFilingStatus: 'married_jointly',
          federalAllowances: 2,
          stateAllowances: 2,
          additionalFederalWithholding: 0,
          additionalStateWithholding: 0,
          
          healthInsurance: true,
          dentalInsurance: true,
          visionInsurance: false,
          retirement401k: true,
          retirementContribution: 0.06,
          
          vacationBalance: 120,
          sickBalance: 40,
          personalBalance: 16,
          vacationAccrualRate: 0.0769,
          sickAccrualRate: 0.0385,
          personalDays: 3,
          
          managerId: null,
          manager: null,
          directReports: 2,
          
          bankAccount: '****5678',
          routingNumber: '123456789',
          
          notes: 'Excellent performer, eligible for promotion consideration.',
          
          createdAt: '2022-03-01T10:00:00Z',
          updatedAt: '2024-02-28T14:30:00Z',
          
          // Recent pay history
          payHistory: [
            {
              id: 1,
              payPeriodStart: '2024-02-15',
              payPeriodEnd: '2024-02-28',
              payDate: '2024-03-01',
              grossPay: 3653.85,
              netPay: 2789.34,
              federalTax: 438.46,
              stateTax: 292.31,
              socialSecurity: 226.54,
              medicare: 52.98,
              retirement401k: 219.23,
              healthInsurance: 125.00
            },
            {
              id: 2,
              payPeriodStart: '2024-02-01',
              payPeriodEnd: '2024-02-14',
              payDate: '2024-02-16',
              grossPay: 3653.85,
              netPay: 2789.34,
              federalTax: 438.46,
              stateTax: 292.31,
              socialSecurity: 226.54,
              medicare: 52.98,
              retirement401k: 219.23,
              healthInsurance: 125.00
            }
          ],
          
          // Time off history
          timeOffHistory: [
            {
              id: 1,
              type: 'vacation',
              startDate: '2024-02-20',
              endDate: '2024-02-23',
              hoursUsed: 32,
              status: 'approved',
              reason: 'Family vacation'
            },
            {
              id: 2,
              type: 'sick',
              startDate: '2024-01-15',
              endDate: '2024-01-15',
              hoursUsed: 8,
              status: 'approved',
              reason: 'Flu symptoms'
            }
          ]
        }
      ];
      
      const found = mockEmployees.find(emp => emp.id === parseInt(id || '0'));
      setEmployee(found);
      setLoading(false);
    };

    fetchEmployee();
  }, [id]);

  const handleEdit = () => {
    navigate(`/employees/edit/${id}`);
  };

  const handleDuplicate = () => {
    if (employee) {
      toast.success('Employee duplicated successfully');
      navigate('/employees/new');
    }
  };

  const handleExport = () => {
    if (!employee) return;
    
    toast.success('Exporting employee details...');
    
    setTimeout(() => {
      const employeeData = `
EMPLOYEE DETAILS
================

Personal Information:
Employee ID: ${employee.employeeId}
Name: ${employee.firstName} ${employee.lastName}
Email: ${employee.email}
Phone: ${employee.phone}
Date of Birth: ${formatDate(employee.dateOfBirth)}
SSN: ${maskSSN(employee.ssn)}

Address:
${employee.address}
${employee.city}, ${employee.state} ${employee.zipCode}

Employment Details:
Position: ${employee.position}
Department: ${employee.department}
Employee Type: ${employee.employeeType.replace('_', ' ').toUpperCase()}
Status: ${employee.status.toUpperCase()}
Hire Date: ${formatDate(employee.hireDate)}
${employee.terminationDate ? `Termination Date: ${formatDate(employee.terminationDate)}\n` : ''}

Compensation:
Pay Type: ${employee.payType.toUpperCase()}
Pay Rate: ${employee.payType === 'salary' ? formatCurrency(employee.payRate) + ' annually' : formatCurrency(employee.payRate) + ' per hour'}
Pay Frequency: ${employee.payFrequency.replace('_', ' ').toUpperCase()}
Last Pay Date: ${formatDate(employee.lastPayDate)}
Next Pay Date: ${formatDate(employee.nextPayDate)}

Tax Information:
Filing Status: ${employee.taxFilingStatus.replace('_', ' ').toUpperCase()}
Federal Allowances: ${employee.federalAllowances}
State Allowances: ${employee.stateAllowances}
${employee.additionalFederalWithholding > 0 ? `Additional Federal Withholding: ${formatCurrency(employee.additionalFederalWithholding)}\n` : ''}${employee.additionalStateWithholding > 0 ? `Additional State Withholding: ${formatCurrency(employee.additionalStateWithholding)}\n` : ''}

Benefits:
Health Insurance: ${employee.healthInsurance ? 'Yes' : 'No'}
Dental Insurance: ${employee.dentalInsurance ? 'Yes' : 'No'}
Vision Insurance: ${employee.visionInsurance ? 'Yes' : 'No'}
401(k) Plan: ${employee.retirement401k ? 'Yes' : 'No'}
${employee.retirement401k ? `401(k) Contribution: ${(employee.retirementContribution * 100).toFixed(1)}%\n` : ''}

Time Off Balances:
Vacation: ${employee.vacationBalance} hours
Sick: ${employee.sickBalance} hours
Personal: ${employee.personalBalance} hours

Emergency Contact:
Name: ${employee.emergencyContactName}
Phone: ${employee.emergencyContactPhone}
Relationship: ${employee.emergencyContactRelationship}

${employee.manager ? `Manager: ${employee.manager}\n` : ''}${employee.directReports > 0 ? `Direct Reports: ${employee.directReports}\n` : ''}${employee.notes ? `Notes:
${employee.notes}

` : ''}Record Information:
Created: ${formatDateTime(employee.createdAt)}
Last Updated: ${formatDateTime(employee.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([employeeData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Employee_Details_${employee.employeeId}_${employee.firstName}_${employee.lastName}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Employee details exported successfully');
    }, 1000);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Active', className: 'bg-green-100 text-green-800' },
      inactive: { label: 'Inactive', className: 'bg-gray-100 text-gray-800' },
      terminated: { label: 'Terminated', className: 'bg-red-100 text-red-800' },
      on_leave: { label: 'On Leave', className: 'bg-yellow-100 text-yellow-800' },
      suspended: { label: 'Suspended', className: 'bg-red-100 text-red-800' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    
    return (
      <Badge variant="default" className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      full_time: { label: 'Full-Time', className: 'bg-blue-100 text-blue-800' },
      part_time: { label: 'Part-Time', className: 'bg-purple-100 text-purple-800' },
      contractor: { label: 'Contractor', className: 'bg-orange-100 text-orange-800' },
      intern: { label: 'Intern', className: 'bg-pink-100 text-pink-800' },
      temporary: { label: 'Temporary', className: 'bg-gray-100 text-gray-800' },
      seasonal: { label: 'Seasonal', className: 'bg-cyan-100 text-cyan-800' }
    };
    
    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.full_time;
    
    return (
      <Badge variant="default" className={config.className}>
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
            <p>Loading employee details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Employee Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The employee you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/employees')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Employees
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/employees')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Employees
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>{employee.firstName} {employee.lastName}</h1>
            <p className="text-muted-foreground">
              {employee.position} | {employee.department}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleDuplicate}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button onClick={handleEdit}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Employee
            </Button>
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Employee Overview</CardTitle>
            <div className="flex gap-2">
              {getStatusBadge(employee.status)}
              {getTypeBadge(employee.employeeType)}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Employee ID</div>
                  <div className="text-sm text-muted-foreground font-mono">{employee.employeeId}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-sm text-muted-foreground">{employee.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Phone</div>
                  <div className="text-sm text-muted-foreground">{employee.phone}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Hire Date</div>
                  <div className="text-sm text-muted-foreground">{formatDate(employee.hireDate)}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Pay Rate</div>
                  <div className="text-sm text-muted-foreground">
                    {employee.payType === 'salary' 
                      ? `${formatCurrency(employee.payRate)} annually`
                      : `${formatCurrency(employee.payRate)} per hour`
                    }
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Next Pay Date</div>
                  <div className="text-sm text-muted-foreground">{formatDate(employee.nextPayDate)}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-sm text-muted-foreground">
                    {employee.city}, {employee.state}
                  </div>
                </div>
              </div>

              {employee.manager && (
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Manager</div>
                    <div className="text-sm text-muted-foreground">{employee.manager}</div>
                  </div>
                </div>
              )}

              {employee.directReports > 0 && (
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Direct Reports</div>
                    <div className="text-sm text-muted-foreground">{employee.directReports}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="compensation">Pay</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
          <TabsTrigger value="timeoff">Time Off</TabsTrigger>
          <TabsTrigger value="payhistory">Pay History</TabsTrigger>
          <TabsTrigger value="personal">Personal</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Employment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Position:</span>
                  <span className="font-medium">{employee.position}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="font-medium">{employee.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Employee Type:</span>
                  <span className="font-medium">{employee.employeeType.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-medium">{employee.status.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hire Date:</span>
                  <span className="font-medium">{formatDate(employee.hireDate)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{employee.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">{employee.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Address:</span>
                  <div className="text-right">
                    <div className="font-medium">{employee.address}</div>
                    <div className="text-sm text-muted-foreground">
                      {employee.city}, {employee.state} {employee.zipCode}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {employee.notes && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{employee.notes}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Compensation Tab */}
        <TabsContent value="compensation">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Pay Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pay Type:</span>
                  <span className="font-medium capitalize">{employee.payType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pay Rate:</span>
                  <span className="font-medium">
                    {employee.payType === 'salary' 
                      ? `${formatCurrency(employee.payRate)} annually`
                      : `${formatCurrency(employee.payRate)} per hour`
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pay Frequency:</span>
                  <span className="font-medium">{employee.payFrequency.replace('_', '-')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Pay Date:</span>
                  <span className="font-medium">{formatDate(employee.lastPayDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Next Pay Date:</span>
                  <span className="font-medium">{formatDate(employee.nextPayDate)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tax Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Filing Status:</span>
                  <span className="font-medium">{employee.taxFilingStatus.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Federal Allowances:</span>
                  <span className="font-medium">{employee.federalAllowances}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State Allowances:</span>
                  <span className="font-medium">{employee.stateAllowances}</span>
                </div>
                {employee.additionalFederalWithholding > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Additional Federal:</span>
                    <span className="font-medium">{formatCurrency(employee.additionalFederalWithholding)}</span>
                  </div>
                )}
                {employee.additionalStateWithholding > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Additional State:</span>
                    <span className="font-medium">{formatCurrency(employee.additionalStateWithholding)}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Benefits Tab */}
        <TabsContent value="benefits">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Insurance Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Health Insurance:</span>
                  <Badge variant={employee.healthInsurance ? 'default' : 'secondary'}>
                    {employee.healthInsurance ? 'Enrolled' : 'Not Enrolled'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dental Insurance:</span>
                  <Badge variant={employee.dentalInsurance ? 'default' : 'secondary'}>
                    {employee.dentalInsurance ? 'Enrolled' : 'Not Enrolled'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vision Insurance:</span>
                  <Badge variant={employee.visionInsurance ? 'default' : 'secondary'}>
                    {employee.visionInsurance ? 'Enrolled' : 'Not Enrolled'}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Retirement Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">401(k) Plan:</span>
                  <Badge variant={employee.retirement401k ? 'default' : 'secondary'}>
                    {employee.retirement401k ? 'Participating' : 'Not Participating'}
                  </Badge>
                </div>
                {employee.retirement401k && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Contribution Rate:</span>
                    <span className="font-medium">{(employee.retirementContribution * 100).toFixed(1)}%</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Time Off Tab */}
        <TabsContent value="timeoff">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Balances</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vacation Hours:</span>
                  <span className="font-medium">{employee.vacationBalance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sick Hours:</span>
                  <span className="font-medium">{employee.sickBalance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Personal Hours:</span>
                  <span className="font-medium">{employee.personalBalance}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Accrual Rates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vacation Rate:</span>
                  <span className="font-medium">{employee.vacationAccrualRate} hrs/hr worked</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sick Rate:</span>
                  <span className="font-medium">{employee.sickAccrualRate} hrs/hr worked</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Personal Days:</span>
                  <span className="font-medium">{employee.personalDays} days/year</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Pay History Tab */}
        <TabsContent value="payhistory">
          <Card>
            <CardHeader>
              <CardTitle>Recent Pay History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {employee.payHistory?.map((pay: any) => (
                  <div key={pay.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <div className="font-medium">
                          Pay Period: {formatDate(pay.payPeriodStart)} - {formatDate(pay.payPeriodEnd)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Pay Date: {formatDate(pay.payDate)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold">
                          {formatCurrency(pay.netPay)}
                        </div>
                        <div className="text-sm text-muted-foreground">Net Pay</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Gross Pay</div>
                        <div className="font-medium">{formatCurrency(pay.grossPay)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Federal Tax</div>
                        <div className="font-medium">{formatCurrency(pay.federalTax)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">State Tax</div>
                        <div className="font-medium">{formatCurrency(pay.stateTax)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">401(k)</div>
                        <div className="font-medium">{formatCurrency(pay.retirement401k)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Personal Tab */}
        <TabsContent value="personal">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date of Birth:</span>
                  <span className="font-medium">{formatDate(employee.dateOfBirth)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SSN:</span>
                  <span className="font-medium font-mono">{maskSSN(employee.ssn)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{employee.emergencyContactName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">{employee.emergencyContactPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Relationship:</span>
                  <span className="font-medium">{employee.emergencyContactRelationship}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EmployeeDetail;