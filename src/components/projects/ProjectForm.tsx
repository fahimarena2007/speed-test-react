import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Folder, DollarSign, Users, Calendar, Tag } from 'lucide-react';
import { toast } from 'sonner'
import { PROJECT_STATUSES, PROJECT_TYPES, PROJECT_PRIORITIES, BUDGET_TYPES, RATE_TYPES } from './constants';
import { generateProjectId, validateProjectDates } from './utils';

interface ProjectFormProps {
  project?: any;
  onSave: (project: any) => void;
  onCancel: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ project, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    // Basic Information
    projectId: project?.projectId || generateProjectId(),
    name: project?.name || '',
    description: project?.description || '',
    clientId: project?.clientId || '',
    clientName: project?.clientName || '',
    status: project?.status || 'planning',
    priority: project?.priority || 'medium',
    type: project?.type || 'time_material',
    
    // Timeline
    startDate: project?.startDate || '',
    endDate: project?.endDate || '',
    
    // Budget & Estimates
    estimatedHours: project?.estimatedHours || 0,
    budgetAmount: project?.budgetAmount || 0,
    budgetType: project?.budgetType || 'both',
    
    // Billing
    hourlyRate: project?.hourlyRate || 0,
    rateType: project?.rateType || 'standard',
    billingFrequency: project?.billingFrequency || 'monthly',
    
    // Team
    projectManager: project?.projectManager || '',
    teamMembers: project?.teamMembers?.join(', ') || '',
    
    // Additional
    tags: project?.tags?.join(', ') || '',
    department: project?.department || '',
    notes: project?.notes || '',
    
    // Contract & Legal
    contractValue: project?.contractValue || 0,
    paymentTerms: project?.paymentTerms || '',
    
