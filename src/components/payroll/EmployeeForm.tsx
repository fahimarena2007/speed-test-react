import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, User, DollarSign, FileText, Shield, Calendar, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner'
import { EMPLOYEE_TYPES, EMPLOYMENT_STATUS, PAY_FREQUENCY, PAY_TYPE, DEPARTMENTS, TAX_FILING_STATUS, US_STATES } from './constants';
import { generateEmployeeId, formatSSN, validateSSN } from './utils';

interface EmployeeFormProps {
  employee?: any;
  onSave: (employee: any) => void;
  onCancel: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    // Basic Information
    employeeId: employee?.employeeId || generateEmployeeId(),
    firstName: employee?.firstName || '',
    lastName: employee?.lastName || '',
    email: employee?.email || '',
    phone: employee?.phone || '',
    dateOfBirth: employee?.dateOfBirth || '',
    ssn: employee?.ssn || '',
    
    // Address
    address: employee?.address || '',
    city: employee?.city || '',
    state: employee?.state || '',
    zipCode: employee?.zipCode || '',
    
    // Employment Details
    position: employee?.position || '',
    department: employee?.department || '',
    employeeType: employee?.employeeType || 'full_time',
    status: employee?.status || 'active',
    hireDate: employee?.hireDate || new Date().toISOString().split('T')[0],
    terminationDate: employee?.terminationDate || '',
    
    // Pay Information
    payType: employee?.payType || 'salary',
    payRate: employee?.payRate || 0,
    payFrequency: employee?.payFrequency || 'bi_weekly',
    
    // Emergency Contact
    emergencyContactName: employee?.emergencyContactName || '',
    emergencyContactPhone: employee?.emergencyContactPhone || '',
    emergencyContactRelationship: employee?.emergencyContactRelationship || '',
    
    // Tax Information
    taxFilingStatus: employee?.taxFilingStatus || 'single',
    federalAllowances: employee?.federalAllowances || 0,
    stateAllowances: employee?.stateAllowances || 0,
    additionalFederalWithholding: employee?.additionalFederalWithholding || 0,
    additionalStateWithholding: employee?.additionalStateWithholding || 0,
    
    // Benefits & Deductions
    healthInsurance: employee?.healthInsurance ?? false,
    dentalInsurance: employee?.dentalInsurance ?? false,
    visionInsurance: employee?.visionInsurance ?? false,
    retirement401k: employee?.retirement401k ?? false,
    retirementContribution: employee?.retirementContribution || 0,
    
    // Time Off
    vacationAccrualRate: employee?.vacationAccrualRate || 0.0769, // 4 weeks per year
    sickAccrualRate: employee?.sickAccrualRate || 0.0385, // 2 weeks per year
    personalDays: employee?.personalDays || 3,
    
    // Initial Balances (for new employees)
    initialVacationBalance: employee?.vacationBalance || 0,
    initialSickBalance: employee?.sickBalance || 0,
    initialPersonalBalance: employee?.personalBalance || 0,
    
    // Manager & Reporting
    managerId: employee?.managerId || '',
    
