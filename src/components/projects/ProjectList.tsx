import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, Users, Calendar, DollarSign, Clock, Folder } from 'lucide-react';
import ProjectForm from './ProjectForm';
import { toast } from 'sonner'
import { formatCurrency, formatDate, calculateProjectProgress, getProjectStatusColor, getPriorityColor } from './utils';

const ProjectList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [projects, setProjects] = useState([
    {
      id: 1,
      projectId: 'PRJ-001234',
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI/UX',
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
      teamMembers: ['John Smith', 'Michael Brown', 'Emily Davis'],
      
      // Progress
      actualHours: 185,
      actualCost: 27500,
      billableHours: 165,
      nonBillableHours: 20,
      
      // Billing
      hourlyRate: 150,
      totalBilled: 24750,
      outstandingAmount: 2750,
      
      // Tags and categories
      tags: ['Web Development', 'UI/UX', 'Frontend'],
      department: 'Development',
      
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-03-01T14:30:00Z'
    },
    {
      id: 2,
      projectId: 'PRJ-001235',
      name: 'Mobile App Development',
      description: 'iOS and Android mobile application for inventory management',
      clientId: 2,
      clientName: 'Retail Corp',
      status: 'planning',
      priority: 'medium',
      type: 'time_material',
      
      startDate: '2024-03-01',
      endDate: '2024-08-31',
      estimatedHours: 800,
      budgetAmount: 120000,
      
      projectManager: 'David Wilson',
      teamMembers: ['Alice Cooper', 'Bob Johnson', 'Carol Smith'],
      
      actualHours: 0,
      actualCost: 0,
      billableHours: 0,
      nonBillableHours: 0,
      
      hourlyRate: 165,
      totalBilled: 0,
      outstandingAmount: 0,
      
      tags: ['Mobile Development', 'React Native', 'API Integration'],
      department: 'Development',
      
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-20T11:15:00Z'
    },
    {
      id: 3,
      projectId: 'PRJ-001236',
      name: 'Data Migration Project',
      description: 'Migrate legacy data to new cloud-based system',
      clientId: 3,
      clientName: 'Enterprise Solutions',
      status: 'on_hold',
      priority: 'low',
      type: 'fixed_price',
      
      startDate: '2024-02-01',
      endDate: '2024-05-01',
      estimatedHours: 240,
      budgetAmount: 28000,
      
      projectManager: 'Lisa Anderson',
      teamMembers: ['Tom Wilson', 'Anna Brown'],
      
      actualHours: 45,
      actualCost: 6750,
      billableHours: 40,
      nonBillableHours: 5,
      
      hourlyRate: 140,
      totalBilled: 5600,
      outstandingAmount: 1150,
      
      tags: ['Data Migration', 'Cloud', 'Backend'],
      department: 'Infrastructure',
      
      createdAt: '2024-01-25T10:00:00Z',
      updatedAt: '2024-02-28T09:45:00Z'
    },
    {
      id: 4,
      projectId: 'PRJ-001237',
      name: 'Marketing Campaign Portal',
      description: 'Internal portal for managing marketing campaigns',
      clientId: null,
      clientName: 'Internal Project',
      status: 'completed',
      priority: 'medium',
      type: 'internal',
      
      startDate: '2023-11-01',
      endDate: '2024-01-31',
      estimatedHours: 160,
      budgetAmount: 0,
      
      projectManager: 'Jennifer Lee',
      teamMembers: ['Mark Davis', 'Rachel Green'],
      
      actualHours: 175,
      actualCost: 17500,
      billableHours: 0,
      nonBillableHours: 175,
      
      hourlyRate: 0,
      totalBilled: 0,
      outstandingAmount: 0,
      
      tags: ['Internal', 'Web Portal', 'Marketing'],
      department: 'Marketing',
      
      createdAt: '2023-10-20T10:00:00Z',
      updatedAt: '2024-02-01T16:20:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/projects/new') {
      setEditingProject(null);
      setShowForm(true);
    } else if (path.startsWith('/projects/edit/') && id) {
      const projectToEdit = projects.find(proj => proj.id === parseInt(id));
      if (projectToEdit) {
        setEditingProject(projectToEdit);
        setShowForm(true);
      } else {
        toast.error('Project not found');
        navigate('/projects');
      }
    } else {
      setShowForm(false);
      setEditingProject(null);
    }
  }, [location.pathname, id, projects, navigate]);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = 
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.projectId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    const matchesClient = clientFilter === 'all' || project.clientName === clientFilter;
    const matchesPriority = priorityFilter === 'all' || project.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesClient && matchesPriority;
  });

  const handleAddProject = () => {
    navigate('/projects/new');
  };

  const handleViewProject = (projectId: number) => {
    navigate(`/projects/${projectId}`);
  };

  const handleEditProject = (project: any) => {
    navigate(`/projects/edit/${project.id}`);
  };

  const handleDeleteProject = (projectId: number) => {
    setProjects(prev => prev.filter(proj => proj.id !== projectId));
    toast.success('Project deleted successfully');
  };

  const handleSaveProject = (projectData: any) => {
    if (editingProject) {
      setProjects(prev => prev.map(proj => proj.id === projectData.id ? projectData : proj));
    } else {
      setProjects(prev => [...prev, projectData]);
    }
    navigate('/projects');
  };

  const handleCancelForm = () => {
    navigate('/projects');
  };

  const handleDuplicateProject = (project: any) => {
    const duplicatedProject = {
      ...project,
      id: Date.now(),
      projectId: `PRJ-${Date.now().toString().slice(-6)}`,
      name: `${project.name} (Copy)`,
      status: 'planning',
      actualHours: 0,
      actualCost: 0,
      billableHours: 0,
      nonBillableHours: 0,
      totalBilled: 0,
      outstandingAmount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setProjects(prev => [...prev, duplicatedProject]);
    toast.success('Project duplicated successfully');
  };

  const handleExportProject = (project: any) => {
    toast.success('Exporting project data...');
    
    setTimeout(() => {
      const projectData = `
PROJECT INFORMATION
===================

Project Details:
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
Progress: ${calculateProjectProgress(project.startDate, project.endDate)}%

Budget & Estimates:
Estimated Hours: ${project.estimatedHours}
Budget Amount: ${formatCurrency(project.budgetAmount)}
Hourly Rate: ${formatCurrency(project.hourlyRate)}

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

Tags: ${project.tags.join(', ')}
Department: ${project.department}

Created: ${formatDate(project.createdAt)}
Last Updated: ${formatDate(project.updatedAt)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([projectData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Project_${project.projectId}_${project.name.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Project data exported successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <ProjectForm
        project={editingProject}
        onSave={handleSaveProject}
        onCancel={handleCancelForm}
      />
    );
  }

  // Get unique values for filters
  const uniqueClients = [...new Set(projects.map(proj => proj.clientName))];
  
  // Calculate statistics
  const totalProjects = projects.length;
  const activeProjects = projects.filter(proj => proj.status === 'active').length;
  const completedProjects = projects.filter(proj => proj.status === 'completed').length;
  const totalRevenue = projects.reduce((sum, proj) => sum + proj.totalBilled, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Projects</h1>
          <p className="text-muted-foreground">Manage your projects and track progress</p>
        </div>
        <Button onClick={handleAddProject}>
          <Plus className="w-4 h-4 mr-2" />
          New Project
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
                  placeholder="Search projects by name, ID, client, or description..."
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
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="on_hold">On Hold</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={clientFilter} onValueChange={setClientFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by client" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Clients</SelectItem>
                  {uniqueClients.map(client => (
                    <SelectItem key={`client-${client}`} value={client}>
                      {client}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Projects</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalProjects}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{activeProjects}</div>
            <p className="text-xs text-muted-foreground">
              in progress
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-blue-600">{completedProjects}</div>
            <p className="text-xs text-muted-foreground">
              {totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0}% completion rate
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalRevenue)}
            </div>
            <p className="text-xs text-muted-foreground">
              billed to date
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Projects Table */}
      <Card>
        <CardHeader>
          <CardTitle>Projects ({filteredProjects.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead className="text-right">Budget</TableHead>
                  <TableHead className="text-right">Billed</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map((project) => {
                  const progress = calculateProjectProgress(project.startDate, project.endDate);
                  
                  return (
                    <TableRow key={project.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <Folder className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {project.projectId} | {project.projectManager}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {project.clientName}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default" className={getProjectStatusColor(project.status)}>
                          {project.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default" className={getPriorityColor(project.priority)}>
                          {project.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress value={progress} className="w-20" />
                          <div className="text-xs text-muted-foreground">{progress}%</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div>
                          <div className="font-medium">
                            {formatCurrency(project.budgetAmount)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {project.estimatedHours}h est.
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div>
                          <div className="font-medium text-green-600">
                            {formatCurrency(project.totalBilled)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {project.actualHours}h actual
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="w-3 h-3" />
                          {formatDate(project.endDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewProject(project.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditProject(project)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDuplicateProject(project)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleExportProject(project)}>
                              <Download className="mr-2 h-4 w-4" />
                              Export
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDeleteProject(project.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No projects found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || clientFilter !== 'all' || priorityFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setClientFilter('all');
                    setPriorityFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddProject} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Project
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectList;