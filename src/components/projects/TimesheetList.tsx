import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, CheckCircle, XCircle, Clock, Calendar, User, Folder } from 'lucide-react';
import TimesheetForm from './TimesheetForm';
import { toast } from 'sonner'
import { formatDate, formatWeekRange, getTimesheetStatusColor, formatHours } from './utils';

interface TimeEntry {
  id: number;
  date: string;
  projectId: number;
  projectName: string;
  taskCategory: string;
  description: string;
  startTime: string;
  endTime: string;
  hours: number;
  billable: boolean;
  approved: boolean;
  rate: number;
}

interface Timesheet {
  id: number;
  timesheetId: string;
  employeeId: number;
  employeeName: string;
  weekStarting: string;
  weekEnding: string;
  status: string;
  totalHours: number;
  billableHours: number;
  nonBillableHours: number;
  overtimeHours: number;
  
  entries: TimeEntry[];
  
  submittedAt: string | null;
  approvedAt: string | null;
  approvedBy: string | null;
  rejectedAt?: string | null;
  rejectedBy?: string | null;
  rejectionReason?: string | null;
  
  createdAt: string;
  updatedAt: string;
}

const TimesheetList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [timesheets, setTimesheets] = useState<Timesheet[]>([
    {
      id: 1,
      timesheetId: 'TS-240301',
      employeeId: 1,
      employeeName: 'John Smith',
      weekStarting: '2024-02-26',
      weekEnding: '2024-03-03',
      status: 'approved',
      totalHours: 42.5,
      billableHours: 38.0,
      nonBillableHours: 4.5,
      overtimeHours: 2.5,
      
      // Time entries
      entries: [
        {
          id: 1,
          date: '2024-02-26',
          projectId: 1,
          projectName: 'Website Redesign',
          taskCategory: 'Development',
          description: 'Implemented user authentication system',
          startTime: '09:00',
          endTime: '17:30',
          hours: 8.5,
          billable: true,
          approved: true,
          rate: 150
        },
        {
          id: 2,
          date: '2024-02-27',
          projectId: 1,
          projectName: 'Website Redesign',
          taskCategory: 'Development',
          description: 'Created responsive navigation component',
          startTime: '09:00',
          endTime: '17:00',
          hours: 8.0,
          billable: true,
          approved: true,
          rate: 150
        },
        {
          id: 3,
          date: '2024-02-28',
          projectId: 2,
          projectName: 'Mobile App Development',
          taskCategory: 'Meeting',
          description: 'Client review meeting',
          startTime: '14:00',
          endTime: '16:00',
          hours: 2.0,
          billable: false,
          approved: true,
          rate: 0
        }
      ],
      
      submittedAt: '2024-03-04T17:00:00Z',
      approvedAt: '2024-03-05T09:30:00Z',
      approvedBy: 'Sarah Johnson',
      
      createdAt: '2024-02-26T08:00:00Z',
      updatedAt: '2024-03-05T09:30:00Z'
    },
    {
      id: 2,
      timesheetId: 'TS-240308',
      employeeId: 1,
      employeeName: 'John Smith',
      weekStarting: '2024-03-04',
      weekEnding: '2024-03-10',
      status: 'submitted',
      totalHours: 40.0,
      billableHours: 36.0,
      nonBillableHours: 4.0,
      overtimeHours: 0,
      
      entries: [
        {
          id: 4,
          date: '2024-03-04',
          projectId: 1,
          projectName: 'Website Redesign',
          taskCategory: 'Development',
          description: 'Fixed responsive design issues',
          startTime: '09:00',
          endTime: '17:00',
          hours: 8.0,
          billable: true,
          approved: false,
          rate: 150
        }
      ],
      
      submittedAt: '2024-03-11T17:00:00Z',
      approvedAt: null,
      approvedBy: null,
      
      createdAt: '2024-03-04T08:00:00Z',
      updatedAt: '2024-03-11T17:00:00Z'
    },
    {
      id: 3,
      timesheetId: 'TS-240315',
      employeeId: 2,
      employeeName: 'Sarah Johnson',
      weekStarting: '2024-03-11',
      weekEnding: '2024-03-17',
      status: 'draft',
      totalHours: 32.0,
      billableHours: 28.0,
      nonBillableHours: 4.0,
      overtimeHours: 0,
      
      entries: [
        {
          id: 5,
          date: '2024-03-11',
          projectId: 2,
          projectName: 'Mobile App Development',
          taskCategory: 'Planning',
          description: 'Project planning and requirements review',
          startTime: '09:00',
          endTime: '17:00',
          hours: 8.0,
          billable: true,
          approved: false,
          rate: 140
        }
      ],
      
      submittedAt: null,
      approvedAt: null,
      approvedBy: null,
      
      createdAt: '2024-03-11T08:00:00Z',
      updatedAt: '2024-03-15T14:20:00Z'
    },
    {
      id: 4,
      timesheetId: 'TS-240222',
      employeeId: 3,
      employeeName: 'Michael Brown',
      weekStarting: '2024-02-19',
      weekEnding: '2024-02-25',
      status: 'rejected',
      totalHours: 45.0,
      billableHours: 40.0,
      nonBillableHours: 5.0,
      overtimeHours: 5.0,
      
      entries: [
        {
          id: 6,
          date: '2024-02-19',
          projectId: 3,
          projectName: 'Data Migration Project',
          taskCategory: 'Development',
          description: 'Database schema migration',
          startTime: '09:00',
          endTime: '18:00',
          hours: 9.0,
          billable: true,
          approved: false,
          rate: 120
        }
      ],
      
      submittedAt: '2024-02-26T17:00:00Z',
      approvedAt: null,
      approvedBy: null,
      rejectedAt: '2024-02-27T10:15:00Z',
      rejectedBy: 'Lisa Anderson',
      rejectionReason: 'Missing time entry descriptions for some tasks',
      
      createdAt: '2024-02-19T08:00:00Z',
      updatedAt: '2024-02-27T10:15:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [employeeFilter, setEmployeeFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingTimesheet, setEditingTimesheet] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/timesheets/new') {
      setEditingTimesheet(null);
      setShowForm(true);
    } else if (path.startsWith('/timesheets/edit/') && id) {
      const timesheetToEdit = timesheets.find(ts => ts.id === parseInt(id));
      if (timesheetToEdit) {
        setEditingTimesheet(timesheetToEdit);
        setShowForm(true);
      } else {
        toast.error('Timesheet not found');
        navigate('/timesheets');
      }
    } else {
      setShowForm(false);
      setEditingTimesheet(null);
    }
  }, [location.pathname, id, timesheets, navigate]);

  const filteredTimesheets = timesheets.filter(timesheet => {
    const matchesSearch = 
      timesheet.timesheetId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      timesheet.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      timesheet.entries.some(entry => 
        entry.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    const matchesStatus = statusFilter === 'all' || timesheet.status === statusFilter;
    const matchesEmployee = employeeFilter === 'all' || timesheet.employeeName === employeeFilter;
    
    // Period filter logic
    let matchesPeriod = true;
    if (periodFilter !== 'all') {
      const now = new Date();
      const timesheetDate = new Date(timesheet.weekStarting);
      
      switch (periodFilter) {
        case 'this_week':
          const thisWeekStart = new Date(now);
          thisWeekStart.setDate(now.getDate() - now.getDay());
          matchesPeriod = timesheetDate >= thisWeekStart;
          break;
        case 'last_week':
          const lastWeekStart = new Date(now);
          lastWeekStart.setDate(now.getDate() - now.getDay() - 7);
          const lastWeekEnd = new Date(lastWeekStart);
          lastWeekEnd.setDate(lastWeekStart.getDate() + 6);
          matchesPeriod = timesheetDate >= lastWeekStart && timesheetDate <= lastWeekEnd;
          break;
        case 'this_month':
          matchesPeriod = timesheetDate.getMonth() === now.getMonth() && 
                         timesheetDate.getFullYear() === now.getFullYear();
          break;
      }
    }
    
    return matchesSearch && matchesStatus && matchesEmployee && matchesPeriod;
  });

  const handleAddTimesheet = () => {
    navigate('/timesheets/new');
  };

  const handleViewTimesheet = (timesheetId: number) => {
    navigate(`/timesheets/${timesheetId}`);
  };

  const handleEditTimesheet = (timesheet: any) => {
    if (timesheet.status === 'approved' || timesheet.status === 'billed') {
      toast.error('Cannot edit approved or billed timesheets');
      return;
    }
    navigate(`/timesheets/edit/${timesheet.id}`);
  };

  const handleDeleteTimesheet = (timesheetId: number) => {
    const timesheet = timesheets.find(ts => ts.id === timesheetId);
    if (timesheet?.status === 'approved' || timesheet?.status === 'billed') {
      toast.error('Cannot delete approved or billed timesheets');
      return;
    }
    setTimesheets(prev => prev.filter(ts => ts.id !== timesheetId));
    toast.success('Timesheet deleted successfully');
  };

  const handleSaveTimesheet = (timesheetData: any) => {
    if (editingTimesheet) {
      setTimesheets(prev => prev.map(ts => ts.id === timesheetData.id ? timesheetData : ts));
    } else {
      setTimesheets(prev => [...prev, timesheetData]);
    }
    navigate('/timesheets');
  };

  const handleCancelForm = () => {
    navigate('/timesheets');
  };

  const handleApproveTimesheet = (timesheet: any) => {
    if (timesheet.status !== 'submitted') {
      toast.error('Can only approve submitted timesheets');
      return;
    }

    setTimesheets(prev => prev.map(ts => 
      ts.id === timesheet.id ? {
        ...ts,
        status: 'approved',
        approvedAt: new Date().toISOString(),
        approvedBy: 'Current User',
        updatedAt: new Date().toISOString()
      } : ts
    ));
    toast.success('Timesheet approved successfully');
  };

  const handleRejectTimesheet = (timesheet: any) => {
    if (timesheet.status !== 'submitted') {
      toast.error('Can only reject submitted timesheets');
      return;
    }

    const reason = prompt('Please enter rejection reason:');
    if (!reason) return;

    setTimesheets(prev => prev.map(ts => 
      ts.id === timesheet.id ? {
        ...ts,
        status: 'rejected',
        rejectedAt: new Date().toISOString(),
        rejectedBy: 'Current User',
        rejectionReason: reason,
        updatedAt: new Date().toISOString()
      } : ts
    ));
    toast.success('Timesheet rejected');
  };

  const handleExportTimesheet = (timesheet: any) => {
    toast.success('Exporting timesheet data...');
    
    setTimeout(() => {
      const timesheetData = `
TIMESHEET REPORT
================

Timesheet Information:
Timesheet ID: ${timesheet.timesheetId}
Employee: ${timesheet.employeeName}
Week: ${formatWeekRange(new Date(timesheet.weekStarting))}
Status: ${timesheet.status.toUpperCase()}

Summary:
Total Hours: ${formatHours(timesheet.totalHours)}
Billable Hours: ${formatHours(timesheet.billableHours)}
Non-Billable Hours: ${formatHours(timesheet.nonBillableHours)}
Overtime Hours: ${formatHours(timesheet.overtimeHours)}

Time Entries:
${timesheet.entries.map((entry: any) => `
Date: ${formatDate(entry.date)}
Project: ${entry.projectName}
Task: ${entry.taskCategory}
Description: ${entry.description}
Time: ${entry.startTime} - ${entry.endTime} (${formatHours(entry.hours)})
Billable: ${entry.billable ? 'Yes' : 'No'}
${entry.billable ? `Rate: $${entry.rate}/hour` : ''}
`).join('\n')}

${timesheet.submittedAt ? `Submitted: ${formatDate(timesheet.submittedAt)}\n` : ''}${timesheet.approvedAt ? `Approved: ${formatDate(timesheet.approvedAt)} by ${timesheet.approvedBy}\n` : ''}${timesheet.rejectedAt ? `Rejected: ${formatDate(timesheet.rejectedAt)} by ${timesheet.rejectedBy}\nReason: ${timesheet.rejectionReason}\n` : ''}

Created: ${formatDate(timesheet.createdAt)}
Last Updated: ${formatDate(timesheet.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([timesheetData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Timesheet_${timesheet.timesheetId}_${timesheet.employeeName.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Timesheet data exported successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <TimesheetForm
        timesheet={editingTimesheet}
        onSave={handleSaveTimesheet}
        onCancel={handleCancelForm}
      />
    );
  }

  // Get unique values for filters
  const uniqueEmployees = [...new Set(timesheets.map(ts => ts.employeeName))];
  
  // Calculate statistics
  const totalTimesheets = timesheets.length;
  const pendingApproval = timesheets.filter(ts => ts.status === 'submitted').length;
  const approvedTimesheets = timesheets.filter(ts => ts.status === 'approved').length;
  const totalBillableHours = timesheets.reduce((sum, ts) => sum + ts.billableHours, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Timesheets</h1>
          <p className="text-muted-foreground">Track and manage employee time entries</p>
        </div>
        <Button onClick={handleAddTimesheet}>
          <Plus className="w-4 h-4 mr-2" />
          New Timesheet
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
                  placeholder="Search by timesheet ID, employee, project, or description..."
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
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="billed">Billed</SelectItem>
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
                    <SelectItem key={`emp-${employee}`} value={employee}>
                      {employee}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={periodFilter} onValueChange={setPeriodFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Periods</SelectItem>
                  <SelectItem value="this_week">This Week</SelectItem>
                  <SelectItem value="last_week">Last Week</SelectItem>
                  <SelectItem value="this_month">This Month</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Timesheets</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalTimesheets}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approval</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{pendingApproval}</div>
            <p className="text-xs text-muted-foreground">
              require review
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{approvedTimesheets}</div>
            <p className="text-xs text-muted-foreground">
              ready for billing
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Billable Hours</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatHours(totalBillableHours)}
            </div>
            <p className="text-xs text-muted-foreground">
              total recorded
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Timesheets Table */}
      <Card>
        <CardHeader>
          <CardTitle>Timesheets ({filteredTimesheets.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timesheet</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead className="text-right">Total Hours</TableHead>
                  <TableHead className="text-right">Billable Hours</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTimesheets.map((timesheet) => (
                  <TableRow key={timesheet.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <Clock className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium font-mono">{timesheet.timesheetId}</div>
                          <div className="text-sm text-muted-foreground">
                            {timesheet.entries.length} entries
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {timesheet.employeeName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="w-3 h-3" />
                        {formatWeekRange(new Date(timesheet.weekStarting))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div>
                        <div className="font-medium">{formatHours(timesheet.totalHours)}</div>
                        {timesheet.overtimeHours > 0 && (
                          <div className="text-sm text-orange-600">
                            +{formatHours(timesheet.overtimeHours)} OT
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div>
                        <div className="font-medium text-green-600">
                          {formatHours(timesheet.billableHours)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatHours(timesheet.nonBillableHours)} non-bill
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="default" className={getTimesheetStatusColor(timesheet.status)}>
                        {timesheet.status}
                      </Badge>
                      {timesheet.status === 'rejected' && timesheet.rejectionReason && (
                        <div className="text-xs text-red-600 mt-1 max-w-40 truncate" title={timesheet.rejectionReason}>
                          {timesheet.rejectionReason}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      {timesheet.submittedAt ? (
                        <div className="text-sm">
                          {formatDate(timesheet.submittedAt)}
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">Not submitted</span>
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
                          <DropdownMenuItem onClick={() => handleViewTimesheet(timesheet.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          {(timesheet.status === 'draft' || timesheet.status === 'rejected') && (
                            <DropdownMenuItem onClick={() => handleEditTimesheet(timesheet)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          {timesheet.status === 'submitted' && (
                            <>
                              <DropdownMenuItem onClick={() => handleApproveTimesheet(timesheet)}>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleRejectTimesheet(timesheet)}>
                                <XCircle className="mr-2 h-4 w-4" />
                                Reject
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuItem onClick={() => handleExportTimesheet(timesheet)}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          {timesheet.status === 'draft' && (
                            <DropdownMenuItem
                              onClick={() => handleDeleteTimesheet(timesheet.id)}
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
          
          {filteredTimesheets.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No timesheets found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || employeeFilter !== 'all' || periodFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setEmployeeFilter('all');
                    setPeriodFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddTimesheet} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Timesheet
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TimesheetList;