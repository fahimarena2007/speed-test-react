import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Shield, Mail, Phone, Calendar, MapPin, Building, User, Settings, Key, Activity } from 'lucide-react';
import { toast } from 'sonner'
import { formatDateTime, formatLastLogin, getUserStatusColor, getInitials, maskEmail, maskPhone } from './utils';

const UserDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock user data - in real app, this would fetch from API
    const mockUser = {
      id: 1,
      userId: 'USR-001234',
      username: 'john.smith',
      email: 'john.smith@company.com',
      firstName: 'John',
      lastName: 'Smith',
      middleName: 'Michael',
      phoneNumber: '+1-555-0123',
      
      status: 'active',
      userType: 'employee',
      department: 'Development',
      position: 'Senior Software Engineer',
      
      roleId: 'employee',
      roleName: 'Employee',
      permissions: {
        projects: ['view', 'create', 'edit'],
        timesheets: ['view', 'create', 'edit']
      },
      
      bio: 'Experienced software engineer with expertise in React and Node.js development.',
      
      employeeId: 'EMP-001',
      hireDate: '2022-01-15',
      manager: 'Sarah Johnson',
      salary: 85000,
      
      lastLogin: '2024-03-15T10:30:00Z',
      passwordLastChanged: '2024-02-01T00:00:00Z',
      passwordExpiry: '2024-05-01T00:00:00Z',
      failedLoginAttempts: 0,
      accountLocked: false,
      twoFactorEnabled: true,
      twoFactorMethod: 'app',
      
      timezone: 'America/New_York',
      dateFormat: 'MM/DD/YYYY',
      timeFormat: '12 Hour',
      language: 'English',
      theme: 'Light',
      
      emailNotifications: true,
      smsNotifications: false,
      
      apiKeyEnabled: false,
      
      loginCount: 245,
      createdAt: '2022-01-10T10:00:00Z',
      updatedAt: '2024-03-15T10:30:00Z',
      createdBy: 'Admin',
      updatedBy: 'John Smith',

      // Activity log
      recentActivity: [
        {
          id: 1,
          type: 'login',
          description: 'Logged in successfully',
          timestamp: '2024-03-15T10:30:00Z',
          ipAddress: '192.168.1.100'
        },
        {
          id: 2,
          type: 'profile_update',
          description: 'Updated profile information',
          timestamp: '2024-03-14T15:20:00Z',
          ipAddress: '192.168.1.100'
        },
        {
          id: 3,
          type: 'password_change',
          description: 'Changed password',
          timestamp: '2024-02-01T09:45:00Z',
          ipAddress: '192.168.1.105'
        }
      ]
    };
    
    setUser(mockUser);
    setLoading(false);
  }, [id]);

  const handleEdit = () => {
    navigate(`/users/edit/${id}`);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading user details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">User Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The user you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/users')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Users
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/users')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Users
        </Button>
        
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-xl font-medium">
                {getInitials(user.firstName, user.lastName)}
              </span>
            </div>
            <div>
              <h1>{user.firstName} {user.lastName}</h1>
              <p className="text-muted-foreground">
                @{user.username} • {user.userId}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="default" className={getUserStatusColor(user.status)}>
                  {user.status}
                </Badge>
                <Badge variant="secondary">{user.roleName}</Badge>
              </div>
            </div>
          </div>
          <Button onClick={handleEdit}>
            <Edit className="w-4 h-4 mr-2" />
            Edit User
          </Button>
        </div>
      </div>

      {/* User Details Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">First Name</label>
                    <p className="mt-1">{user.firstName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                    <p className="mt-1">{user.lastName}</p>
                  </div>
                </div>
                
                {user.middleName && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Middle Name</label>
                    <p className="mt-1">{user.middleName}</p>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <div className="mt-1 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${user.email}`} className="text-blue-600 hover:underline">
                      {user.email}
                    </a>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <div className="mt-1 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{user.phoneNumber}</span>
                  </div>
                </div>

                {user.bio && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Bio</label>
                    <p className="mt-1 text-sm">{user.bio}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Role & Permissions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Role</label>
                  <div className="mt-1">
                    <Badge variant="secondary" className="text-sm">
                      {user.roleName}
                    </Badge>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">User Type</label>
                  <p className="mt-1 capitalize">{user.userType.replace('_', ' ')}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Permissions</label>
                  <div className="mt-2 space-y-1">
                    {Object.entries(user.permissions).map(([module, perms]) => (
                      <div key={module} className="text-sm">
                        <span className="font-medium capitalize">{module}:</span>{' '}
                        <span className="text-muted-foreground">
                          {(perms as string[]).join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Employment Tab */}
        <TabsContent value="employment">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                Employment Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Employee ID</label>
                  <p className="mt-1 font-mono">{user.employeeId}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Department</label>
                  <p className="mt-1">{user.department}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Position</label>
                  <p className="mt-1">{user.position}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Hire Date</label>
                  <div className="mt-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {formatDateTime(user.hireDate)}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Manager</label>
                  <p className="mt-1">{user.manager}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Account Created</label>
                  <p className="mt-1">{formatDateTime(user.createdAt)} by {user.createdBy}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Last Updated</label>
                  <p className="mt-1">{formatDateTime(user.updatedAt)} by {user.updatedBy}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="w-5 h-5" />
                  Authentication
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Last Login</label>
                  <p className="mt-1">{formatLastLogin(user.lastLogin)}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Login Count</label>
                  <p className="mt-1">{user.loginCount} total logins</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Password Last Changed</label>
                  <p className="mt-1">{formatDateTime(user.passwordLastChanged)}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Password Expires</label>
                  <p className="mt-1">{formatDateTime(user.passwordExpiry)}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Failed Login Attempts</label>
                  <p className="mt-1">{user.failedLoginAttempts}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Account Status</label>
                  <div className="mt-1">
                    <Badge variant={user.accountLocked ? "destructive" : "default"}>
                      {user.accountLocked ? 'Locked' : 'Unlocked'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Two-Factor Authentication</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">2FA Status</label>
                  <div className="mt-1">
                    <Badge variant={user.twoFactorEnabled ? "default" : "secondary"}>
                      {user.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>
                </div>

                {user.twoFactorEnabled && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">2FA Method</label>
                    <p className="mt-1 capitalize">{user.twoFactorMethod}</p>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-muted-foreground">API Access</label>
                  <div className="mt-1">
                    <Badge variant={user.apiKeyEnabled ? "default" : "secondary"}>
                      {user.apiKeyEnabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                User Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Timezone</label>
                  <p className="mt-1">{user.timezone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date Format</label>
                  <p className="mt-1">{user.dateFormat}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Time Format</label>
                  <p className="mt-1">{user.timeFormat}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Language</label>
                  <p className="mt-1">{user.language}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Theme</label>
                  <p className="mt-1">{user.theme}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h4 className="font-medium mb-4">Notification Preferences</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between">
                    <span>Email Notifications</span>
                    <Badge variant={user.emailNotifications ? "default" : "secondary"}>
                      {user.emailNotifications ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>SMS Notifications</span>
                    <Badge variant={user.smsNotifications ? "default" : "secondary"}>
                      {user.smsNotifications ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Activity</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>IP Address</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {user.recentActivity.map((activity: any) => (
                    <TableRow key={activity.id}>
                      <TableCell>
                        <Badge variant="secondary" className="capitalize">
                          {activity.type.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>{activity.description}</TableCell>
                      <TableCell>{formatDateTime(activity.timestamp)}</TableCell>
                      <TableCell className="font-mono text-sm">{activity.ipAddress}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UserDetail;