    // Settings
    requireTimeApproval: project?.requireTimeApproval ?? true,
    trackMilestones: project?.trackMilestones ?? true,
    allowOvertime: project?.allowOvertime ?? false
  });

  const [activeTab, setActiveTab] = useState('basic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      toast.error('Project name is required');
      return;
    }

    if (!formData.clientName.trim()) {
      toast.error('Client name is required');
      return;
    }

    if (!formData.startDate || !formData.endDate) {
      toast.error('Start date and end date are required');
      return;
    }

    if (!validateProjectDates(formData.startDate, formData.endDate)) {
      toast.error('End date must be after start date');
      return;
    }

    if (formData.estimatedHours <= 0) {
      toast.error('Estimated hours must be greater than 0');
      return;
    }

    if (!formData.projectManager.trim()) {
      toast.error('Project manager is required');
      return;
    }

    const projectData = {
      id: project?.id || Date.now(),
      ...formData,
      teamMembers: formData.teamMembers ? formData.teamMembers.split(',').map(member => member.trim()) : [],
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : [],
      
      // Initialize actuals for new projects
      actualHours: project?.actualHours || 0,
      actualCost: project?.actualCost || 0,
      billableHours: project?.billableHours || 0,
      nonBillableHours: project?.nonBillableHours || 0,
      totalBilled: project?.totalBilled || 0,
      outstandingAmount: project?.outstandingAmount || 0,
      
      createdAt: project?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(projectData);
    toast.success(project ? 'Project updated successfully' : 'Project created successfully');
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Mock client data - in real app, this would come from API
  const clients = [
    { id: 1, name: 'Tech Solutions Inc' },
    { id: 2, name: 'Retail Corp' },
    { id: 3, name: 'Enterprise Solutions' },
    { id: 4, name: 'Startup Ventures' }
  ];

  const departments = [
    'Development',
    'Design',
    'Marketing',
    'Infrastructure',
    'Consulting',
    'Support'
  ];

  const projectManagers = [
    'Sarah Johnson',
    'David Wilson',
    'Lisa Anderson',
    'Jennifer Lee',
    'Michael Roberts',
    'Amanda Smith'
  ];

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
        <h1>{project ? 'Edit Project' : 'New Project'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <Folder className="w-4 h-4" />
              Basic
            </TabsTrigger>
            <TabsTrigger value="timeline" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Timeline
            </TabsTrigger>
            <TabsTrigger value="budget" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Budget
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Team
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Basic Information Tab */}
          <TabsContent value="basic">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="projectId">Project ID</Label>
                  <Input
                    id="projectId"
                    value={formData.projectId}
                    disabled
                    className="font-mono"
                  />
                </div>

                <div>
                  <Label htmlFor="name">Project Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={3}
                    placeholder="Brief description of the project"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="clientName">Client *</Label>
                    <Select value={formData.clientName} onValueChange={(value) => handleInputChange('clientName', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select client" />
                      </SelectTrigger>
                      <SelectContent>
                        {clients.map(client => (
                          <SelectItem key={client.id} value={client.name}>
                            {client.name}
                          </SelectItem>
                        ))}
                        <SelectItem value="Internal Project">Internal Project</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map(dept => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {PROJECT_STATUSES.map(status => (
                          <SelectItem key={status.value} value={status.value}>
                            {status.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        {PROJECT_PRIORITIES.map(priority => (
                          <SelectItem key={priority.value} value={priority.value}>
                            {priority.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="type">Project Type</Label>
                    <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {PROJECT_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => handleInputChange('tags', e.target.value)}
                    placeholder="Web Development, UI/UX, Frontend (comma separated)"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline">
            <Card>
              <CardHeader>
                <CardTitle>Project Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate">Start Date *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange('startDate', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="endDate">End Date *</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => handleInputChange('endDate', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="estimatedHours">Estimated Hours *</Label>
                  <Input
                    id="estimatedHours"
                    type="number"
                    min="1"
                    value={formData.estimatedHours}
                    onChange={(e) => handleInputChange('estimatedHours', parseInt(e.target.value) || 0)}
                    required
                  />
                </div>

                {/* Timeline Summary */}
                {formData.startDate && formData.endDate && (
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Timeline Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="ml-2 font-medium">
                          {Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Hours/Day:</span>
                        <span className="ml-2 font-medium">
                          {formData.estimatedHours > 0 ? 
                            (formData.estimatedHours / Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24))).toFixed(1) 
                            : '0'
                          }
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Hours/Week:</span>
                        <span className="ml-2 font-medium">
                          {formData.estimatedHours > 0 ? 
                            (formData.estimatedHours / (Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24)) / 7)).toFixed(1)
                            : '0'
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Budget Tab */}
          <TabsContent value="budget">
            <Card>
              <CardHeader>
                <CardTitle>Budget & Billing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="budgetAmount">Budget Amount</Label>
                    <Input
                      id="budgetAmount"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.budgetAmount}
                      onChange={(e) => handleInputChange('budgetAmount', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="budgetType">Budget Type</Label>
                    <Select value={formData.budgetType} onValueChange={(value) => handleInputChange('budgetType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget type" />
                      </SelectTrigger>
                      <SelectContent>
                        {BUDGET_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hourlyRate">Hourly Rate</Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.hourlyRate}
                      onChange={(e) => handleInputChange('hourlyRate', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="rateType">Rate Type</Label>
                    <Select value={formData.rateType} onValueChange={(value) => handleInputChange('rateType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select rate type" />
                      </SelectTrigger>
                      <SelectContent>
                        {RATE_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contractValue">Contract Value</Label>
                    <Input
                      id="contractValue"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.contractValue}
                      onChange={(e) => handleInputChange('contractValue', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="paymentTerms">Payment Terms</Label>
                    <Input
                      id="paymentTerms"
                      value={formData.paymentTerms}
                      onChange={(e) => handleInputChange('paymentTerms', e.target.value)}
                      placeholder="Net 30"
                    />
                  </div>
                </div>

                {/* Budget Summary */}
                {(formData.budgetAmount > 0 || formData.hourlyRate > 0) && (
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Budget Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      {formData.hourlyRate > 0 && formData.estimatedHours > 0 && (
                        <div>
                          <span className="text-muted-foreground">Estimated Revenue:</span>
                          <span className="ml-2 font-medium">
                            ${(formData.hourlyRate * formData.estimatedHours).toFixed(2)}
                          </span>
                        </div>
                      )}
                      {formData.budgetAmount > 0 && formData.hourlyRate > 0 && (
                        <div>
                          <span className="text-muted-foreground">Budget Hours:</span>
                          <span className="ml-2 font-medium">
                            {(formData.budgetAmount / formData.hourlyRate).toFixed(1)}h
                          </span>
                        </div>
                      )}
                      {formData.contractValue > 0 && (
                        <div>
                          <span className="text-muted-foreground">Contract Value:</span>
                          <span className="ml-2 font-medium">
                            ${formData.contractValue.toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team Tab */}
          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle>Team & Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="projectManager">Project Manager *</Label>
                  <Select value={formData.projectManager} onValueChange={(value) => handleInputChange('projectManager', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project manager" />
                    </SelectTrigger>
                    <SelectContent>
                      {projectManagers.map(manager => (
                        <SelectItem key={manager} value={manager}>
                          {manager}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="teamMembers">Team Members</Label>
                  <Textarea
                    id="teamMembers"
                    value={formData.teamMembers}
                    onChange={(e) => handleInputChange('teamMembers', e.target.value)}
                    rows={3}
                    placeholder="John Smith, Sarah Johnson, Michael Brown (comma separated)"
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    placeholder="Additional project notes or requirements"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Project Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="requireTimeApproval"
                      checked={formData.requireTimeApproval}
                      onChange={(e) => handleInputChange('requireTimeApproval', e.target.checked)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="requireTimeApproval">Require time entry approval</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="trackMilestones"
                      checked={formData.trackMilestones}
                      onChange={(e) => handleInputChange('trackMilestones', e.target.checked)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="trackMilestones">Track project milestones</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="allowOvertime"
                      checked={formData.allowOvertime}
                      onChange={(e) => handleInputChange('allowOvertime', e.target.checked)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="allowOvertime">Allow overtime tracking</Label>
                  </div>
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
            {project ? 'Update Project' : 'Create Project'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;