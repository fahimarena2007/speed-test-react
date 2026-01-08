import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Plus, Trash2, Calendar, Clock } from 'lucide-react';
import { toast } from 'sonner'
import { TIME_ENTRY_TYPES, TASK_CATEGORIES } from './constants';
import { generateTimesheetId, calculateHours, formatHours, validateTimeEntry, getWeekStart, getWeekEnd } from './utils';

interface TimesheetFormProps {
  timesheet?: any;
  onSave: (timesheet: any) => void;
  onCancel: () => void;
}

const TimesheetForm: React.FC<TimesheetFormProps> = ({ timesheet, onSave, onCancel }) => {
  // Initialize with current week if new timesheet
  const today = new Date();
  const weekStart = getWeekStart(today);
  const weekEnd = getWeekEnd(today);

  const [formData, setFormData] = useState({
    timesheetId: timesheet?.timesheetId || generateTimesheetId(),
    employeeId: timesheet?.employeeId || 1,
    employeeName: timesheet?.employeeName || 'John Smith',
    weekStarting: timesheet?.weekStarting || weekStart.toISOString().split('T')[0],
    weekEnding: timesheet?.weekEnding || weekEnd.toISOString().split('T')[0],
    status: timesheet?.status || 'draft'
  });

  const [entries, setEntries] = useState(timesheet?.entries || []);

  // Mock data - in real app, this would come from API
  const projects = [
    { id: 1, name: 'Website Redesign', rate: 150 },
    { id: 2, name: 'Mobile App Development', rate: 165 },
    { id: 3, name: 'Data Migration Project', rate: 140 },
    { id: 4, name: 'Marketing Campaign Portal', rate: 0 }
  ];

  const employees = [
    { id: 1, name: 'John Smith' },
    { id: 2, name: 'Sarah Johnson' },
    { id: 3, name: 'Michael Brown' },
    { id: 4, name: 'Emily Davis' }
  ];

  const addTimeEntry = () => {
    const newEntry = {
      id: Date.now(),
      date: formData.weekStarting,
      projectId: '',
      projectName: '',
      taskCategory: 'Development',
      description: '',
      startTime: '09:00',
      endTime: '17:00',
      hours: 8,
      billable: true,
      approved: false,
      rate: 0
    };
    setEntries([...entries, newEntry]);
  };

  const removeTimeEntry = (entryId: number) => {
    setEntries(entries.filter(entry => entry.id !== entryId));
  };

  const updateTimeEntry = (entryId: number, field: string, value: any) => {
    setEntries(entries.map(entry => {
      if (entry.id === entryId) {
        const updatedEntry = { ...entry, [field]: value };
        
        // Update project name and rate when project changes
        if (field === 'projectId') {
          const project = projects.find(p => p.id === parseInt(value));
          if (project) {
            updatedEntry.projectName = project.name;
            updatedEntry.rate = project.rate;
            updatedEntry.billable = project.rate > 0;
          }
        }
        
        // Recalculate hours when start/end time changes
        if (field === 'startTime' || field === 'endTime') {
          if (validateTimeEntry(updatedEntry.startTime, updatedEntry.endTime)) {
            updatedEntry.hours = calculateHours(updatedEntry.startTime, updatedEntry.endTime);
          }
        }
        
        return updatedEntry;
      }
      return entry;
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (entries.length === 0) {
      toast.error('Please add at least one time entry');
      return;
    }

    // Validate all time entries
    for (const entry of entries) {
      if (!entry.projectId) {
        toast.error('Please select a project for all time entries');
        return;
      }
      if (!entry.description.trim()) {
        toast.error('Please add description for all time entries');
        return;
      }
      if (!validateTimeEntry(entry.startTime, entry.endTime)) {
        toast.error('End time must be after start time for all entries');
        return;
      }
    }

    // Calculate totals
    const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);
    const billableHours = entries.filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0);
    const nonBillableHours = entries.filter(entry => !entry.billable).reduce((sum, entry) => sum + entry.hours, 0);
    const overtimeHours = Math.max(0, totalHours - 40);

    const timesheetData = {
      id: timesheet?.id || Date.now(),
      ...formData,
      entries,
      totalHours,
      billableHours,
      nonBillableHours,
      overtimeHours,
      submittedAt: timesheet?.submittedAt || null,
      approvedAt: timesheet?.approvedAt || null,
      approvedBy: timesheet?.approvedBy || null,
      createdAt: timesheet?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(timesheetData);
    toast.success(timesheet ? 'Timesheet updated successfully' : 'Timesheet created successfully');
  };

  const handleSubmitForApproval = () => {
    if (entries.length === 0) {
      toast.error('Please add at least one time entry');
      return;
    }

    // Validation for submission
    for (const entry of entries) {
      if (!entry.projectId || !entry.description.trim()) {
        toast.error('All time entries must have project and description');
        return;
      }
    }

    const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);
    const billableHours = entries.filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0);
    const nonBillableHours = entries.filter(entry => !entry.billable).reduce((sum, entry) => sum + entry.hours, 0);
    const overtimeHours = Math.max(0, totalHours - 40);

    const timesheetData = {
      id: timesheet?.id || Date.now(),
      ...formData,
      status: 'submitted',
      entries,
      totalHours,
      billableHours,
      nonBillableHours,
      overtimeHours,
      submittedAt: new Date().toISOString(),
      approvedAt: null,
      approvedBy: null,
      createdAt: timesheet?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(timesheetData);
    toast.success('Timesheet submitted for approval');
  };

  const generateWeekDays = () => {
    const start = new Date(formData.weekStarting);
    const days: string[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const weekDays = generateWeekDays();
  const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);
  const billableHours = entries.filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0);

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Timesheets
        </Button>
        <h1>{timesheet ? 'Edit Timesheet' : 'New Timesheet'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Timesheet Header */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Timesheet Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="timesheetId">Timesheet ID</Label>
                <Input
                  id="timesheetId"
                  value={formData.timesheetId}
                  disabled
                  className="font-mono"
                />
              </div>
              <div>
                <Label htmlFor="employeeName">Employee</Label>
                <Select 
                  value={formData.employeeName} 
                  onValueChange={(value) => {
                    const employee = employees.find(emp => emp.name === value);
                    setFormData(prev => ({ 
                      ...prev, 
                      employeeName: value,
                      employeeId: employee?.id || 1
                    }));
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map(employee => (
                      <SelectItem key={employee.id} value={employee.name}>
                        {employee.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="weekStarting">Week Starting</Label>
                <Input
                  id="weekStarting"
                  type="date"
                  value={formData.weekStarting}
                  onChange={(e) => {
                    const start = new Date(e.target.value);
                    const end = new Date(start);
                    end.setDate(start.getDate() + 6);
                    setFormData(prev => ({
                      ...prev,
                      weekStarting: e.target.value,
                      weekEnding: end.toISOString().split('T')[0]
                    }));
                  }}
                />
              </div>
              <div>
                <Label htmlFor="weekEnding">Week Ending</Label>
                <Input
                  id="weekEnding"
                  type="date"
                  value={formData.weekEnding}
                  disabled
                />
              </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
              <div className="text-center">
                <div className="text-lg font-semibold">{formatHours(totalHours)}</div>
                <div className="text-sm text-muted-foreground">Total Hours</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">{formatHours(billableHours)}</div>
                <div className="text-sm text-muted-foreground">Billable Hours</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-orange-600">
                  {formatHours(Math.max(0, totalHours - 40))}
                </div>
                <div className="text-sm text-muted-foreground">Overtime Hours</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Time Entries */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Time Entries</CardTitle>
              <Button type="button" onClick={addTimeEntry} variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Entry
              </Button>
            </div>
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
                    <TableHead>Start Time</TableHead>
                    <TableHead>End Time</TableHead>
                    <TableHead className="text-right">Hours</TableHead>
                    <TableHead>Billable</TableHead>
                    <TableHead className="w-[50px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell>
                        <Select 
                          value={entry.date} 
                          onValueChange={(value) => updateTimeEntry(entry.id, 'date', value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {weekDays.map(day => {
                              const dayName = new Date(day).toLocaleDateString('en-US', { weekday: 'short' });
                              const dayDate = new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                              return (
                                <SelectItem key={day} value={day}>
                                  {dayName} {dayDate}
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Select 
                          value={entry.projectId.toString()} 
                          onValueChange={(value) => updateTimeEntry(entry.id, 'projectId', value)}
                        >
                          <SelectTrigger className="w-48">
                            <SelectValue placeholder="Select project" />
                          </SelectTrigger>
                          <SelectContent>
                            {projects.map(project => (
                              <SelectItem key={project.id} value={project.id.toString()}>
                                {project.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Select 
                          value={entry.taskCategory} 
                          onValueChange={(value) => updateTimeEntry(entry.id, 'taskCategory', value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {TASK_CATEGORIES.map(category => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          value={entry.description}
                          onChange={(e) => updateTimeEntry(entry.id, 'description', e.target.value)}
                          placeholder="Description of work performed"
                          className="w-64"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="time"
                          value={entry.startTime}
                          onChange={(e) => updateTimeEntry(entry.id, 'startTime', e.target.value)}
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="time"
                          value={entry.endTime}
                          onChange={(e) => updateTimeEntry(entry.id, 'endTime', e.target.value)}
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="font-medium">{formatHours(entry.hours)}</span>
                      </TableCell>
                      <TableCell>
                        <input
                          type="checkbox"
                          checked={entry.billable}
                          onChange={(e) => updateTimeEntry(entry.id, 'billable', e.target.checked)}
                          className="w-4 h-4"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTimeEntry(entry.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {entries.length === 0 && (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">No time entries added yet.</p>
                <Button type="button" onClick={addTimeEntry}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Time Entry
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-between mt-6">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          
          <div className="flex gap-2">
            <Button type="submit" variant="outline">
              Save Draft
            </Button>
            {(formData.status === 'draft' || formData.status === 'rejected') && (
              <Button type="button" onClick={handleSubmitForApproval}>
                Submit for Approval
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default TimesheetForm;