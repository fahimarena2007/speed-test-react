import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { 
  Settings,
  Plus,
  Save,
  Play,
  Clock,
  Download,
  Edit,
  Trash2,
  Copy,
  Calendar,
  FileText,
  Search,
  Columns,
  Filter,
  BarChart3,
  CheckCircle,
  Mail,
  Users,
  Pause,
  RotateCcw
} from 'lucide-react';
import { REPORT_FIELDS, SCHEDULE_OPTIONS } from './constants';
import { CUSTOM_REPORTS_DATA } from './mockData';
import { formatDate, getStatusBadgeVariant, filterReportsBySearch } from './utils';
import { toast } from 'sonner';

interface ScheduledReport {
  id: string;
  name: string;
  description: string;
  category: string;
  fields: string[];
  filters: { field: string; value: string; }[];
  schedule: string;
  lastRun: string;
  nextRun: string;
  createdBy: string;
  createdDate: string;
  status: string;
  emails?: string[];
  format?: string;
  time?: string;
}

export default function CustomReports() {
  const [activeTab, setActiveTab] = useState('saved');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isBuilderDialogOpen, setIsBuilderDialogOpen] = useState(false);
  const [isScheduleDialogOpen, setIsScheduleDialogOpen] = useState(false);
  const [isRunningReport, setIsRunningReport] = useState(false);
  const [runningReportId, setRunningReportId] = useState<string | null>(null);

  // Mock scheduled reports data
  const [scheduledReports, setScheduledReports] = useState<ScheduledReport[]>(
    CUSTOM_REPORTS_DATA.filter(report => report.schedule !== 'Manual') as ScheduledReport[]
  );

  // Report Builder State
  const [reportName, setReportName] = useState('');
  const [reportDescription, setReportDescription] = useState('');
  const [reportCategory, setReportCategory] = useState('');
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [reportSchedule, setReportSchedule] = useState('manual');

  // Schedule Dialog State
  const [scheduleReportName, setScheduleReportName] = useState('');
  const [scheduleDescription, setScheduleDescription] = useState('');
  const [scheduleCategory, setScheduleCategory] = useState('');
  const [scheduleFrequency, setScheduleFrequency] = useState('monthly');
  const [scheduleTime, setScheduleTime] = useState('09:00');
  const [scheduleEmails, setScheduleEmails] = useState('');
  const [scheduleFormat, setScheduleFormat] = useState('pdf');

  const filteredReports = filterReportsBySearch(CUSTOM_REPORTS_DATA, searchTerm);

  const handleRunReport = async (reportId: string, reportName: string) => {
    setIsRunningReport(true);
    setRunningReportId(reportId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Report Generated Successfully', {
        description: `"${reportName}" has been generated and is ready for download.`,
        action: {
          label: 'Download',
          onClick: () => {
            toast.success('Report downloaded to your device');
          }
        }
      });
    } catch (error) {
      toast.error('Failed to generate report', {
        description: 'Please try again or contact support if the issue persists.'
      });
    } finally {
      setIsRunningReport(false);
      setRunningReportId(null);
    }
  };

  const handleSaveReport = async () => {
    if (!reportName || !reportCategory || selectedFields.length === 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Report Saved Successfully', {
        description: `"${reportName}" has been saved to your custom reports.`
      });
      
      // Reset form
      setReportName('');
      setReportDescription('');
      setReportCategory('');
      setSelectedFields([]);
      setReportSchedule('manual');
      setIsBuilderDialogOpen(false);
    } catch (error) {
      toast.error('Failed to save report');
    }
  };

  const handleScheduleReport = async () => {
    if (!scheduleReportName || !scheduleCategory || !scheduleFrequency || !scheduleEmails) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create new scheduled report
      const newScheduledReport = {
        id: Date.now().toString(),
        name: scheduleReportName,
        description: scheduleDescription,
        category: scheduleCategory,
        fields: ['Date', 'Amount', 'Status'], // Mock fields
        filters: [],
        schedule: scheduleFrequency,
        lastRun: new Date().toISOString(),
        nextRun: getNextRunDate(scheduleFrequency),
        createdBy: 'Current User',
        createdDate: new Date().toISOString(),
        status: 'active',
        emails: scheduleEmails.split(',').map(email => email.trim()),
        format: scheduleFormat,
        time: scheduleTime
      };

      setScheduledReports(prev => [...prev, newScheduledReport]);
      
      toast.success('Report Scheduled Successfully', {
        description: `"${scheduleReportName}" has been scheduled for ${scheduleFrequency} delivery.`
      });
      
      // Reset form
      setScheduleReportName('');
      setScheduleDescription('');
      setScheduleCategory('');
      setScheduleFrequency('monthly');
      setScheduleTime('09:00');
      setScheduleEmails('');
      setScheduleFormat('pdf');
      setIsScheduleDialogOpen(false);
    } catch (error) {
      toast.error('Failed to schedule report');
    }
  };

  const handleStartBuilding = () => {
    setIsBuilderDialogOpen(true);
  };

  const handleScheduleNewReport = () => {
    setIsScheduleDialogOpen(true);
  };

  const handleFieldToggle = (fieldId: string) => {
    setSelectedFields(prev => 
      prev.includes(fieldId) 
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  const getFieldsForCategory = (category: string) => {
    return REPORT_FIELDS[category as keyof typeof REPORT_FIELDS] || [];
  };

  const getNextRunDate = (frequency: string) => {
    const now = new Date();
    switch (frequency) {
      case 'daily':
        return new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
      case 'weekly':
        return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
      case 'monthly':
        return new Date(now.getFullYear(), now.getMonth() + 1, now.getDate()).toISOString();
      case 'quarterly':
        return new Date(now.getFullYear(), now.getMonth() + 3, now.getDate()).toISOString();
      default:
        return new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
    }
  };

  const pauseSchedule = (reportId: string) => {
    setScheduledReports(prev => 
      prev.map(report => 
        report.id === reportId 
          ? { ...report, status: report.status === 'active' ? 'paused' : 'active' }
          : report
      )
    );
    toast.success('Schedule updated successfully');
  };

  const deleteSchedule = (reportId: string) => {
    setScheduledReports(prev => prev.filter(report => report.id !== reportId));
    toast.success('Scheduled report deleted successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Custom Reports</h2>
          <p className="text-muted-foreground">
            Build, save, and schedule custom reports
          </p>
        </div>
        <Button onClick={handleStartBuilding}>
          <Plus className="w-4 h-4 mr-2" />
          New Report
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="saved">Saved Reports</TabsTrigger>
          <TabsTrigger value="builder">Report Builder</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
        </TabsList>

        {/* Saved Reports */}
        <TabsContent value="saved" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Your Saved Reports</CardTitle>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="sales">Sales</SelectItem>
                      <SelectItem value="purchases">Purchases</SelectItem>
                      <SelectItem value="financial">Financial</SelectItem>
                      <SelectItem value="tax">Tax</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredReports.map((report) => (
                  <Card key={report.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium mb-1">{report.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                          <Badge variant="outline" className="text-xs">
                            {report.category}
                          </Badge>
                        </div>
                        <Badge variant={getStatusBadgeVariant(report.status)} className="text-xs">
                          {report.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 text-xs text-muted-foreground mb-4">
                        <div>Schedule: {report.schedule}</div>
                        <div>Last run: {formatDate(report.lastRun)}</div>
                        <div>Created by: {report.createdBy}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handleRunReport(report.id, report.name)}
                          disabled={isRunningReport && runningReportId === report.id}
                        >
                          {isRunningReport && runningReportId === report.id ? (
                            <>
                              <Clock className="w-3 h-3 mr-1 animate-spin" />
                              Running...
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 mr-1" />
                              Run
                            </>
                          )}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Report Builder */}
        <TabsContent value="builder" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Report Builder</CardTitle>
              <CardDescription>
                Create custom reports with drag-and-drop fields and filters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Settings className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Report Builder</h3>
                <p className="mb-4">Build custom reports with our intuitive drag-and-drop interface.</p>
                <Button onClick={handleStartBuilding}>
                  <Plus className="w-4 h-4 mr-2" />
                  Start Building
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scheduled Reports */}
        <TabsContent value="scheduled" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <CardDescription>
                    Manage automated report generation and delivery
                  </CardDescription>
                </div>
                <Button onClick={handleScheduleNewReport}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {scheduledReports.length > 0 ? (
                <div className="space-y-4">
                  {scheduledReports.map((report) => (
                    <Card key={report.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-medium">{report.name}</h4>
                              <Badge variant={getStatusBadgeVariant(report.status)} className="text-xs">
                                {report.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{report.description}</p>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Frequency:</span>
                                <div className="font-medium capitalize">{report.schedule}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Last Run:</span>
                                <div className="font-medium">{formatDate(report.lastRun)}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Next Run:</span>
                                <div className="font-medium">{formatDate(report.nextRun)}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Category:</span>
                                <div className="font-medium">{report.category}</div>
                              </div>
                            </div>

                            {report.emails && (
                              <div className="mt-3 text-sm">
                                <span className="text-muted-foreground">Recipients:</span>
                                <div className="flex items-center gap-1 mt-1">
                                  <Mail className="w-4 h-4 text-muted-foreground" />
                                  <span className="font-medium">{report.emails.join(', ')}</span>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2 ml-4">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => pauseSchedule(report.id)}
                            >
                              {report.status === 'active' ? (
                                <>
                                  <Pause className="w-3 h-3 mr-1" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="w-3 h-3 mr-1" />
                                  Resume
                                </>
                              )}
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRunReport(report.id, report.name)}
                            >
                              <RotateCcw className="w-3 h-3 mr-1" />
                              Run Now
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => deleteSchedule(report.id)}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Clock className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Scheduled Reports</h3>
                  <p className="mb-4">Set up automated report generation and email delivery.</p>
                  <Button onClick={handleScheduleNewReport}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Your First Report
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Report Builder Dialog */}
      <Dialog open={isBuilderDialogOpen} onOpenChange={setIsBuilderDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Build Custom Report</DialogTitle>
            <DialogDescription>
              Configure your custom report by selecting fields, filters, and schedule options.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="reportName">Report Name *</Label>
                <Input
                  id="reportName"
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  placeholder="Enter report name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reportCategory">Category *</Label>
                <Select value={reportCategory} onValueChange={setReportCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="purchases">Purchases</SelectItem>
                    <SelectItem value="financial">Financial</SelectItem>
                    <SelectItem value="tax">Tax</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reportDescription">Description</Label>
              <Input
                id="reportDescription"
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
                placeholder="Enter report description"
              />
            </div>

            {/* Fields Selection */}
            {reportCategory && (
              <div className="space-y-3">
                <Label>Select Fields *</Label>
                <div className="border rounded-lg p-4 max-h-48 overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {getFieldsForCategory(reportCategory).map((field) => (
                      <div key={field.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={field.id}
                          checked={selectedFields.includes(field.id)}
                          onCheckedChange={() => handleFieldToggle(field.id)}
                        />
                        <Label htmlFor={field.id} className="text-sm">
                          {field.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Selected {selectedFields.length} field(s)
                </p>
              </div>
            )}

            {/* Schedule */}
            <div className="space-y-2">
              <Label htmlFor="reportSchedule">Schedule</Label>
              <Select value={reportSchedule} onValueChange={setReportSchedule}>
                <SelectTrigger>
                  <SelectValue placeholder="Select schedule" />
                </SelectTrigger>
                <SelectContent>
                  {SCHEDULE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsBuilderDialogOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleSaveReport} className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Save Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Schedule Report Dialog */}
      <Dialog open={isScheduleDialogOpen} onOpenChange={setIsScheduleDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Schedule Report</DialogTitle>
            <DialogDescription>
              Set up automated report generation and email delivery.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="scheduleReportName">Report Name *</Label>
                <Input
                  id="scheduleReportName"
                  value={scheduleReportName}
                  onChange={(e) => setScheduleReportName(e.target.value)}
                  placeholder="Enter report name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="scheduleDescription">Description</Label>
                <Input
                  id="scheduleDescription"
                  value={scheduleDescription}
                  onChange={(e) => setScheduleDescription(e.target.value)}
                  placeholder="Enter report description"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="scheduleCategory">Category *</Label>
                <Select value={scheduleCategory} onValueChange={setScheduleCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="purchases">Purchases</SelectItem>
                    <SelectItem value="financial">Financial</SelectItem>
                    <SelectItem value="tax">Tax</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Schedule Settings */}
            <div className="space-y-4">
              <h4 className="font-medium">Schedule Settings</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="scheduleFrequency">Frequency *</Label>
                  <Select value={scheduleFrequency} onValueChange={setScheduleFrequency}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scheduleTime">Time</Label>
                  <Input
                    id="scheduleTime"
                    type="time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Delivery Settings */}
            <div className="space-y-4">
              <h4 className="font-medium">Delivery Settings</h4>
              
              <div className="space-y-2">
                <Label htmlFor="scheduleEmails">Email Recipients *</Label>
                <Input
                  id="scheduleEmails"
                  value={scheduleEmails}
                  onChange={(e) => setScheduleEmails(e.target.value)}
                  placeholder="Enter email addresses separated by commas"
                />
                <p className="text-xs text-muted-foreground">
                  Enter multiple email addresses separated by commas
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="scheduleFormat">Format</Label>
                <Select value={scheduleFormat} onValueChange={setScheduleFormat}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsScheduleDialogOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleScheduleReport} className="flex-1">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}