import React from 'react';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Shield, Users, Clock, Key } from 'lucide-react';
import { SESSION_TIMEOUTS, PASSWORD_POLICIES, AUDIT_RETENTION } from './constants';

interface UserSecuritySettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

const UserSecuritySettings: React.FC<UserSecuritySettingsProps> = ({ settings, onSettingsChange }) => {
  const handleInputChange = (field: string, value: any) => {
    const newSettings = { ...settings, [field]: value };
    onSettingsChange(newSettings);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Session Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="sessionTimeout">Session Timeout</Label>
            <Select 
              value={settings.sessionTimeout?.toString()} 
              onValueChange={(value) => handleInputChange('sessionTimeout', parseInt(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select timeout" />
              </SelectTrigger>
              <SelectContent>
                {SESSION_TIMEOUTS.map(timeout => (
                  <SelectItem key={timeout.value} value={timeout.value.toString()}>
                    {timeout.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5" />
            Password Policy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="passwordPolicy">Password Requirements</Label>
            <Select 
              value={settings.passwordPolicy} 
              onValueChange={(value) => handleInputChange('passwordPolicy', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select policy" />
              </SelectTrigger>
              <SelectContent>
                {PASSWORD_POLICIES.map(policy => (
                  <SelectItem key={policy.value} value={policy.value}>
                    {policy.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="requireTwoFactor">Require Two-Factor Authentication</Label>
              <p className="text-sm text-muted-foreground">Force all users to enable 2FA</p>
            </div>
            <Switch
              id="requireTwoFactor"
              checked={settings.requireTwoFactor}
              onCheckedChange={(checked) => handleInputChange('requireTwoFactor', checked)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Security Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="allowApiAccess">Allow API Access</Label>
              <p className="text-sm text-muted-foreground">Enable API access for integrations</p>
            </div>
            <Switch
              id="allowApiAccess"
              checked={settings.allowApiAccess}
              onCheckedChange={(checked) => handleInputChange('allowApiAccess', checked)}
            />
          </div>

          <div>
            <Label htmlFor="auditRetention">Audit Log Retention</Label>
            <Select 
              value={settings.auditRetention?.toString()} 
              onValueChange={(value) => handleInputChange('auditRetention', parseInt(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select retention period" />
              </SelectTrigger>
              <SelectContent>
                {AUDIT_RETENTION.map(retention => (
                  <SelectItem key={retention.value} value={retention.value.toString()}>
                    {retention.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserSecuritySettings;