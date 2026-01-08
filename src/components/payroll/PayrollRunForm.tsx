import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Checkbox } from '../ui/checkbox';
import { ArrowLeft, Users, DollarSign, Calculator } from 'lucide-react';
import { toast } from 'sonner'
import { PAY_FREQUENCY } from './constants';
import { generatePayrollId, formatCurrency, getPayPeriodDates } from './utils';

interface PayrollRunFormProps {
  payroll?: any;
  onSave: (payroll: any) => void;
  onCancel: () => void;
}

const PayrollRunForm: React.FC<PayrollRunFormProps> = ({ payroll, onSave, onCancel }) => {
  // Mock employees data
  const availableEmployees = [
    {
      id: 1,
      employeeId: 'EMP-001234',
      name: 'John Smith',
      position: 'Senior Software Engineer',
      payType: 'salary',
      payRate: 95000,
      payFrequency: 'bi_weekly',
      status: 'active',
      regularHours: 80,
      overtimeHours: 0,
      grossPay: 3653.85
    },
    {
      id: 2,
      employeeId: 'EMP-001235',
      name: 'Sarah Johnson',
      position: 'Marketing Manager',
      payType: 'salary',
      payRate: 75000,
      payFrequency: 'bi_weekly',
      status: 'active',
      regularHours: 80,
      overtimeHours: 0,
      grossPay: 2884.62
    },
    {
      id: 3,
      employeeId: 'EMP-001236',
      name: 'Michael Brown',
      position: 'Junior Developer',
      payType: 'hourly',
      payRate: 35,
      payFrequency: 'bi_weekly',
      status: 'active',
      regularHours: 80,
      overtimeHours: 0,
      grossPay: 2800.00
    },
    {
      id: 4,
      employeeId: 'EMP-001237',
      name: 'Emily Davis',
      position: 'HR Specialist',
      payType: 'salary',
      payRate: 65000,
      payFrequency: 'bi_weekly',
      status: 'on_leave',
      regularHours: 0,
      overtimeHours: 0,
      grossPay: 0
    }
  ];

  const [formData, setFormData] = useState({
    payrollId: payroll?.payrollId || generatePayrollId(),
    payPeriodStart: payroll?.payPeriodStart || '',
    payPeriodEnd: payroll?.payPeriodEnd || '',
    payDate: payroll?.payDate || '',
    frequency: payroll?.frequency || 'bi_weekly',
    status: payroll?.status || 'draft'
  });

  const [selectedEmployees, setSelectedEmployees] = useState<number[]>(
    payroll?.employees?.map((emp: any) => emp.employeeId) || []
  );

  const [employeeHours, setEmployeeHours] = useState<{[key: number]: {regular: number, overtime: number}}>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.payPeriodStart || !formData.payPeriodEnd) {
      toast.error('Please select pay period dates');
      return;
    }

    if (!formData.payDate) {
      toast.error('Please select a pay date');
      return;
    }

    if (selectedEmployees.length === 0) {
      toast.error('Please select at least one employee');
      return;
    }

    // Calculate payroll totals
    const employees = selectedEmployees.map(empId => {
      const employee = availableEmployees.find(emp => emp.id === empId);
      const hours = employeeHours[empId] || { regular: 80, overtime: 0 };
      
      if (!employee) return null;

      let grossPay = 0;
      if (employee.payType === 'salary') {
        grossPay = employee.payRate / 26; // Bi-weekly salary
      } else {
        grossPay = (hours.regular * employee.payRate) + (hours.overtime * employee.payRate * 1.5);
      }

      // Simplified tax calculations
      const federalTax = grossPay * 0.12;
      const stateTax = grossPay * 0.08;
      const socialSecurity = grossPay * 0.062;
      const medicare = grossPay * 0.0145;
      const totalTaxes = federalTax + stateTax + socialSecurity + medicare;
      
      const deductions = employee.payType === 'salary' ? 344.23 : 100; // Simplified
      const netPay = grossPay - totalTaxes - deductions;

      return {
        employeeId: employee.id,
        name: employee.name,
        regularHours: hours.regular,
        overtimeHours: hours.overtime,
        grossPay,
        federalTax,
        stateTax,
        socialSecurity,
        medicare,
        totalTaxes,
        deductions,
        netPay
      };
    }).filter(Boolean);

    const totalGrossPay = employees.reduce((sum, emp) => sum + (emp?.grossPay || 0), 0);
    const totalNetPay = employees.reduce((sum, emp) => sum + (emp?.netPay || 0), 0);
    const totalTaxes = employees.reduce((sum, emp) => sum + (emp?.totalTaxes || 0), 0);
    const totalDeductions = employees.reduce((sum, emp) => sum + (emp?.deductions || 0), 0);

    const payrollData = {
      id: payroll?.id || Date.now(),
      ...formData,
      employeeCount: selectedEmployees.length,
      totalGrossPay,
      totalNetPay,
      totalTaxes,
      totalDeductions,
      employees,
      processedBy: payroll?.processedBy || null,
      processedAt: payroll?.processedAt || null,
      approvedBy: payroll?.approvedBy || null,
      approvedAt: payroll?.approvedAt || null,
      paidAt: payroll?.paidAt || null,
      createdAt: payroll?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(payrollData);
    toast.success(payroll ? 'Payroll run updated successfully' : 'Payroll run created successfully');
  };

  const handleEmployeeToggle = (employeeId: number) => {
    setSelectedEmployees(prev => 
      prev.includes(employeeId)
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  const handleHoursChange = (employeeId: number, type: 'regular' | 'overtime', value: number) => {
    setEmployeeHours(prev => ({
      ...prev,
      [employeeId]: {
        ...prev[employeeId],
        [type]: value
      }
    }));
  };

  const handleFrequencyChange = (frequency: string) => {
    setFormData(prev => ({ ...prev, frequency }));
    
    if (formData.payDate) {
      const { startDate, endDate } = getPayPeriodDates(frequency, formData.payDate);
      setFormData(prev => ({
        ...prev,
        payPeriodStart: startDate,
        payPeriodEnd: endDate
      }));
    }
  };

  const handlePayDateChange = (payDate: string) => {
    const { startDate, endDate } = getPayPeriodDates(formData.frequency, payDate);
    setFormData(prev => ({
      ...prev,
      payDate,
      payPeriodStart: startDate,
      payPeriodEnd: endDate
    }));
  };

  const calculateTotalGrossPay = () => {
    return selectedEmployees.reduce((total, empId) => {
      const employee = availableEmployees.find(emp => emp.id === empId);
      const hours = employeeHours[empId] || { regular: 80, overtime: 0 };
      
      if (!employee) return total;

      let grossPay = 0;
      if (employee.payType === 'salary') {
        grossPay = employee.payRate / 26;
      } else {
        grossPay = (hours.regular * employee.payRate) + (hours.overtime * employee.payRate * 1.5);
      }
      
      return total + grossPay;
    }, 0);
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Payroll Runs
        </Button>
        <h1>{payroll ? 'Edit Payroll Run' : 'New Payroll Run'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Payroll Information */}
        <Card>
          <CardHeader>
            <CardTitle>Payroll Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="payrollId">Payroll ID</Label>
                <Input
                  id="payrollId"
                  value={formData.payrollId}
                  disabled
                  className="font-mono"
                />
              </div>
              <div>
                <Label htmlFor="frequency">Pay Frequency *</Label>
                <Select value={formData.frequency} onValueChange={handleFrequencyChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    {PAY_FREQUENCY.map(freq => (
                      <SelectItem key={freq.value} value={freq.value}>
                        {freq.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="payDate">Pay Date *</Label>
                <Input
                  id="payDate"
                  type="date"
                  value={formData.payDate}
                  onChange={(e) => handlePayDateChange(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="payPeriodStart">Pay Period Start</Label>
                <Input
                  id="payPeriodStart"
                  type="date"
                  value={formData.payPeriodStart}
                  onChange={(e) => setFormData(prev => ({ ...prev, payPeriodStart: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="payPeriodEnd">Pay Period End</Label>
                <Input
                  id="payPeriodEnd"
                  type="date"
                  value={formData.payPeriodEnd}
                  onChange={(e) => setFormData(prev => ({ ...prev, payPeriodEnd: e.target.value }))}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employee Selection */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Employee Selection</CardTitle>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Selected Employees</div>
                <div className="font-medium flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {selectedEmployees.length}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedEmployees.length === availableEmployees.filter(emp => emp.status === 'active').length}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            const activeEmployeeIds = availableEmployees
                              .filter(emp => emp.status === 'active')
                              .map(emp => emp.id);
                            setSelectedEmployees(activeEmployeeIds);
                          } else {
                            setSelectedEmployees([]);
                          }
                        }}
                      />
                    </TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Pay Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Regular Hours</TableHead>
                    <TableHead className="text-right">Overtime Hours</TableHead>
                    <TableHead className="text-right">Estimated Gross</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {availableEmployees.map((employee) => {
                    const hours = employeeHours[employee.id] || { regular: 80, overtime: 0 };
                    const isSelected = selectedEmployees.includes(employee.id);
                    
                    let estimatedGross = 0;
                    if (employee.payType === 'salary') {
                      estimatedGross = employee.payRate / 26;
                    } else {
                      estimatedGross = (hours.regular * employee.payRate) + (hours.overtime * employee.payRate * 1.5);
                    }

                    return (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={() => handleEmployeeToggle(employee.id)}
                            disabled={employee.status !== 'active'}
                          />
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{employee.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {employee.employeeId} | {employee.position}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="capitalize">
                            {employee.payType}
                            <div className="text-sm text-muted-foreground">
                              {employee.payType === 'salary' 
                                ? formatCurrency(employee.payRate) + '/year'
                                : formatCurrency(employee.payRate) + '/hour'
                              }
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            employee.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {employee.status.replace('_', ' ')}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {isSelected ? (
                            <Input
                              type="number"
                              value={hours.regular}
                              onChange={(e) => handleHoursChange(employee.id, 'regular', parseFloat(e.target.value) || 0)}
                              className="w-20 text-right"
                              min="0"
                              step="0.25"
                            />
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          {isSelected ? (
                            <Input
                              type="number"
                              value={hours.overtime}
                              onChange={(e) => handleHoursChange(employee.id, 'overtime', parseFloat(e.target.value) || 0)}
                              className="w-20 text-right"
                              min="0"
                              step="0.25"
                            />
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          {isSelected ? (
                            <span className="font-medium">{formatCurrency(estimatedGross)}</span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            {selectedEmployees.length > 0 && (
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-4 h-4" />
                    <span className="font-medium">Payroll Summary</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Total Estimated Gross Pay</div>
                    <div className="text-lg font-bold text-green-600">
                      {formatCurrency(calculateTotalGrossPay())}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={selectedEmployees.length === 0}>
            {payroll ? 'Update Payroll Run' : 'Create Payroll Run'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PayrollRunForm;