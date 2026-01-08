//@ts-nocheck
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Copy, Shield, Users, Settings, Lock } from 'lucide-react';
import RoleForm from './RoleForm';
import { toast } from 'sonner'
import { formatDateTime, getRoleTypeColor } from './utils';
import { useGetRolesQuery } from '../../app/api/RolesApi';

const RoleList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const { data: fetchedRoles, error, isLoading, refetch } = useGetRolesQuery();
  const [roles, setRoles] = useState<any[]>([]);
  // console.log("role", fetchedRoles)

  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingRole, setEditingRole] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/roles/new') {
      setEditingRole(null);
      setShowForm(true);
    } else if (path.startsWith('/roles/edit/') && id) {
      const roleToEdit = roles.find(role => role.id === parseInt(id));
      if (roleToEdit) {
        setEditingRole(roleToEdit);
        setShowForm(true);
      } else {
        toast.error('Role not found');
        navigate('/roles');
      }
    } else {
      setShowForm(false);
      setEditingRole(null);
    }
  }, [location.pathname, id, roles, navigate]);

  useEffect(() => {
    if (fetchedRoles) {
      setRoles(fetchedRoles);
    }
  }, [fetchedRoles]);

  useEffect(() => {
    refetch();
  }, [location.pathname, refetch]);

  const filteredRoles = roles.filter(role => {
    const matchesSearch = 
      role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.roleId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || role.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && role.isActive) ||
      (statusFilter === 'inactive' && !role.isActive);
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleAddRole = () => {
    navigate('/roles/new');
  };

  const handleViewRole = (roleId: number) => {
    navigate(`/roles/${roleId}`);
  };

  const handleEditRole = (role: any) => {
    navigate(`/roles/edit/${role.id}`);
  };

  const handleDeleteRole = (role: any) => {
    if (role.isDefault) {
      toast.error('Cannot delete system default roles');
      return;
    }
    if (role.userCount > 0) {
      toast.error('Cannot delete roles that are assigned to users');
      return;
    }
    setRoleToDelete(role);
    setShowDeleteDialog(true);
  };

  const confirmDeleteRole = () => {
    if (roleToDelete) {
      setRoles(prev => prev.filter(role => role.id !== roleToDelete.id));
      toast.success('Role deleted successfully');
      setShowDeleteDialog(false);
      setRoleToDelete(null);
    }
  };

  const handleSaveRole = (roleData: any) => {
    if (editingRole) {
      setRoles(prev => prev.map(role => role.id === roleData.id ? roleData : role));
    } else {
      setRoles(prev => [...prev, roleData]);
    }
    navigate('/roles');
  };

  const handleCancelForm = () => {
    navigate('/roles');
  };

  const handleDuplicateRole = (role: any) => {
    const duplicatedRole = {
      ...role,
      id: Date.now(),
      roleId: `ROLE-${Date.now().toString().slice(-6)}`,
      name: `${role.name} (Copy)`,
      type: 'custom',
      isDefault: false,
      userCount: 0,
      activeUsers: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'Current User',
      updatedBy: 'Current User'
    };
    setRoles(prev => [...prev, duplicatedRole]);
    toast.success('Role duplicated successfully');
  };

  const handleToggleStatus = (role: any) => {
    if (role.isDefault && !role.isActive) {
      toast.error('Cannot disable system default roles');
      return;
    }
    
    const newStatus = !role.isActive;
    setRoles(prev => prev.map(r => 
      r.id === role.id ? { 
        ...r, 
        isActive: newStatus, 
        updatedAt: new Date().toISOString(),
        updatedBy: 'Current User'
      } : r
    ));
    toast.success(`Role ${newStatus ? 'activated' : 'deactivated'} successfully`);
  };

  if (isLoading) {
    return <div className="container mx-auto p-6 text-center">Loading roles...</div>;
  }

  if (error) {
    let errorMessage = 'An unknown error occurred';
    // @ts-ignore - RTK Query error union handling
    if ('status' in error) {
      // @ts-ignore
      errorMessage = JSON.stringify(error.data);
    } else if (typeof error === 'object' && error && 'message' in (error as any)) {
      // @ts-ignore
      errorMessage = (error as any).message || errorMessage;
    }
    return <div className="container mx-auto p-6 text-center text-red-500">Error loading roles: {errorMessage}</div>;
  }

  if (showForm) {
    return (
      <RoleForm
        role={editingRole}
        onSave={handleSaveRole}
        onCancel={handleCancelForm}
      />
    );
  }

  // Calculate statistics
  const totalRoles = roles.length;
  const activeRoles = roles.filter(r => r.isActive).length;
  const customRoles = roles.filter(r => r.type === 'custom').length;
  const totalAssignedUsers = roles.reduce((sum, role) => sum + role.userCount, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Role Management</h1>
          <p className="text-muted-foreground">Manage roles and permissions for your organization</p>
        </div>
        <Button onClick={handleAddRole}>
          <Plus className="w-4 h-4 mr-2" />
          Create Role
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
                  placeholder="Search by role name, description, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                  <SelectItem value="department">Department</SelectItem>
                  <SelectItem value="project">Project</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Total Roles
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalRoles}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Active Roles
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{activeRoles}</div>
            <p className="text-xs text-muted-foreground">
              {totalRoles > 0 ? Math.round((activeRoles / totalRoles) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Custom Roles
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-blue-600">{customRoles}</div>
            <p className="text-xs text-muted-foreground">
              organization specific
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="w-4 h-4" />
              Assigned Users
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalAssignedUsers}</div>
            <p className="text-xs text-muted-foreground">
              across all roles
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Roles Table */}
      <Card>
        <CardHeader>
          <CardTitle>Roles ({filteredRoles.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Modified</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRoles.map((role) => {
                  const permissionCount = Object.values(role.permissions).reduce(
                    (total: number, perms: any) => total + perms.length, 0
                  );
                  
                  return (
                    <TableRow key={role.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Shield className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium">{role.name}</div>
                            <div className="text-sm text-muted-foreground line-clamp-1">
                              {role.description}
                            </div>
                            <div className="text-xs text-muted-foreground font-mono">
                              {role.roleId}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="default" className={getRoleTypeColor(role.type)}>
                            {role.type}
                          </Badge>
                          {role.isDefault && (
                            <div className="text-xs text-muted-foreground">System Default</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">{role.userCount}</div>
                          <div className="text-xs text-muted-foreground">
                            {role.activeUsers} active
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">{permissionCount}</div>
                          <div className="text-xs text-muted-foreground">
                            permissions
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={role.isActive ? "default" : "secondary"}
                          className={role.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}
                        >
                          {role.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {formatDateTime(role.updatedAt)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          by {role.updatedBy}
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
                            <DropdownMenuItem onClick={() => handleViewRole(role.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditRole(role)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDuplicateRole(role)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleToggleStatus(role)}>
                              {role.isActive ? (
                                <>
                                  <Lock className="mr-2 h-4 w-4" />
                                  Deactivate
                                </>
                              ) : (
                                <>
                                  <Shield className="mr-2 h-4 w-4" />
                                  Activate
                                </>
                              )}
                            </DropdownMenuItem>
                            {!role.isDefault && role.userCount === 0 && (
                              <DropdownMenuItem
                                onClick={() => handleDeleteRole(role)}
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
                  );
                })}
              </TableBody>
            </Table>
          </div>
          
          {filteredRoles.length === 0 && (
            <div className="text-center py-8">
              <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No roles found matching your criteria.</p>
              {searchTerm || typeFilter !== 'all' || statusFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setTypeFilter('all'); 
                    setStatusFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddRole} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Custom Role
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Role</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the role "{roleToDelete?.name}"? 
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDeleteRole}>
              Delete Role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RoleList;