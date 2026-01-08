import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, Users, Calendar, DollarSign, Clock, Folder, TrendingUp, FileText } from 'lucide-react';
import { toast } from 'sonner'
import { 
  formatCurrency, 
  formatDate, 
  formatDateTime, 
  calculateProjectProgress, 
  getProjectStatusColor, 
  getPriorityColor,
  formatDuration,
  calculateProjectDuration
} from './utils';

const ProjectDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch project details
    const fetchProject = () => {
      const mockProjects = [
        {
          id: 1,
          projectId: 'PRJ-001234',
          name: 'Website Redesign',
          description: 'Complete redesign of company website with modern UI/UX approach, including responsive design, improved user experience, and integration with new backend systems.',
          clientId: 1,
          clientName: 'Tech Solutions Inc',
          status: 'active',
          priority: 'high',
          type: 'fixed_price',
          
          startDate: '2024-01-15',
          endDate: '2024-04-15',
          estimatedHours: 320,
          budgetAmount: 45000,
          
          // Team members
          projectManager: 'Sarah Johnson',
          teamMembers: ['John Smith', 'Michael Brown', 'Emily Davis', 'Alex Wilson'],
          
          // Progress and actuals
          actualHours: 185,
          actualCost: 27500,
          billableHours: 165,
          nonBillableHours: 20,
          
          // Billing information
          hourlyRate: 150,
          totalBilled: 24750,
          outstandingAmount: 2750,
          
          // Additional details
          tags: ['Web Development', 'UI/UX', 'Frontend', 'Responsive Design'],
          department: 'Development',
          
          // Contract details
          contractValue: 45000,
          paymentTerms: 'Net 30',
          
          // Settings
          requireTimeApproval: true,
          trackMilestones: true,
          allowOvertime: false,
          
          // Recent activity
          recentActivities: [
            {
              id: 1,
              type: 'time_entry',
              description: 'John Smith logged 8 hours for Frontend Development',
              timestamp: '2024-03-15T10:30:00Z',
              user: 'John Smith'
            },
            {
              id: 2,
              type: 'status_update',
              description: 'Project status updated to Active',
              timestamp: '2024-03-14T14:20:00Z',
              user: 'Sarah Johnson'
            },
            {
              id: 3,
              type: 'budget_update',
              description: 'Budget increased to $45,000',
              timestamp: '2024-03-10T09:15:00Z',
              user: 'Finance Team'
            }
          ],
          
          // Time tracking summary
          timeTracking: {
            thisWeek: 32,
            lastWeek: 28,
            thisMonth: 125,
            lastMonth: 90
          },
          
          // Milestones
          milestones: [
            {
              id: 1,
              name: 'Design Phase Completion',
              dueDate: '2024-02-15',
              status: 'completed',
              completedDate: '2024-02-14'
            },
            {
              id: 2,
              name: 'Frontend Development',
              dueDate: '2024-03-20',
              status: 'in_progress',
              completedDate: null
            },
            {
              id: 3,
              name: 'Backend Integration',
              dueDate: '2024-04-01',
              status: 'pending',
              completedDate: null
            },
            {
              id: 4,
              name: 'Testing & Launch',
              dueDate: '2024-04-15',
              status: 'pending',
              completedDate: null
            }
          ],
          
          createdAt: '2024-01-10T10:00:00Z',
          updatedAt: '2024-03-15T14:30:00Z'
        }
      ];
      
      const found = mockProjects.find(proj => proj.id === parseInt(id || '0'));
      setProject(found);
      setLoading(false);
    };

    fetchProject();
  }, [id]);

  const handleEdit = () => {
    navigate(`/projects/edit/${id}`);
  };

  const handleExport = () => {
    if (!project) return;
    
    toast.success('Exporting project details...');
    
    setTimeout(() => {
      const projectData = `
PROJECT DETAILS
===============

Project Information:
Project ID: ${project.projectId}
Name: ${project.name}
Description: ${project.description}
Client: ${project.clientName}
Status: ${project.status.toUpperCase()}
Priority: ${project.priority.toUpperCase()}
Type: ${project.type.replace('_', ' ').toUpperCase()}

Timeline:
Start Date: ${formatDate(project.startDate)}
End Date: ${formatDate(project.endDate)}
Duration: ${formatDuration(calculateProjectDuration(project.startDate, project.endDate))}
Progress: ${calculateProjectProgress(project.startDate, project.endDate)}%

Budget & Financial:
Estimated Hours: ${project.estimatedHours}
Budget Amount: ${formatCurrency(project.budgetAmount)}
Contract Value: ${formatCurrency(project.contractValue)}
Hourly Rate: ${formatCurrency(project.hourlyRate)}
Payment Terms: ${project.paymentTerms}

Actuals:
Actual Hours: ${project.actualHours}
Actual Cost: ${formatCurrency(project.actualCost)}
Billable Hours: ${project.billableHours}
Non-Billable Hours: ${project.nonBillableHours}

Billing:
Total Billed: ${formatCurrency(project.totalBilled)}
Outstanding: ${formatCurrency(project.outstandingAmount)}

Team:
Project Manager: ${project.projectManager}
Team Members: ${project.teamMembers.join(', ')}

Settings:
Time Approval Required: ${project.requireTimeApproval ? 'Yes' : 'No'}
Track Milestones: ${project.trackMilestones ? 'Yes' : 'No'}
Allow Overtime: ${project.allowOvertime ? 'Yes' : 'No'}

Milestones:
${project.milestones.map((milestone: any) => `
${milestone.name}:
  Due Date: ${formatDate(milestone.dueDate)}
  Status: ${milestone.status.toUpperCase()}
  ${milestone.completedDate ? `Completed: ${formatDate(milestone.completedDate)}` : ''}
`).join('\n')}

Tags: ${project.tags.join(', ')}
Department: ${project.department}

Created: ${formatDateTime(project.createdAt)}
Last Updated: ${formatDateTime(project.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([projectData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Project_Details_${project.projectId}_${project.name.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Project details exported successfully');
    }, 1000);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading project details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <Folder className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Project Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/projects')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  const progress = calculateProjectProgress(project.startDate, project.endDate);
  const budgetUtilization = project.budgetAmount > 0 ? (project.actualCost / project.budgetAmount) * 100 : 0;
  const hoursUtilization = project.estimatedHours > 0 ? (project.actualHours / project.estimatedHours) * 100 : 0;

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/projects')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
        
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Folder className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1>{project.name}</h1>
              <p className="text-muted-foreground">
                {project.projectId} • {project.clientName}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="default" className={getProjectStatusColor(project.status)}>
                  {project.status.replace('_', ' ')}
                </Badge>
                <Badge variant="default" className={getPriorityColor(project.priority)}>
                  {project.priority}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button onClick={handleEdit}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Project
            </Button>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              <div className="text-2xl font-bold">{progress}%</div>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {Math.ceil((new Date(project.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Budget
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{formatCurrency(project.budgetAmount)}</div>
            <div className="flex items-center gap-2">
              <Progress value={budgetUtilization} className="h-2 flex-1" />
              <span className="text-xs text-muted-foreground">{Math.round(budgetUtilization)}%</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(project.actualCost)} spent
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{project.actualHours}</div>
            <div className="flex items-center gap-2">
              <Progress value={hoursUtilization} className="h-2 flex-1" />
              <span className="text-xs text-muted-foreground">{Math.round(hoursUtilization)}%</span>
            </div>
            <p className="text-xs text-muted-foreground">
              of {project.estimatedHours} estimated
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="w-4 h-4" />
              Team
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{project.teamMembers.length}</div>
            <p className="text-xs text-muted-foreground">
              members
            </p>
            <p className="text-xs text-muted-foreground">
              PM: {project.projectManager}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Description</label>
                  <p className="mt-1">{project.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Type</label>
                    <p className="mt-1 capitalize">{project.type.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Department</label>
                    <p className="mt-1">{project.department}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Tags</label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {project.tags.map((tag: string) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Start Date</label>
                    <p className="mt-1 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {formatDate(project.startDate)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">End Date</label>
                    <p className="mt-1 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {formatDate(project.endDate)}
                    </p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Duration</label>
                  <p className="mt-1">{formatDuration(calculateProjectDuration(project.startDate, project.endDate))}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Progress</label>
                  <div className="mt-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Overall Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Project Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {project.milestones.map((milestone: any, index: number) => (
                  <div key={milestone.id} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        milestone.status === 'completed' 
                          ? 'bg-green-500 border-green-500' 
                          : milestone.status === 'in_progress'
                          ? 'bg-blue-500 border-blue-500'
                          : 'border-gray-300'
                      }`} />
                      {index < project.milestones.length - 1 && (
                        <div className="w-px h-12 bg-border mt-2" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium">{milestone.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            Due: {formatDate(milestone.dueDate)}
                          </p>
                          {milestone.completedDate && (
                            <p className="text-sm text-green-600">
                              Completed: {formatDate(milestone.completedDate)}
                            </p>
                          )}
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={
                            milestone.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : milestone.status === 'in_progress'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }
                        >
                          {milestone.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team">
          <Card>
            <CardHeader>
              <CardTitle>Project Team</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Project Manager</h4>
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{project.projectManager}</p>
                      <p className="text-sm text-muted-foreground">Project Manager</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Team Members</h4>
                  <div className="grid gap-3">
                    {project.teamMembers.map((member: string) => (
                      <div key={member} className="flex items-center gap-3 p-3 border rounded-lg">
                        <div className="w-10 h-10 bg-secondary/50 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{member}</p>
                          <p className="text-sm text-muted-foreground">Team Member</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financials Tab */}
        <TabsContent value="financials">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-sm text-muted-foreground">Contract Value</div>
                    <div className="text-xl font-bold">{formatCurrency(project.contractValue)}</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-sm text-muted-foreground">Budget Amount</div>
                    <div className="text-xl font-bold">{formatCurrency(project.budgetAmount)}</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-sm text-muted-foreground">Total Billed</div>
                    <div className="text-xl font-bold text-green-600">{formatCurrency(project.totalBilled)}</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-sm text-muted-foreground">Outstanding</div>
                    <div className="text-xl font-bold text-orange-600">{formatCurrency(project.outstandingAmount)}</div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Hourly Rate:</span>
                    <span>{formatCurrency(project.hourlyRate)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Payment Terms:</span>
                    <span>{project.paymentTerms}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Billable Hours:</span>
                    <span>{project.billableHours}h</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Non-Billable Hours:</span>
                    <span>{project.nonBillableHours}h</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {project.recentActivities.map((activity: any) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{activity.description}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{activity.user}</span>
                        <span>•</span>
                        <span>{formatDateTime(activity.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProjectDetail;