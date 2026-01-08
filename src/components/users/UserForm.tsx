import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Switch } from '../ui/switch';
import { ArrowLeft, User, Mail, Shield, Settings, Bell, Key } from 'lucide-react';
import { toast } from 'sonner'
import { USER_STATUSES, USER_TYPES, DEPARTMENTS, TWO_FACTOR_METHODS, USER_PREFERENCES, NOTIFICATION_PREFERENCES, API_PERMISSIONS } from './constants';
import { generateUserId, validateEmail, validateUsername, generateSecurePassword, calculatePasswordStrength, getPasswordStrengthLabel } from './utils';

interface UserFormProps {
  user?: any;
  onSave: (user: any) => void;
  onCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    // Basic Information
    userId: user?.userId || generateUserId(),
    username: user?.username || '',
    email: user?.email || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    middleName: user?.middleName || '',
    phoneNumber: user?.phoneNumber || '',
    
    // Status & Role
    status: user?.status || 'pending',
    userType: user?.userType || 'employee',
    department: user?.department || '',
    position: user?.position || '',
    
    // Role Assignment
    roleId: user?.roleId || 'employee',
    roleName: user?.roleName || 'Employee',
    
    // Profile
    bio: user?.bio || '',
    
    // Employment Details
    employeeId: user?.employeeId || '',
    hireDate: user?.hireDate || '',
    manager: user?.manager || '',
    salary: user?.salary || '',
    
    // Authentication & Security
    password: '',
    confirmPassword: '',
    passwordExpiry: user?.passwordExpiry?.split('T')[0] || '',
    twoFactorEnabled: user?.twoFactorEnabled ?? false,
    twoFactorMethod: user?.twoFactorMethod || 'none',
    
    // Preferences
    timezone: user?.timezone || 'America/New_York',
    dateFormat: user?.dateFormat || 'MM/DD/YYYY',
    timeFormat: user?.timeFormat || '12 Hour',
    language: user?.language || 'English',
    theme: user?.theme || 'Light',
    
    // Notifications
    emailNotifications: user?.emailNotifications ?? true,
    smsNotifications: user?.smsNotifications ?? false,
    
