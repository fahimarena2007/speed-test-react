import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { PERMISSION_MODULES } from './constants';
import { toast } from 'sonner'

interface PermissionTemplatesProps {
  onApplyTemplate: (permissions: any) => void;
}

const PermissionTemplates: React.FC<PermissionTemplatesProps> = ({ onApplyTemplate }) => {
  const copyFromTemplate = (templateName: string) => {
    let templatePermissions = {};
    
    switch (templateName) {
      case 'admin':
        templatePermissions = PERMISSION_MODULES.reduce((acc, module) => ({
          ...acc,
          [module.id]: [...module.permissions]
        }), {});
        break;
      case 'manager':
        templatePermissions = {
          dashboard: ['view'],
          sales: ['view', 'create', 'edit', 'approve'],
          purchases: ['view', 'create', 'edit', 'approve'],
          banking: ['view', 'create', 'edit'],
          inventory: ['view', 'create', 'edit'],
          payroll: ['view', 'create', 'edit', 'process'],
          projects: ['view', 'create', 'edit', 'approve'],
          users: ['view', 'edit'],
          reports: ['view', 'export'],
          settings: ['view'],
          audit: ['view']
        };
        break;
      case 'employee':
        templatePermissions = {
          dashboard: ['view'],
          sales: [],
          purchases: [],
          banking: [],
          inventory: ['view'],
          payroll: ['view'],
          projects: ['view', 'create', 'edit'],
          users: [],
          reports: [],
          settings: ['view'],
          audit: []
        };
        break;
      case 'read_only':
        templatePermissions = PERMISSION_MODULES.reduce((acc, module) => ({
          ...acc,
          [module.id]: ['view']
        }), {});
        break;
    }
    
    onApplyTemplate(templatePermissions);
    toast.success(`Applied ${templateName} template`);
  };

  const clearAllPermissions = () => {
    const emptyPermissions = PERMISSION_MODULES.reduce((acc, module) => ({
      ...acc,
      [module.id]: []
    }), {});
    onApplyTemplate(emptyPermissions);
    toast.success('All permissions cleared');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Permission Templates</CardTitle>
        <p className="text-sm text-muted-foreground">
          Quick start with pre-configured permission sets
        </p>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => copyFromTemplate('admin')}
          >
            Administrator
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => copyFromTemplate('manager')}
          >
            Manager
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => copyFromTemplate('employee')}
          >
            Employee
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => copyFromTemplate('read_only')}
          >
            Read Only
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={clearAllPermissions}
            className="text-destructive"
          >
            Clear All
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PermissionTemplates;