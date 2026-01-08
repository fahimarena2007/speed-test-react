import React from 'react';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { ACCESS_LEVELS, PERMISSION_MODULES } from './constants';

interface ModulePermissionsProps {
  permissions: any;
  onPermissionChange: (moduleId: string, permission: string, checked: boolean) => void;
  onModuleAccessLevel: (moduleId: string, level: string) => void;
}

const ModulePermissions: React.FC<ModulePermissionsProps> = ({ 
  permissions, 
  onPermissionChange, 
  onModuleAccessLevel 
}) => {
  const getModuleAccessLevel = (moduleId: string) => {
    const modulePermissions = permissions[moduleId] || [];
    const module = PERMISSION_MODULES.find(m => m.id === moduleId);
    
    if (!module || modulePermissions.length === 0) return 'no_access';
    if (modulePermissions.length === module.permissions.length) return 'full';
    if (modulePermissions.includes('create') || modulePermissions.includes('edit')) return 'read_write';
    if (modulePermissions.includes('view')) return 'read_only';
    
    return 'no_access';
  };

  return (
    <div className="space-y-6">
      {PERMISSION_MODULES.map(module => (
        <Card key={module.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">{module.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{module.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <Label className="text-sm">Quick Access:</Label>
                <Select 
                  value={getModuleAccessLevel(module.id)} 
                  onValueChange={(value) => onModuleAccessLevel(module.id, value)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ACCESS_LEVELS.map(level => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {module.permissions.map(permission => (
                <div key={permission} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${module.id}-${permission}`}
                    checked={permissions[module.id]?.includes(permission) || false}
                    onCheckedChange={(checked) => 
                      onPermissionChange(module.id, permission, checked as boolean)
                    }
                  />
                  <Label 
                    htmlFor={`${module.id}-${permission}`}
                    className="text-sm capitalize"
                  >
                    {permission.replace('_', ' ')}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ModulePermissions;