    // API Access
    apiKeyEnabled: user?.apiKeyEnabled ?? false,
    apiPermissions: user?.apiPermissions || []
  });

  const [activeTab, setActiveTab] = useState('basic');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  // Mock roles data - in real app, this would come from API
  const roles = [
    { id: 'admin', name: 'Administrator' },
    { id: 'manager', name: 'Manager' },
    { id: 'accountant', name: 'Accountant' },
    { id: 'employee', name: 'Employee' },
    { id: 'client', name: 'Client' }
  ];

  const managers = [
    'Sarah Johnson',
    'David Wilson',
    'Lisa Anderson',
    'Jennifer Lee'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName.trim()) {
      toast.error('First name is required');
      return;
    }

    if (!formData.lastName.trim()) {
      toast.error('Last name is required');
      return;
    }

    if (!formData.email.trim()) {
      toast.error('Email is required');
      return;
    }

    if (!validateEmail(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (!formData.username.trim()) {
      toast.error('Username is required');
      return;
    }

    const usernameValidation = validateUsername(formData.username);
    if (!usernameValidation.isValid) {
      toast.error(usernameValidation.errors[0]);
      return;
    }

    // Password validation for new users
    if (!user && (!formData.password || !formData.confirmPassword)) {
      toast.error('Password is required for new users');
      return;
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password && passwordStrength < 30) {
      toast.error('Password is too weak. Please choose a stronger password.');
      return;
    }

    if (formData.userType === 'employee' && !formData.department) {
      toast.error('Department is required for employees');
      return;
    }

    const userData = {
      id: user?.id || Date.now(),
      ...formData,
      
      // Set role name based on role ID
      roleName: roles.find(r => r.id === formData.roleId)?.name || 'Employee',
      
      // Initialize defaults for new users
      profilePicture: user?.profilePicture || null,
      permissions: user?.permissions || {},
      lastLogin: user?.lastLogin || null,
      passwordLastChanged: formData.password ? new Date().toISOString() : user?.passwordLastChanged,
      failedLoginAttempts: user?.failedLoginAttempts || 0,
      accountLocked: user?.accountLocked || false,
      lockedUntil: user?.lockedUntil || null,
      apiKey: user?.apiKey || null,
      loginCount: user?.loginCount || 0,
      
      createdAt: user?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: user?.createdBy || 'Current User',
      updatedBy: 'Current User'
    };

    onSave(userData);
    toast.success(user ? 'User updated successfully' : 'User created successfully');
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Update password strength when password changes
    if (field === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
    
    // Update role name when role ID changes
    if (field === 'roleId') {
      const role = roles.find(r => r.id === value);
      setFormData(prev => ({ ...prev, roleName: role?.name || 'Employee' }));
    }
  };

  const handleGeneratePassword = () => {
    const newPassword = generateSecurePassword(12);
    setFormData(prev => ({ ...prev, password: newPassword, confirmPassword: newPassword }));
    setPasswordStrength(calculatePasswordStrength(newPassword));
    toast.success('Secure password generated');
  };

  const handleNotificationChange = (notificationId: string, enabled: boolean) => {
    // This would update specific notification preferences
    toast.success(`${notificationId} ${enabled ? 'enabled' : 'disabled'}`);
  };

  const passwordStrengthInfo = getPasswordStrengthLabel(passwordStrength);

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Users
        </Button>
        <h1>{user ? 'Edit User' : 'New User'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Basic
            </TabsTrigger>
            <TabsTrigger value="role" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Role
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Key className="w-4 h-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="api" className="flex items-center gap-2">
              <Key className="w-4 h-4" />
              API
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
                  <Label htmlFor="userId">User ID</Label>
                  <Input
                    id="userId"
                    value={formData.userId}
                    disabled
                    className="font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="middleName">Middle Name</Label>
                    <Input
                      id="middleName"
                      value={formData.middleName}
                      onChange={(e) => handleInputChange('middleName', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="username">Username *</Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    rows={3}
                    placeholder="Brief description about the user"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {USER_STATUSES.map(status => (
                          <SelectItem key={status.value} value={status.value}>
                            {status.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="userType">User Type</Label>
                    <Select value={formData.userType} onValueChange={(value) => handleInputChange('userType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select user type" />
                      </SelectTrigger>
                      <SelectContent>
                        {USER_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Role & Employment Tab */}
          <TabsContent value="role">
            <Card>
              <CardHeader>
                <CardTitle>Role & Employment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="roleId">Role *</Label>
                    <Select value={formData.roleId} onValueChange={(value) => handleInputChange('roleId', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        {roles.map(role => (
                          <SelectItem key={role.id} value={role.id}>
                            {role.name}
                          </SelectItem>
                        ))}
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
                        {DEPARTMENTS.map(dept => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="position">Position/Title</Label>
                  <Input
                    id="position"
                    value={formData.position}
                    onChange={(e) => handleInputChange('position', e.target.value)}
                    placeholder="e.g., Senior Software Engineer, Marketing Manager"
                  />
                </div>

                {formData.userType === 'employee' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="employeeId">Employee ID</Label>
                        <Input
                          id="employeeId"
                          value={formData.employeeId}
                          onChange={(e) => handleInputChange('employeeId', e.target.value)}
                          placeholder="EMP-001"
                        />
                      </div>
                      <div>
                        <Label htmlFor="hireDate">Hire Date</Label>
                        <Input
                          id="hireDate"
                          type="date"
                          value={formData.hireDate}
                          onChange={(e) => handleInputChange('hireDate', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="manager">Manager</Label>
                        <Select value={formData.manager} onValueChange={(value) => handleInputChange('manager', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select manager" />
                          </SelectTrigger>
                          <SelectContent>
                            {managers.map(manager => (
                              <SelectItem key={manager} value={manager}>
                                {manager}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="salary">Annual Salary</Label>
                        <Input
                          id="salary"
                          type="number"
                          value={formData.salary}
                          onChange={(e) => handleInputChange('salary', parseFloat(e.target.value) || '')}
                          placeholder="80000"
                        />
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!user && (
                  <>
                    <div>
                      <Label htmlFor="password">Password *</Label>
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            required={!user}
                            placeholder="Enter secure password"
                          />
                          <Button 
                            type="button" 
                            variant="outline" 
                            onClick={handleGeneratePassword}
                          >
                            Generate
                          </Button>
                        </div>
                        
                        {formData.password && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Password Strength:</span>
                              <span className={passwordStrengthInfo.color}>
                                {passwordStrengthInfo.label} ({passwordStrength}%)
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full transition-all ${
                                  passwordStrength < 30 ? 'bg-red-500' :
                                  passwordStrength < 60 ? 'bg-orange-500' :
                                  passwordStrength < 80 ? 'bg-yellow-500' :
                                  'bg-green-500'
                                }`}
                                style={{ width: `${passwordStrength}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        required={!user}
                        placeholder="Confirm password"
                      />
                    </div>
                  </>
                )}

                <div>
                  <Label htmlFor="passwordExpiry">Password Expiry Date</Label>
                  <Input
                    id="passwordExpiry"
                    type="date"
                    value={formData.passwordExpiry}
                    onChange={(e) => handleInputChange('passwordExpiry', e.target.value)}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="twoFactorEnabled">Two-Factor Authentication</Label>
                      <p className="text-sm text-muted-foreground">
                        Add an extra layer of security to the account
                      </p>
                    </div>
                    <Switch
                      id="twoFactorEnabled"
                      checked={formData.twoFactorEnabled}
                      onCheckedChange={(checked) => handleInputChange('twoFactorEnabled', checked)}
                    />
                  </div>

                  {formData.twoFactorEnabled && (
                    <div>
                      <Label htmlFor="twoFactorMethod">2FA Method</Label>
                      <Select value={formData.twoFactorMethod} onValueChange={(value) => handleInputChange('twoFactorMethod', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select 2FA method" />
                        </SelectTrigger>
                        <SelectContent>
                          {TWO_FACTOR_METHODS.filter(method => method.value !== 'none').map(method => (
                            <SelectItem key={method.value} value={method.value}>
                              {method.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle>User Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {USER_PREFERENCES.map(preference => (
                  <div key={preference.id}>
                    <Label htmlFor={preference.id}>{preference.name}</Label>
                    <Select 
                      value={formData[preference.id as keyof typeof formData] as string} 
                      onValueChange={(value) => handleInputChange(preference.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={`Select ${preference.name.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {preference.options.map(option => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="emailNotifications">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications via email
                      </p>
                    </div>
                    <Switch
                      id="emailNotifications"
                      checked={formData.emailNotifications}
                      onCheckedChange={(checked) => handleInputChange('emailNotifications', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="smsNotifications">SMS Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications via SMS
                      </p>
                    </div>
                    <Switch
                      id="smsNotifications"
                      checked={formData.smsNotifications}
                      onCheckedChange={(checked) => handleInputChange('smsNotifications', checked)}
                    />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Specific Notifications</h4>
                  <div className="space-y-3">
                    {NOTIFICATION_PREFERENCES.map(notification => (
                      <div key={notification.id} className="flex items-center justify-between">
                        <div>
                          <Label>{notification.name}</Label>
                          <p className="text-sm text-muted-foreground">
                            {notification.description}
                          </p>
                        </div>
                        <Switch
                          defaultChecked={true}
                          onCheckedChange={(checked) => handleNotificationChange(notification.id, checked)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* API Tab */}
          <TabsContent value="api">
            <Card>
              <CardHeader>
                <CardTitle>API Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="apiKeyEnabled">Enable API Access</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow this user to access the API
                    </p>
                  </div>
                  <Switch
                    id="apiKeyEnabled"
                    checked={formData.apiKeyEnabled}
                    onCheckedChange={(checked) => handleInputChange('apiKeyEnabled', checked)}
                  />
                </div>

                {formData.apiKeyEnabled && (
                  <div>
                    <Label>API Permissions</Label>
                    <div className="space-y-2 mt-2">
                      {API_PERMISSIONS.map(permission => (
                        <div key={permission.value} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={`api-${permission.value}`}
                            checked={formData.apiPermissions.includes(permission.value)}
                            onChange={(e) => {
                              const newPermissions = e.target.checked
                                ? [...formData.apiPermissions, permission.value]
                                : formData.apiPermissions.filter((p: string) => p !== permission.value);
                              handleInputChange('apiPermissions', newPermissions);
                            }}
                            className="w-4 h-4"
                          />
                          <Label htmlFor={`api-${permission.value}`} className="text-sm">
                            {permission.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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
            {user ? 'Update User' : 'Create User'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;