    // Additional Information
    notes: employee?.notes || '',
    bankAccount: employee?.bankAccount || '',
    routingNumber: employee?.routingNumber || ''
  });

  const [activeTab, setActiveTab] = useState('personal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      toast.error('First name and last name are required');
      return;
    }

    if (!formData.email.trim()) {
      toast.error('Email address is required');
      return;
    }

    if (!formData.position.trim()) {
      toast.error('Position is required');
      return;
    }

    if (!formData.department) {
      toast.error('Please select a department');
      return;
    }

    if (formData.payRate <= 0) {
      toast.error('Pay rate must be greater than 0');
      return;
    }

    if (formData.ssn && !validateSSN(formData.ssn)) {
      toast.error('Please enter a valid SSN format (XXX-XX-XXXX)');
      return;
    }

    // Calculate next pay date
    const today = new Date();
    let nextPayDate = new Date(today);
    switch (formData.payFrequency) {
      case 'weekly':
        nextPayDate.setDate(today.getDate() + 7);
        break;
      case 'bi_weekly':
        nextPayDate.setDate(today.getDate() + 14);
        break;
      case 'semi_monthly':
        nextPayDate.setDate(15);
        if (today.getDate() > 15) {
          nextPayDate.setMonth(today.getMonth() + 1, 15);
        }
        break;
      case 'monthly':
        nextPayDate.setMonth(today.getMonth() + 1, 1);
        break;
    }

    const employeeData = {
      id: employee?.id || Date.now(),
      ...formData,
      ssn: formatSSN(formData.ssn),
      lastPayDate: employee?.lastPayDate || null,
      nextPayDate: nextPayDate.toISOString().split('T')[0],
      vacationBalance: employee?.vacationBalance || formData.initialVacationBalance,
      sickBalance: employee?.sickBalance || formData.initialSickBalance,
      personalBalance: employee?.personalBalance || formData.initialPersonalBalance,
      manager: null, // Will be populated from managerId lookup
      directReports: employee?.directReports || 0,
      createdAt: employee?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(employeeData);
    toast.success(employee ? 'Employee updated successfully' : 'Employee created successfully');
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSSNChange = (value: string) => {
    const formatted = formatSSN(value);
    setFormData(prev => ({ ...prev, ssn: formatted }));
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Employees
        </Button>
        <h1>{employee ? 'Edit Employee' : 'New Employee'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="personal" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Personal
            </TabsTrigger>
            <TabsTrigger value="employment" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Employment
            </TabsTrigger>
            <TabsTrigger value="compensation" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Pay
            </TabsTrigger>
            <TabsTrigger value="tax" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Tax Info
            </TabsTrigger>
            <TabsTrigger value="benefits" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Benefits
            </TabsTrigger>
            <TabsTrigger value="additional" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Additional
            </TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input
                    id="employeeId"
                    value={formData.employeeId}
                    disabled
                    className="font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="ssn">Social Security Number</Label>
                    <Input
                      id="ssn"
                      value={formData.ssn}
                      onChange={(e) => handleSSNChange(e.target.value)}
                      placeholder="XXX-XX-XXXX"
                      maxLength={11}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Street address"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        {US_STATES.map(state => (
                          <SelectItem key={state.value} value={state.value}>
                            {state.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={(e) => handleInputChange('zipCode', e.target.value)}
                      maxLength={10}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Employment Tab */}
          <TabsContent value="employment">
            <Card>
              <CardHeader>
                <CardTitle>Employment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="position">Position *</Label>
                    <Input
                      id="position"
                      value={formData.position}
                      onChange={(e) => handleInputChange('position', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="department">Department *</Label>
                    <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {DEPARTMENTS.map(dept => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="employeeType">Employee Type</Label>
                    <Select value={formData.employeeType} onValueChange={(value) => handleInputChange('employeeType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employee type" />
                      </SelectTrigger>
                      <SelectContent>
                        {EMPLOYEE_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="status">Employment Status</Label>
                    <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {EMPLOYMENT_STATUS.map(status => (
                          <SelectItem key={status.value} value={status.value}>
                            {status.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hireDate">Hire Date *</Label>
                    <Input
                      id="hireDate"
                      type="date"
                      value={formData.hireDate}
                      onChange={(e) => handleInputChange('hireDate', e.target.value)}
                      required
                    />
                  </div>
                  {(formData.status === 'terminated' || formData.terminationDate) && (
                    <div>
                      <Label htmlFor="terminationDate">Termination Date</Label>
                      <Input
                        id="terminationDate"
                        type="date"
                        value={formData.terminationDate}
                        onChange={(e) => handleInputChange('terminationDate', e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compensation Tab */}
          <TabsContent value="compensation">
            <Card>
              <CardHeader>
                <CardTitle>Compensation Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="payType">Pay Type *</Label>
                    <Select value={formData.payType} onValueChange={(value) => handleInputChange('payType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select pay type" />
                      </SelectTrigger>
                      <SelectContent>
                        {PAY_TYPE.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="payRate">
                      Pay Rate * {formData.payType === 'salary' ? '(Annual)' : '(Per Hour)'}
                    </Label>
                    <Input
                      id="payRate"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.payRate}
                      onChange={(e) => handleInputChange('payRate', parseFloat(e.target.value) || 0)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="payFrequency">Pay Frequency</Label>
                    <Select value={formData.payFrequency} onValueChange={(value) => handleInputChange('payFrequency', value)}>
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
                </div>

                {/* Pay Rate Summary */}
                {formData.payRate > 0 && (
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Pay Rate Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      {formData.payType === 'salary' ? (
                        <>
                          <div>
                            <span className="text-muted-foreground">Annual:</span>
                            <span className="ml-2 font-medium">${formData.payRate.toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Monthly:</span>
                            <span className="ml-2 font-medium">${(formData.payRate / 12).toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Bi-weekly:</span>
                            <span className="ml-2 font-medium">${(formData.payRate / 26).toFixed(2)}</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <span className="text-muted-foreground">Hourly:</span>
                            <span className="ml-2 font-medium">${formData.payRate.toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Weekly (40h):</span>
                            <span className="ml-2 font-medium">${(formData.payRate * 40).toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Annual (2080h):</span>
                            <span className="ml-2 font-medium">${(formData.payRate * 2080).toFixed(2)}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tax Information Tab */}
          <TabsContent value="tax">
            <Card>
              <CardHeader>
                <CardTitle>Tax Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="taxFilingStatus">Tax Filing Status</Label>
                  <Select value={formData.taxFilingStatus} onValueChange={(value) => handleInputChange('taxFilingStatus', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select filing status" />
                    </SelectTrigger>
                    <SelectContent>
                      {TAX_FILING_STATUS.map(status => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="federalAllowances">Federal Allowances</Label>
                    <Input
                      id="federalAllowances"
                      type="number"
                      min="0"
                      value={formData.federalAllowances}
                      onChange={(e) => handleInputChange('federalAllowances', parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="stateAllowances">State Allowances</Label>
                    <Input
                      id="stateAllowances"
                      type="number"
                      min="0"
                      value={formData.stateAllowances}
                      onChange={(e) => handleInputChange('stateAllowances', parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="additionalFederalWithholding">Additional Federal Withholding</Label>
                    <Input
                      id="additionalFederalWithholding"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.additionalFederalWithholding}
                      onChange={(e) => handleInputChange('additionalFederalWithholding', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="additionalStateWithholding">Additional State Withholding</Label>
                    <Input
                      id="additionalStateWithholding"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.additionalStateWithholding}
                      onChange={(e) => handleInputChange('additionalStateWithholding', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Benefits Tab */}
          <TabsContent value="benefits">
            <Card>
              <CardHeader>
                <CardTitle>Benefits & Time Off</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Insurance Benefits</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="healthInsurance"
                        checked={formData.healthInsurance}
                        onCheckedChange={(checked) => handleInputChange('healthInsurance', checked)}
                      />
                      <Label htmlFor="healthInsurance">Health Insurance</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="dentalInsurance"
                        checked={formData.dentalInsurance}
                        onCheckedChange={(checked) => handleInputChange('dentalInsurance', checked)}
                      />
                      <Label htmlFor="dentalInsurance">Dental Insurance</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="visionInsurance"
                        checked={formData.visionInsurance}
                        onCheckedChange={(checked) => handleInputChange('visionInsurance', checked)}
                      />
                      <Label htmlFor="visionInsurance">Vision Insurance</Label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Retirement Benefits</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="retirement401k"
                        checked={formData.retirement401k}
                        onCheckedChange={(checked) => handleInputChange('retirement401k', checked)}
                      />
                      <Label htmlFor="retirement401k">401(k) Plan Participation</Label>
                    </div>
                    {formData.retirement401k && (
                      <div>
                        <Label htmlFor="retirementContribution">401(k) Contribution Percentage</Label>
                        <Input
                          id="retirementContribution"
                          type="number"
                          step="0.01"
                          min="0"
                          max="1"
                          value={formData.retirementContribution}
                          onChange={(e) => handleInputChange('retirementContribution', parseFloat(e.target.value) || 0)}
                          placeholder="0.06 for 6%"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Time Off Accrual Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="vacationAccrualRate">Vacation Accrual Rate (per hour)</Label>
                      <Input
                        id="vacationAccrualRate"
                        type="number"
                        step="0.0001"
                        min="0"
                        value={formData.vacationAccrualRate}
                        onChange={(e) => handleInputChange('vacationAccrualRate', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="sickAccrualRate">Sick Accrual Rate (per hour)</Label>
                      <Input
                        id="sickAccrualRate"
                        type="number"
                        step="0.0001"
                        min="0"
                        value={formData.sickAccrualRate}
                        onChange={(e) => handleInputChange('sickAccrualRate', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="personalDays">Personal Days (per year)</Label>
                      <Input
                        id="personalDays"
                        type="number"
                        min="0"
                        value={formData.personalDays}
                        onChange={(e) => handleInputChange('personalDays', parseInt(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </div>

                {!employee && (
                  <div>
                    <h4 className="font-medium mb-3">Initial Time Off Balances</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="initialVacationBalance">Initial Vacation Hours</Label>
                        <Input
                          id="initialVacationBalance"
                          type="number"
                          min="0"
                          value={formData.initialVacationBalance}
                          onChange={(e) => handleInputChange('initialVacationBalance', parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="initialSickBalance">Initial Sick Hours</Label>
                        <Input
                          id="initialSickBalance"
                          type="number"
                          min="0"
                          value={formData.initialSickBalance}
                          onChange={(e) => handleInputChange('initialSickBalance', parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="initialPersonalBalance">Initial Personal Hours</Label>
                        <Input
                          id="initialPersonalBalance"
                          type="number"
                          min="0"
                          value={formData.initialPersonalBalance}
                          onChange={(e) => handleInputChange('initialPersonalBalance', parseInt(e.target.value) || 0)}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Additional Information Tab */}
          <TabsContent value="additional">
            <Card>
              <CardHeader>
                <CardTitle>Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-3">Emergency Contact</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="emergencyContactName">Contact Name</Label>
                      <Input
                        id="emergencyContactName"
                        value={formData.emergencyContactName}
                        onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="emergencyContactPhone">Contact Phone</Label>
                      <Input
                        id="emergencyContactPhone"
                        value={formData.emergencyContactPhone}
                        onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <Label htmlFor="emergencyContactRelationship">Relationship</Label>
                    <Input
                      id="emergencyContactRelationship"
                      value={formData.emergencyContactRelationship}
                      onChange={(e) => handleInputChange('emergencyContactRelationship', e.target.value)}
                      placeholder="e.g., Spouse, Parent, Sibling"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Banking Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="routingNumber">Routing Number</Label>
                      <Input
                        id="routingNumber"
                        value={formData.routingNumber}
                        onChange={(e) => handleInputChange('routingNumber', e.target.value)}
                        maxLength={9}
                      />
                    </div>
                    <div>
                      <Label htmlFor="bankAccount">Account Number</Label>
                      <Input
                        id="bankAccount"
                        value={formData.bankAccount}
                        onChange={(e) => handleInputChange('bankAccount', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Additional notes about the employee"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 mt-6">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {employee ? 'Update Employee' : 'Create Employee'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;