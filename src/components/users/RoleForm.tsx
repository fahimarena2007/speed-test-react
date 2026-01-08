import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';
import { ArrowLeft, Shield, Settings, Lock } from 'lucide-react';
import { toast } from 'sonner'
import { ROLE_TYPES, PERMISSION_MODULES } from './constants';
import { generateRoleId } from './utils';
import PermissionTemplates from './PermissionTemplates';
import ModulePermissions from './ModulePermissions';

interface RoleFormProps {
  role?: any;
  onSave: (role: any) => void;
  onCancel: () => void;
}

const RoleForm: React.FC<RoleFormProps> = ({ role, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    roleId: role?.roleId || generateRoleId(),
    name: role?.name || '',
    description: role?.description || '',
    type: role?.type || 'custom',
    isActive: role?.isActive ?? true,
    permissions: role?.permissions || {}
  });

  const [activeTab, setActiveTab] = useState('basic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      toast.error('Role name is required');
      return;
    }

    if (!formData.description.trim()) {
      toast.error('Role description is required');
      return;
    }

    // Check if at least one permission is granted
    const hasPermissions = Object.values(formData.permissions).some(
      (perms: any) => Array.isArray(perms) && perms.length > 0
    );

    if (!hasPermissions) {
      toast.error('Role must have at least one permission');
      return;
    }

    const roleData = {
      id: role?.id || Date.now(),
      ...formData,
      isDefault: role?.isDefault || false,
      userCount: role?.userCount || 0,
      activeUsers: role?.activeUsers || 0,
      createdAt: role?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: role?.createdBy || 'Current User',
      updatedBy: 'Current User'
    };

    onSave(roleData);
    toast.success(role ? 'Role updated successfully' : 'Role created successfully');
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePermissionChange = (moduleId: string, permission: string, checked: boolean) => {
    setFormData(prev => {
      const currentPermissions = prev.permissions[moduleId] || [];
      let newPermissions;

      if (checked) {
        newPermissions = [...currentPermissions, permission];
      } else {
        newPermissions = currentPermissions.filter((p: string) => p !== permission);
      }

      return {
        ...prev,
        permissions: {
          ...prev.permissions,
          [moduleId]: newPermissions
        }
      };
    });
  };

  const handleModuleAccessLevel = (moduleId: string, level: string) => {
    const module = PERMISSION_MODULES.find(m => m.id === moduleId);
    if (!module) return;

    let permissions: string[] = [];
    
    switch (level) {
      case 'full':
        permissions = [...module.permissions];
        break;
      case 'read_write':
        permissions = module.permissions.filter(p => p !== 'delete' && p !== 'approve');
        break;
      case 'read_only':
        permissions = ['view'];
        break;
      case 'no_access':
        permissions = [];
        break;
    }

    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [moduleId]: permissions
      }
    }));
  };

  const handleApplyTemplate = (templatePermissions: any) => {
    setFormData(prev => ({ ...prev, permissions: templatePermissions }));
  };

  const totalPermissions = Object.values(formData.permissions).reduce(
    (total: number, perms: any) => total + (Array.isArray(perms) ? perms.length : 0), 0
  );

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Roles
        </Button>
        <h1>{role ? 'Edit Role' : 'New Role'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Basic Information
            </TabsTrigger>
            <TabsTrigger value="permissions" className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Permissions
            </TabsTrigger>
            <TabsTrigger value="summary" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Summary
            </TabsTrigger>
          </TabsList>

          {/* Basic Information Tab */}
          <TabsContent value="basic">
            <Card>
              <CardHeader>
                <CardTitle>Role Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="roleId">Role ID</Label>
                  <Input
                    id="roleId"
                    value={formData.roleId}
                    disabled
                    className="font-mono"
                  />
                </div>

                <div>
                  <Label htmlFor="name">Role Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    placeholder="e.g., Sales Manager, Accountant, Project Lead"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    required
                    rows={3}
                    placeholder="Brief description of the role and its responsibilities"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Role Type</Label>
                    <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role type" />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLE_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="isActive">Role Status</Label>
                      <Switch
                        id="isActive"
                        checked={formData.isActive}
                        onCheckedChange={(checked) => handleInputChange('isActive', checked)}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {formData.isActive ? 'Role is active and can be assigned' : 'Role is inactive and cannot be assigned'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Permissions Tab */}
          <TabsContent value="permissions">
            <div className="space-y-6">
              <PermissionTemplates onApplyTemplate={handleApplyTemplate} />
              <ModulePermissions 
                permissions={formData.permissions}
                onPermissionChange={handlePermissionChange}
                onModuleAccessLevel={handleModuleAccessLevel}
              />
            </div>
          </TabsContent>

          {/* Summary Tab */}
          <TabsContent value="summary">
            <Card>
              <CardHeader>
                <CardTitle>Role Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Role Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name:</span>
                        <span className="font-medium">{formData.name || 'Not set'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <Badge variant="secondary">{formData.type}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status:</span>
                        <Badge variant={formData.isActive ? "default" : "secondary"}>
                          {formData.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Permissions</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Permissions:</span>
                        <span className="font-medium">{totalPermissions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Modules with Access:</span>
                        <span className="font-medium">
                          {Object.values(formData.permissions).filter((perms: any) => perms.length > 0).length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Module Access Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PERMISSION_MODULES.map(module => {
                      const modulePerms = formData.permissions[module.id] || [];
                      return (
                        <div key={module.id} className="flex justify-between items-center p-2 border rounded">
                          <span className="font-medium">{module.name}</span>
                          <Badge variant={modulePerms.length > 0 ? "default" : "secondary"}>
                            {modulePerms.length > 0 ? `${modulePerms.length} permissions` : 'No access'}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {formData.description && (
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">Description</h4>
                    <p className="text-sm text-muted-foreground">{formData.description}</p>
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
            {role ? 'Update Role' : 'Create Role'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default RoleForm;