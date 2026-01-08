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
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, UserPlus, Mail, Lock, Unlock, Shield, Users, Calendar, Activity } from 'lucide-react';
import UserForm from './UserForm';
import { toast } from 'sonner'
import { formatDateTime, formatLastLogin, getUserStatusColor, maskEmail, getInitials, exportUsers } from './utils';
import { useGetUsersQuery, User } from '../../app/api/usersApi';

interface Permissions {
  projects?: string[];
  timesheets?: string[];
  sales?: string[];
  purchases?: string[];
  inventory?: string[];
  banking?: string[];
  payroll?: string[];
  reports?: string[];
  settings?: string[];
  users?: string[];
  accounting?: string[];
  audit?: string[];
  help?: string[];
  invoices?: string[];
  // Add other modules as needed
}

const UserList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const { data: fetchedUsers, error, isLoading, refetch } = useGetUsersQuery();

  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState<any>(null);

  useEffect(() => {
    if (fetchedUsers) {
      setUsers(fetchedUsers);
    }
  }, [fetchedUsers]);

  // Refetch data when the component mounts or location changes (for navigation)
  useEffect(() => {
    refetch();
  }, [location.pathname, refetch]);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/users/new') {
      setEditingUser(null);
      setShowForm(true);
    } else if (path.startsWith('/users/edit/') && id) {
      const userToEdit = users.find(user => user.id === parseInt(id));
      if (userToEdit) {
        setEditingUser(userToEdit);
        setShowForm(true);
      } else {
        toast.error('User not found');
        navigate('/users');
      }
    } else {
      setShowForm(false);
      setEditingUser(null);
    }
  }, [location.pathname, id, users, navigate]);

  // Refetch data when form is closed or data is saved/deleted
  useEffect(() => {
    if (!showForm && (error)) {
      // In a real app, you might trigger a refetch here if data was modified via other means
      // For RTK Query, invalidating tags would automatically refetch.
    }
  }, [showForm, error]);

  if (isLoading) {
    return <div className="container mx-auto p-6 text-center">Loading users...</div>;
  }

  if (error) {
    const errorMessage = 'error' in error ? (error.data as { message: string }).message : JSON.stringify(error);
    return <div className="container mx-auto p-6 text-center text-red-600">Error loading users: {errorMessage}</div>;
  }

  if (!users) {
    return <div className="container mx-auto p-6 text-center text-muted-foreground">No user data available.</div>;
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.department && user.department.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesType = typeFilter === 'all' || user.userType === typeFilter;
    const matchesDepartment = departmentFilter === 'all' || user.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesType && matchesDepartment;
  });

  const handleAddUser = () => {
    navigate('/users/new');
  };

  const handleViewUser = (userId: number) => {
    navigate(`/users/${userId}`);
  };

  const handleEditUser = (user: any) => {
    navigate(`/users/edit/${user.id}`);
  };

  const handleDeleteUser = (user: any) => {
    if (user.userType === 'admin') {
      toast.error('Cannot delete administrator accounts');
      return;
    }
    setUserToDelete(user);
    setShowDeleteDialog(true);
  };

  const confirmDeleteUser = () => {
    if (userToDelete) {
      // In a real app, you would call an API to delete the user
      // For now, we'll just remove it from the local state
      // setUsers(prev => prev.filter(user => user.id !== userToDelete.id)); 
      toast.success('User deleted successfully');
      setShowDeleteDialog(false);
      setUserToDelete(null);
    }
  };

  const handleSaveUser = (userData: any) => {
    if (editingUser) {
      // In a real app, you would call an API to update the user
      // For now, we'll just update the local state
      // setUsers(prev => prev.map(user => user.id === userData.id ? userData : user)); 
    } else {
      // In a real app, you would call an API to create the user
      // For now, we'll just add it to the local state
      // setUsers(prev => [...prev, userData]); 
    }
    navigate('/users');
  };

  const handleCancelForm = () => {
    navigate('/users');
  };

  const handleSuspendUser = (user: any) => {
    // In a real app, you would call an API to update the user status
    // For now, we'll just update the local state
    // setUsers(prev => prev.map(u => 
    //   u.id === user.id ? { ...u, status: 'suspended', updatedAt: new Date().toISOString() } : u
    // ));
    toast.success('User suspended successfully');
  };

  const handleActivateUser = (user: any) => {
    // In a real app, you would call an API to update the user status
    // For now, we'll just update the local state
    // setUsers(prev => prev.map(u => 
    //   u.id === user.id ? { ...u, status: 'active', updatedAt: new Date().toISOString() } : u
    // ));
    toast.success('User activated successfully');
  };

  const handleUnlockUser = (user: any) => {
    // In a real app, you would call an API to update the user status
    // For now, we'll just update the local state
    // setUsers(prev => prev.map(u => 
    //   u.id === user.id ? { 
    //     ...u, 
    //     accountLocked: false, 
    //     lockedUntil: null, 
    //     failedLoginAttempts: 0,
    //     updatedAt: new Date().toISOString() 
    //   } : u
    // ));
    toast.success('User account unlocked successfully');
  };

  const handleResetPassword = (user: any) => {
    // In real app, this would send a password reset email
    toast.success(`Password reset email sent to ${maskEmail(user.email)}`);
  };

  const handleResendInvitation = (user: any) => {
    if (user.status !== 'pending') {
      toast.error('Can only resend invitations to pending users');
      return;
    }
    toast.success(`Invitation resent to ${maskEmail(user.email)}`);
  };

  const handleExportUsers = () => {
    const csvData = exportUsers(filteredUsers, 'csv');
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Users_Export_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    toast.success('Users exported successfully');
  };

  if (showForm) {
    return (
      <UserForm
        user={editingUser}
        onSave={handleSaveUser}
        onCancel={handleCancelForm}
      />
    );
  }

  // Get unique values for filters
  const uniqueDepartments = [...new Set(users.filter(u => u.department).map(u => u.department))].filter((dept): dept is string => typeof dept === 'string' && dept.length > 0);
  
  // Calculate statistics
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const pendingUsers = users.filter(u => u.status === 'pending').length;
  const suspendedUsers = users.filter(u => u.status === 'suspended').length;

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>User Management</h1>
          <p className="text-muted-foreground">Manage users, roles, and permissions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportUsers}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={handleAddUser}>
            <UserPlus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, username, or department..."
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
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="locked">Locked</SelectItem>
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
                  <SelectItem value="admin">Administrator</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="employee">Employee</SelectItem>
                  <SelectItem value="accountant">Accountant</SelectItem>
                  <SelectItem value="client">Client</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {uniqueDepartments.map(dept => (
                    <SelectItem key={`dept-${dept}`} value={dept || ''}>
                      {dept}
                    </SelectItem>
                  ))}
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
              <Users className="w-4 h-4" />
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalUsers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Active Users
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{activeUsers}</div>
            <p className="text-xs text-muted-foreground">
              {totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Pending
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{pendingUsers}</div>
            <p className="text-xs text-muted-foreground">
              awaiting activation
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Suspended
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-red-600">{suspendedUsers}</div>
            <p className="text-xs text-muted-foreground">
              require attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Users ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role & Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead>2FA</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium">
                            {getInitials(user.firstName, user.lastName)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium">
                            {user.firstName} {user.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {user.email}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            @{user.username} • {user.userId}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <Badge variant="secondary" className="mb-1">
                          {user.roleName}
                        </Badge>
                        <div className="text-sm text-muted-foreground">
                          {user.department && `${user.department} • `}{user.position || ''}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Badge variant="default" className={getUserStatusColor(user.status)}>
                          {user.status}
                        </Badge>
                        {user.accountLocked && (
                          <div className="text-xs text-red-600 flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            Account Locked
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatLastLogin(user.lastLogin)}
                      </div>
                      {user.loginCount > 0 && (
                        <div className="text-xs text-muted-foreground">
                          {user.loginCount} total logins
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      {user.twoFactorEnabled ? (
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          {user.twoFactorMethod.toUpperCase()}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          Disabled
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDateTime(user.createdAt)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        by {user.createdBy}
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
                          <DropdownMenuItem onClick={() => handleViewUser(user.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditUser(user)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          
                          {user.status === 'active' && !user.accountLocked && (
                            <DropdownMenuItem onClick={() => handleSuspendUser(user)}>
                              <Lock className="mr-2 h-4 w-4" />
                              Suspend
                            </DropdownMenuItem>
                          )}
                          
                          {user.status === 'suspended' && (
                            <DropdownMenuItem onClick={() => handleActivateUser(user)}>
                              <Unlock className="mr-2 h-4 w-4" />
                              Activate
                            </DropdownMenuItem>
                          )}
                          
                          {user.accountLocked && (
                            <DropdownMenuItem onClick={() => handleUnlockUser(user)}>
                              <Unlock className="mr-2 h-4 w-4" />
                              Unlock Account
                            </DropdownMenuItem>
                          )}
                          
                          <DropdownMenuItem onClick={() => handleResetPassword(user)}>
                            <Shield className="mr-2 h-4 w-4" />
                            Reset Password
                          </DropdownMenuItem>
                          
                          {user.status === 'pending' && (
                            <DropdownMenuItem onClick={() => handleResendInvitation(user)}>
                              <Mail className="mr-2 h-4 w-4" />
                              Resend Invitation
                            </DropdownMenuItem>
                          )}
                          
                          {user.userType !== 'admin' && (
                            <DropdownMenuItem
                              onClick={() => handleDeleteUser(user)}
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
          
          {filteredUsers.length === 0 && (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No users found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' || departmentFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setTypeFilter('all');
                    setDepartmentFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddUser} className="mt-2">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Your First User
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
            <DialogTitle>Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete user "{userToDelete?.firstName} {userToDelete?.lastName}"? 
              This action cannot be undone and will remove all associated data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDeleteUser}>
              Delete User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserList;