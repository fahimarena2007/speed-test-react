import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, CheckCircle, XCircle, Clock, User, Calendar, DollarSign, FileText } from 'lucide-react';
import { toast } from 'sonner'
import { 
  formatDate, 
  formatDateTime, 
  formatWeekRange, 
  getTimesheetStatusColor, 
  formatHours,
  formatTime
} from './utils';

const TimesheetDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [timesheet, setTimesheet] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch timesheet details
    const fetchTimesheet = () => {
      const mockTimesheets = [
        {
          id: 1,
          timesheetId: 'TS-240301',
          employeeId: 1,
          employeeName: 'John Smith',
          employeePosition: 'Senior Software Engineer',
          weekStarting: '2024-02-26',
          weekEnding: '2024-03-03',
          status: 'approved',
          totalHours: 42.5,
          billableHours: 38.0,
          nonBillableHours: 4.5,
          overtimeHours: 2.5,
          
          // Detailed time entries
          entries: [
            {
              id: 1,
              date: '2024-02-26',
              projectId: 1,
              projectName: 'Website Redesign',
              taskCategory: 'Development',
              description: 'Implemented user authentication system with JWT tokens and secure password handling',
              startTime: '09:00',
              endTime: '17:30',
              breakTime: 30, // minutes
              hours: 8.0,
              billable: true,
              approved: true,
              rate: 150,
              billableAmount: 1200
            },
            {
              id: 2,
              date: '2024-02-27',
              projectId: 1,
              projectName: 'Website Redesign',
              taskCategory: 'Development',
              description: 'Created responsive navigation component with mobile-first approach',
              startTime: '09:00',
              endTime: '17:00',
              breakTime: 30,
              hours: 7.5,
              billable: true,
              approved: true,
              rate: 150,
              billableAmount: 1125
            },
            {
              id: 3,
              date: '2024-02-28',
              projectId: 2,
              projectName: 'Mobile App Development',
              taskCategory: 'Meeting',
              description: 'Client review meeting for discussing project requirements and timeline',
              startTime: '14:00',
              endTime: '16:00',
              breakTime: 0,
              hours: 2.0,
              billable: false,
              approved: true,
              rate: 0,
              billableAmount: 0
            },
            {
              id: 4,
              date: '2024-02-29',
              projectId: 1,
              projectName: 'Website Redesign',
              taskCategory: 'Development',
              description: 'Fixed responsive design issues on various screen sizes and optimized CSS',
              startTime: '09:00',
              endTime: '18:00',
              breakTime: 60,
              hours: 8.0,
              billable: true,
              approved: true,
              rate: 150,
              billableAmount: 1200
            },
            {
              id: 5,
              date: '2024-03-01',
              projectId: 1,
              projectName: 'Website Redesign',
              taskCategory: 'Testing',
              description: 'Conducted cross-browser testing and fixed compatibility issues',
              startTime: '09:00',
              endTime: '17:00',
              breakTime: 30,
              hours: 7.5,
              billable: true,
              approved: true,
              rate: 150,
              billableAmount: 1125
            },
            {
              id: 6,
              date: '2024-03-01',
              projectId: null,
              projectName: 'Administrative',
              taskCategory: 'Administration',
              description: 'Team standup meeting and sprint planning session',
              startTime: '17:00',
              endTime: '18:30',
              breakTime: 0,
              hours: 1.5,
              billable: false,
              approved: true,
              rate: 0,
              billableAmount: 0
            }
          ],
          
          // Approval workflow
          submittedAt: '2024-03-04T17:00:00Z',
          submittedBy: 'John Smith',
          approvedAt: '2024-03-05T09:30:00Z',
          approvedBy: 'Sarah Johnson',
          approverComments: 'All time entries look good. Great work on the authentication system!',
          
          // Summary by project
          projectSummary: [
            {
              projectId: 1,
              projectName: 'Website Redesign',
              totalHours: 31.0,
              billableHours: 31.0,
              nonBillableHours: 0,
              totalAmount: 4650
            },
            {
              projectId: 2,
              projectName: 'Mobile App Development',
              totalHours: 2.0,
              billableHours: 0,
              nonBillableHours: 2.0,
              totalAmount: 0
            },
            {
              projectId: null,
              projectName: 'Administrative',
              totalHours: 1.5,
              billableHours: 0,
              nonBillableHours: 1.5,
              totalAmount: 0
            }
          ],
          
          // Daily summary
          dailySummary: [
            { date: '2024-02-26', hours: 8.0, billable: 8.0, nonBillable: 0 },
            { date: '2024-02-27', hours: 7.5, billable: 7.5, nonBillable: 0 },
            { date: '2024-02-28', hours: 2.0, billable: 0, nonBillable: 2.0 },
            { date: '2024-02-29', hours: 8.0, billable: 8.0, nonBillable: 0 },
            { date: '2024-03-01', hours: 9.0, billable: 7.5, nonBillable: 1.5 },
            { date: '2024-03-02', hours: 0, billable: 0, nonBillable: 0 },
            { date: '2024-03-03', hours: 0, billable: 0, nonBillable: 0 }
          ],
          
          createdAt: '2024-02-26T08:00:00Z',
          updatedAt: '2024-03-05T09:30:00Z'
        }
      ];
      
      const found = mockTimesheets.find(ts => ts.id === parseInt(id || '0'));
      setTimesheet(found);
      setLoading(false);
    };

    fetchTimesheet();
  }, [id]);

  const handleEdit = () => {
    if (timesheet?.status === 'approved' || timesheet?.status === 'billed') {
      toast.error('Cannot edit approved or billed timesheets');
      return;
    }
    navigate(`/timesheets/edit/${id}`);
  };

  const handleApprove = () => {
    if (timesheet?.status !== 'submitted') {
      toast.error('Can only approve submitted timesheets');
      return;
    }

    setTimesheet((prev: any) => ({
      ...prev,
      status: 'approved',
      approvedAt: new Date().toISOString(),
      approvedBy: 'Current User',
      updatedAt: new Date().toISOString()
    }));
    toast.success('Timesheet approved successfully');
  };

  const handleReject = () => {
    if (timesheet?.status !== 'submitted') {
      toast.error('Can only reject submitted timesheets');
      return;
    }

    const reason = prompt('Please enter rejection reason:');
    if (!reason) return;

    setTimesheet((prev: any) => ({
      ...prev,
      status: 'rejected',
      rejectedAt: new Date().toISOString(),
      rejectedBy: 'Current User',
      rejectionReason: reason,
      updatedAt: new Date().toISOString()
    }));
    toast.success('Timesheet rejected');
  };

  const handleExport = () => {
    if (!timesheet) return;
    
    toast.success('Exporting timesheet details...');
    
    setTimeout(() => {
      const timesheetData = `
TIMESHEET DETAILS
=================

Timesheet Information:
Timesheet ID: ${timesheet.timesheetId}
Employee: ${timesheet.employeeName} (${timesheet.employeePosition})
Week: ${formatWeekRange(new Date(timesheet.weekStarting))}
Status: ${timesheet.status.toUpperCase()}

Summary:
Total Hours: ${formatHours(timesheet.totalHours)}
Billable Hours: ${formatHours(timesheet.billableHours)}
Non-Billable Hours: ${formatHours(timesheet.nonBillableHours)}
Overtime Hours: ${formatHours(timesheet.overtimeHours)}

Workflow:
${timesheet.submittedAt ? `Submitted: ${formatDateTime(timesheet.submittedAt)} by ${timesheet.submittedBy}\n` : ''}${timesheet.approvedAt ? `Approved: ${formatDateTime(timesheet.approvedAt)} by ${timesheet.approvedBy}\n` : ''}${timesheet.approverComments ? `Approver Comments: ${timesheet.approverComments}\n` : ''}

Time Entries:
${timesheet.entries.map((entry: any) => `
Date: ${formatDate(entry.date)}
Project: ${entry.projectName}
Task Category: ${entry.taskCategory}
Description: ${entry.description}
Time: ${formatTime(entry.startTime)} - ${formatTime(entry.endTime)} (${formatHours(entry.hours)})
${entry.breakTime > 0 ? `Break Time: ${entry.breakTime} minutes\n` : ''}Billable: ${entry.billable ? 'Yes' : 'No'}${entry.billable ? ` (Rate: $${entry.rate}/hour, Amount: $${entry.billableAmount})` : ''}
Approved: ${entry.approved ? 'Yes' : 'No'}
`).join('\n')}

Project Summary:
${timesheet.projectSummary.map((proj: any) => `
${proj.projectName}:
  Total Hours: ${formatHours(proj.totalHours)}
  Billable Hours: ${formatHours(proj.billableHours)}
  Non-Billable Hours: ${formatHours(proj.nonBillableHours)}
  Total Amount: $${proj.totalAmount}
`).join('\n')}

Daily Summary:
${timesheet.dailySummary.map((day: any) => `
${formatDate(day.date)}: ${formatHours(day.hours)} total (${formatHours(day.billable)} billable, ${formatHours(day.nonBillable)} non-billable)
`).join('')}

Created: ${formatDateTime(timesheet.createdAt)}
Last Updated: ${formatDateTime(timesheet.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([timesheetData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Timesheet_Details_${timesheet.timesheetId}_${timesheet.employeeName.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Timesheet details exported successfully');
    }, 1000);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading timesheet details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!timesheet) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Timesheet Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The timesheet you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/timesheets')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timesheets
          </Button>
        </div>
      </div>
    );
  }

  const totalBillableAmount = timesheet.entries.reduce((sum: number, entry: any) => sum + (entry.billableAmount || 0), 0);

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/timesheets')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Timesheets
        </Button>
        
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1>{timesheet.timesheetId}</h1>
              <p className="text-muted-foreground">
                {timesheet.employeeName} • {formatWeekRange(new Date(timesheet.weekStarting))}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="default" className={getTimesheetStatusColor(timesheet.status)}>
                  {timesheet.status}
                </Badge>
                <Badge variant="secondary">
                  {formatHours(timesheet.totalHours)} hours
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            {timesheet.status === 'submitted' && (
              <>
                <Button variant="outline" onClick={handleReject}>
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
                <Button onClick={handleApprove}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
              </>
            )}
            {(timesheet.status === 'draft' || timesheet.status === 'rejected') && (
              <Button onClick={handleEdit}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Timesheet
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Total Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{formatHours(timesheet.totalHours)}</div>
            {timesheet.overtimeHours > 0 && (
              <p className="text-xs text-orange-600">
                +{formatHours(timesheet.overtimeHours)} overtime
              </p>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Billable Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{formatHours(timesheet.billableHours)}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((timesheet.billableHours / timesheet.totalHours) * 100)}% of total
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Non-Billable
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{formatHours(timesheet.nonBillableHours)}</div>
            <p className="text-xs text-muted-foreground">
              admin & meetings
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Total Value
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">${totalBillableAmount.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              billable amount
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Approval Information */}
      {(timesheet.approvedAt || timesheet.approverComments) && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Approval Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Submitted</label>
                <p className="mt-1">
                  {timesheet.submittedAt ? formatDateTime(timesheet.submittedAt) : 'Not submitted'}
                  {timesheet.submittedBy && (
                    <span className="text-muted-foreground"> by {timesheet.submittedBy}</span>
                  )}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Approved</label>
                <p className="mt-1">
                  {timesheet.approvedAt ? formatDateTime(timesheet.approvedAt) : 'Not approved'}
                  {timesheet.approvedBy && (
                    <span className="text-muted-foreground"> by {timesheet.approvedBy}</span>
                  )}
                </p>
              </div>
            </div>
            {timesheet.approverComments && (
              <div className="mt-4">
                <label className="text-sm font-medium text-muted-foreground">Approver Comments</label>
                <div className="mt-1 p-3 bg-muted rounded-lg">
                  <p className="text-sm">{timesheet.approverComments}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="entries" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="entries">Time Entries</TabsTrigger>
          <TabsTrigger value="projects">By Project</TabsTrigger>
          <TabsTrigger value="daily">Daily View</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
        </TabsList>

        {/* Time Entries Tab */}
        <TabsContent value="entries">
          <Card>
            <CardHeader>
              <CardTitle>Time Entries ({timesheet.entries.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Project</TableHead>
                      <TableHead>Task</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead className="text-right">Hours</TableHead>
                      <TableHead>Billable</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {timesheet.entries.map((entry: any) => (
                      <TableRow key={entry.id}>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(entry.date)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{entry.projectName}</div>
                          <div className="text-sm text-muted-foreground">{entry.taskCategory}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="text-xs">
                            {entry.taskCategory}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs">
                            <p className="text-sm">{entry.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {formatTime(entry.startTime)} - {formatTime(entry.endTime)}
                            {entry.breakTime > 0 && (
                              <div className="text-xs text-muted-foreground">
                                {entry.breakTime}min break
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium">{formatHours(entry.hours)}</span>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={entry.billable ? "default" : "secondary"}
                            className={entry.billable ? "bg-green-100 text-green-800" : ""}
                          >
                            {entry.billable ? 'Billable' : 'Non-billable'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {entry.billable ? (
                            <div>
                              <span className="font-medium">${entry.billableAmount}</span>
                              <div className="text-xs text-muted-foreground">
                                @${entry.rate}/hr
                              </div>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects">
          <Card>
            <CardHeader>
              <CardTitle>Time by Project</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project</TableHead>
                      <TableHead className="text-right">Total Hours</TableHead>
                      <TableHead className="text-right">Billable Hours</TableHead>
                      <TableHead className="text-right">Non-Billable Hours</TableHead>
                      <TableHead className="text-right">Total Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {timesheet.projectSummary.map((project: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div className="font-medium">{project.projectName}</div>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium">{formatHours(project.totalHours)}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="text-green-600">{formatHours(project.billableHours)}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="text-muted-foreground">{formatHours(project.nonBillableHours)}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium">${project.totalAmount}</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Daily View Tab */}
        <TabsContent value="daily">
          <Card>
            <CardHeader>
              <CardTitle>Daily Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {timesheet.dailySummary.map((day: any) => (
                  <div key={day.date} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">{formatDate(day.date)}</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(day.date).toLocaleDateString('en-US', { weekday: 'long' })}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatHours(day.hours)} total</div>
                      <div className="text-sm text-muted-foreground">
                        {formatHours(day.billable)} billable, {formatHours(day.nonBillable)} non-billable
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Summary Tab */}
        <TabsContent value="summary">
          <Card>
            <CardHeader>
              <CardTitle>Timesheet Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Employee Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name:</span>
                        <span className="font-medium">{timesheet.employeeName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Position:</span>
                        <span>{timesheet.employeePosition}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Week:</span>
                        <span>{formatWeekRange(new Date(timesheet.weekStarting))}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Time Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Hours:</span>
                        <span className="font-medium">{formatHours(timesheet.totalHours)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Billable Hours:</span>
                        <span className="text-green-600">{formatHours(timesheet.billableHours)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Non-Billable Hours:</span>
                        <span>{formatHours(timesheet.nonBillableHours)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Overtime Hours:</span>
                        <span className="text-orange-600">{formatHours(timesheet.overtimeHours)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Financial Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Billable Amount:</span>
                      <span className="font-medium text-lg">${totalBillableAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Average Hourly Rate:</span>
                      <span>
                        ${timesheet.billableHours > 0 ? (totalBillableAmount / timesheet.billableHours).toFixed(2) : '0.00'}/hour
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  <p>Created: {formatDateTime(timesheet.createdAt)}</p>
                  <p>Last Updated: {formatDateTime(timesheet.updatedAt)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TimesheetDetail;