import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, User, Phone, Mail, DollarSign, Calendar } from 'lucide-react';
import EmployeeForm from './EmployeeForm';
import { toast } from 'sonner'
import { formatCurrency, formatDate, maskSSN } from './utils';

const EmployeeList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [employees, setEmployees] = useState([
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
      
      // Address
      address: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      
      // Pay Information
      payType: 'salary',
      payRate: 95000,
      payFrequency: 'bi_weekly',
      lastPayDate: '2024-02-28',
      nextPayDate: '2024-03-15',
      
      // Personal Information
      ssn: '123-45-6789',
      dateOfBirth: '1990-05-20',
      emergencyContactName: 'Jane Smith',
      emergencyContactPhone: '(555) 987-6543',
      
      // Tax Information
      taxFilingStatus: 'married_jointly',
      federalAllowances: 2,
      stateAllowances: 2,
      
      // Benefits & Deductions
      healthInsurance: true,
      dentalInsurance: true,
      visionInsurance: false,
      retirement401k: true,
      retirementContribution: 0.06,
      
      // Time Off
      vacationBalance: 120,
      sickBalance: 40,
      personalBalance: 16,
      
      // Manager & Reports
      managerId: null,
      manager: null,
      directReports: 2,
      
      createdAt: '2022-03-01T10:00:00Z',
      updatedAt: '2024-02-28T14:30:00Z'
    },
    {
      id: 2,
      employeeId: 'EMP-001235',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@company.com',
      phone: '(555) 234-5678',
      position: 'Marketing Manager',
      department: 'Sales & Marketing',
      employeeType: 'full_time',
      status: 'active',
      hireDate: '2021-08-01',
      terminationDate: null,
      
      address: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      
      payType: 'salary',
      payRate: 75000,
      payFrequency: 'bi_weekly',
      lastPayDate: '2024-02-28',
      nextPayDate: '2024-03-15',
      
      ssn: '987-65-4321',
      dateOfBirth: '1988-12-10',
      emergencyContactName: 'Mike Johnson',
      emergencyContactPhone: '(555) 876-5432',
      
      taxFilingStatus: 'single',
      federalAllowances: 1,
      stateAllowances: 1,
      
      healthInsurance: true,
      dentalInsurance: true,
      visionInsurance: true,
      retirement401k: true,
      retirementContribution: 0.08,
      
      vacationBalance: 160,
      sickBalance: 56,
      personalBalance: 24,
      
      managerId: null,
      manager: null,
      directReports: 5,
      
      createdAt: '2021-07-15T10:00:00Z',
      updatedAt: '2024-02-25T11:20:00Z'
    },
    {
      id: 3,
      employeeId: 'EMP-001236',
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael.brown@company.com',
      phone: '(555) 345-6789',
      position: 'Junior Developer',
      department: 'Information Technology',
      employeeType: 'part_time',
      status: 'active',
      hireDate: '2023-06-01',
      terminationDate: null,
      
      address: '789 Pine St',
      city: 'San Jose',
      state: 'CA',
      zipCode: '95110',
      
      payType: 'hourly',
      payRate: 35,
      payFrequency: 'bi_weekly',
      lastPayDate: '2024-02-28',
      nextPayDate: '2024-03-15',
      
      ssn: '456-78-9012',
      dateOfBirth: '1995-09-15',
      emergencyContactName: 'Lisa Brown',
      emergencyContactPhone: '(555) 654-3210',
      
      taxFilingStatus: 'single',
      federalAllowances: 1,
      stateAllowances: 1,
      
      healthInsurance: false,
      dentalInsurance: false,
      visionInsurance: false,
      retirement401k: false,
      retirementContribution: 0,
      
      vacationBalance: 40,
      sickBalance: 24,
      personalBalance: 8,
      
      managerId: 1,
      manager: 'John Smith',
      directReports: 0,
      
      createdAt: '2023-05-15T10:00:00Z',
      updatedAt: '2024-02-20T16:45:00Z'
    },
    {
      id: 4,
      employeeId: 'EMP-001237',
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@company.com',
      phone: '(555) 456-7890',
      position: 'HR Specialist',
      department: 'Human Resources',
      employeeType: 'full_time',
      status: 'on_leave',
      hireDate: '2020-11-15',
      terminationDate: null,
      
      address: '321 Elm St',
      city: 'Sacramento',
      state: 'CA',
      zipCode: '95814',
      
      payType: 'salary',
      payRate: 65000,
      payFrequency: 'bi_weekly',
      lastPayDate: '2024-01-31',
      nextPayDate: '2024-04-01',
      
      ssn: '789-01-2345',
      dateOfBirth: '1992-03-25',
      emergencyContactName: 'Tom Davis',
      emergencyContactPhone: '(555) 321-0987',
      
      taxFilingStatus: 'married_jointly',
      federalAllowances: 3,
      stateAllowances: 3,
      
      healthInsurance: true,
      dentalInsurance: true,
      visionInsurance: true,
      retirement401k: true,
      retirementContribution: 0.05,
      
      vacationBalance: 200,
      sickBalance: 80,
      personalBalance: 40,
      
      managerId: null,
      manager: null,
      directReports: 1,
      
      createdAt: '2020-11-01T10:00:00Z',
      updatedAt: '2024-01-30T09:15:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/employees/new') {
      setEditingEmployee(null);
      setShowForm(true);
    } else if (path.startsWith('/employees/edit/') && id) {
      const employeeToEdit = employees.find(emp => emp.id === parseInt(id));
      if (employeeToEdit) {
        setEditingEmployee(employeeToEdit);
        setShowForm(true);
      } else {
        toast.error('Employee not found');
        navigate('/employees');
      }
    } else {
      setShowForm(false);
      setEditingEmployee(null);
    }
  }, [location.pathname, id, employees, navigate]);

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = departmentFilter === 'all' || employee.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || employee.status === statusFilter;
    const matchesType = typeFilter === 'all' || employee.employeeType === typeFilter;
    
    return matchesSearch && matchesDepartment && matchesStatus && matchesType;
  });

  const handleAddEmployee = () => {
    navigate('/employees/new');
  };

  const handleViewEmployee = (employeeId: number) => {
    navigate(`/employees/${employeeId}`);
  };

  const handleEditEmployee = (employee: any) => {
    navigate(`/employees/edit/${employee.id}`);
  };

  const handleDeleteEmployee = (employeeId: number) => {
    setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
    toast.success('Employee deleted successfully');
  };

  const handleSaveEmployee = (employeeData: any) => {
    if (editingEmployee) {
      setEmployees(prev => prev.map(emp => emp.id === employeeData.id ? employeeData : emp));
    } else {
      setEmployees(prev => [...prev, employeeData]);
    }
    navigate('/employees');
  };

  const handleCancelForm = () => {
    navigate('/employees');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Active', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      inactive: { label: 'Inactive', variant: 'secondary' as const , className: ''},
      terminated: { label: 'Terminated', variant: 'destructive' as const , className: ''},
      on_leave: { label: 'On Leave', variant: 'default' as const, className: 'bg-yellow-100 text-yellow-800' },
      suspended: { label: 'Suspended', variant: 'destructive' as const , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    
    return (
      <Badge variant={config.variant} className={config.className}>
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

  const handleDuplicateEmployee = (employee: any) => {
    const duplicatedEmployee = {
      ...employee,
      id: Date.now(),
      employeeId: `EMP-${Date.now().toString().slice(-6)}`,
      firstName: `${employee.firstName} (Copy)`,
      email: `copy.${employee.email}`,
      ssn: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setEmployees(prev => [...prev, duplicatedEmployee]);
    toast.success('Employee duplicated successfully');
  };

  const handleExportEmployee = (employee: any) => {
    toast.success('Exporting employee data...');
    
    setTimeout(() => {
      const employeeData = `
EMPLOYEE INFORMATION
====================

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

${employee.manager ? `Manager: ${employee.manager}\n` : ''}${employee.directReports > 0 ? `Direct Reports: ${employee.directReports}\n` : ''}

Record Information:
Created: ${formatDate(employee.createdAt)}
Last Updated: ${formatDate(employee.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([employeeData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Employee_${employee.employeeId}_${employee.firstName}_${employee.lastName}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Employee data exported successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <EmployeeForm
        employee={editingEmployee}
        onSave={handleSaveEmployee}
        onCancel={handleCancelForm}
      />
    );
  }

  // Get unique departments for filter
  const uniqueDepartments = [...new Set(employees.map(emp => emp.department))];
  
  // Calculate statistics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status === 'active').length;
  const onLeaveEmployees = employees.filter(emp => emp.status === 'on_leave').length;
  const fullTimeEmployees = employees.filter(emp => emp.employeeType === 'full_time').length;

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Employees</h1>
          <p className="text-muted-foreground">Manage your workforce and employee information</p>
        </div>
        <Button onClick={handleAddEmployee}>
          <Plus className="w-4 h-4 mr-2" />
          New Employee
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
                  placeholder="Search employees by name, email, ID, or position..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {uniqueDepartments.map(department => (
                    <SelectItem key={department} value={department}>
                      {department}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="on_leave">On Leave</SelectItem>
                  <SelectItem value="terminated">Terminated</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full_time">Full-Time</SelectItem>
                  <SelectItem value="part_time">Part-Time</SelectItem>
                  <SelectItem value="contractor">Contractor</SelectItem>
                  <SelectItem value="intern">Intern</SelectItem>
                  <SelectItem value="temporary">Temporary</SelectItem>
                  <SelectItem value="seasonal">Seasonal</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Employees</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalEmployees}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Employees</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{activeEmployees}</div>
            <p className="text-xs text-muted-foreground">
              {totalEmployees > 0 ? Math.round((activeEmployees / totalEmployees) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">On Leave</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{onLeaveEmployees}</div>
            <p className="text-xs text-muted-foreground">
              currently on leave
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Full-Time</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-blue-600">{fullTimeEmployees}</div>
            <p className="text-xs text-muted-foreground">
              {totalEmployees > 0 ? Math.round((fullTimeEmployees / totalEmployees) * 100) : 0}% of workforce
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Employees Table */}
      <Card>
        <CardHeader>
          <CardTitle>Employee List ({filteredEmployees.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Pay Rate</TableHead>
                  <TableHead>Next Pay Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{employee.firstName} {employee.lastName}</div>
                          <div className="text-sm text-muted-foreground">
                            {employee.employeeId} | {employee.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{employee.position}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {employee.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>
                      {getTypeBadge(employee.employeeType)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div>
                        <div className="font-medium">
                          {employee.payType === 'salary' 
                            ? formatCurrency(employee.payRate / 26) // Bi-weekly for salary
                            : formatCurrency(employee.payRate)
                          }
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {employee.payType === 'salary' ? 'bi-weekly' : 'per hour'}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="w-3 h-3" />
                        {formatDate(employee.nextPayDate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(employee.status)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewEmployee(employee.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditEmployee(employee)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicateEmployee(employee)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleExportEmployee(employee)}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteEmployee(employee.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredEmployees.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No employees found matching your criteria.</p>
              {searchTerm || departmentFilter !== 'all' || statusFilter !== 'all' || typeFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setDepartmentFilter('all'); 
                    setStatusFilter('all');
                    setTypeFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddEmployee} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Employee
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EmployeeList;