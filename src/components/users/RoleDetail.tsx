import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Shield, Users, Settings, Lock, CheckCircle, XCircle } from 'lucide-react';
import { formatDateTime, getRoleTypeColor } from './utils';
import { PERMISSION_MODULES } from './constants';

const RoleDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [role, setRole] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock role data - in real app, this would fetch from API
    const mockRole = {
      id: 1,
      roleId: 'ROLE-001',
      name: 'Administrator',
      description: 'Full system access with all permissions. Can manage users, roles, and system settings.',
      type: 'system',
      isDefault: true,
      isActive: true,
      
      permissions: {
        dashboard: ['view'],
        sales: ['view', 'create', 'edit', 'delete', 'approve'],
        purchases: ['view', 'create', 'edit', 'delete', 'approve'],
        banking: ['view', 'create', 'edit', 'delete', 'reconcile'],
        inventory: ['view', 'create', 'edit', 'delete', 'adjust'],
        payroll: ['view', 'create', 'edit', 'delete', 'process'],
        projects: ['view', 'create', 'edit', 'delete', 'approve'],
        users: ['view', 'create', 'edit', 'delete', 'manage_roles'],
        reports: ['view', 'export', 'schedule'],
        settings: ['view', 'edit', 'configure'],
        audit: ['view', 'export']
      },
      
      userCount: 2,
      activeUsers: 2,
      assignedUsers: [
        {
          id: 1,
          name: 'System Administrator',
          email: 'admin@company.com',
          department: 'IT',
          status: 'active',
          assignedAt: '2020-01-01T00:00:00Z'
        },
        {
          id: 2,
          name: 'Super Admin',
          email: 'superadmin@company.com',
          department: 'IT',
          status: 'active',
          assignedAt: '2023-06-15T10:00:00Z'
        }
      ],
      
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
      createdBy: 'System',
      updatedBy: 'Admin'
    };
    
    setRole(mockRole);
    setLoading(false);
  }, [id]);

  const handleEdit = () => {
    navigate(`/roles/edit/${id}`);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading role details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!role) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <Shield className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Role Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The role you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/roles')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Roles
          </Button>
        </div>
      </div>
    );
  }

  const totalPermissions = Object.values(role.permissions).reduce(
    (total: number, perms: any) => total + (Array.isArray(perms) ? perms.length : 0), 0
  );

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/roles')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Roles
        </Button>
        
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1>{role.name}</h1>
              <p className="text-muted-foreground">
                {role.roleId} • {totalPermissions} permissions
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="default" className={getRoleTypeColor(role.type)}>
                  {role.type}
                </Badge>
                <Badge variant={role.isActive ? "default" : "secondary"}>
                  {role.isActive ? 'Active' : 'Inactive'}
                </Badge>
                {role.isDefault && (
                  <Badge variant="outline">System Default</Badge>
                )}
              </div>
            </div>
          </div>
          <Button onClick={handleEdit}>
            <Edit className="w-4 h-4 mr-2" />
            Edit Role
          </Button>
        </div>
      </div>

      {/* Role Details Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Role Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Description</label>
                  <p className="mt-1">{role.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Type</label>
                    <p className="mt-1 capitalize">{role.type}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Status</label>
                    <div className="mt-1">
                      <Badge variant={role.isActive ? "default" : "secondary"}>
                        {role.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Total Users</label>
                    <p className="mt-1 text-2xl font-bold">{role.userCount}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Active Users</label>
                    <p className="mt-1 text-2xl font-bold text-green-600">{role.activeUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Permission Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Total Permissions</label>
                  <p className="mt-1 text-2xl font-bold">{totalPermissions}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Modules with Access</label>
                  <p className="mt-1 text-2xl font-bold text-blue-600">
                    {Object.values(role.permissions).filter((perms: any) => perms.length > 0).length}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Created</label>
                  <p className="mt-1">{formatDateTime(role.createdAt)}</p>
                  <p className="text-sm text-muted-foreground">by {role.createdBy}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Last Modified</label>
                  <p className="mt-1">{formatDateTime(role.updatedAt)}</p>
                  <p className="text-sm text-muted-foreground">by {role.updatedBy}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Permissions Tab */}
        <TabsContent value="permissions">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Module Permissions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {PERMISSION_MODULES.map(module => {
                  const modulePermissions = role.permissions[module.id] || [];
                  const hasAccess = modulePermissions.length > 0;
                  
                  return (
                    <div key={module.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium flex items-center gap-2">
                            {hasAccess ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                            {module.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">{module.description}</p>
                        </div>
                        <Badge variant={hasAccess ? "default" : "secondary"}>
                          {hasAccess ? `${modulePermissions.length} permissions` : 'No access'}
                        </Badge>
                      </div>
                      
                      {hasAccess && (
                        <div className="flex flex-wrap gap-2">
                          {modulePermissions.map((permission: string) => (
                            <Badge key={permission} variant="outline" className="capitalize">
                              {permission.replace('_', ' ')}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Assigned Users ({role.userCount})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {role.assignedUsers.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Assigned</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {role.assignedUsers.map((user: any) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell>
                          <Badge variant={user.status === 'active' ? "default" : "secondary"}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatDateTime(user.assignedAt)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No users assigned to this role</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Role History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Settings className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">Role updated by {role.updatedBy}</p>
                    <p className="text-xs text-muted-foreground">{formatDateTime(role.updatedAt)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">Role created by {role.createdBy}</p>
                    <p className="text-xs text-muted-foreground">{formatDateTime(role.createdAt)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RoleDetail;