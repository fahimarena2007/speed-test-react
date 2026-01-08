import React from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Alert, AlertDescription } from '../ui/alert';
import { Settings, Code, AlertTriangle, Zap } from 'lucide-react';

interface AdvancedSettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

const AdvancedSettings: React.FC<AdvancedSettingsProps> = ({ settings, onSettingsChange }) => {
  const handleInputChange = (field: string, value: any) => {
    const newSettings = { ...settings, [field]: value };
    onSettingsChange(newSettings);
  };

  return (
    <div className="space-y-6">
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          These are advanced settings that can affect system functionality. Modify with caution.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5" />
            Developer Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="debugMode">Debug Mode</Label>
              <p className="text-sm text-muted-foreground">Enable detailed logging and error messages</p>
            </div>
            <Switch
              id="debugMode"
              checked={settings.debugMode}
              onCheckedChange={(checked) => handleInputChange('debugMode', checked)}
            />
          </div>

          <div>
            <Label htmlFor="apiRateLimit">API Rate Limit (requests/hour)</Label>
            <Input
              id="apiRateLimit"
              type="number"
              value={settings.apiRateLimit}
              onChange={(e) => handleInputChange('apiRateLimit', parseInt(e.target.value) || 1000)}
              min="100"
              max="10000"
            />
          </div>

          <div>
            <Label htmlFor="webhookUrl">Webhook URL</Label>
            <Input
              id="webhookUrl"
              type="url"
              value={settings.webhookUrl}
              onChange={(e) => handleInputChange('webhookUrl', e.target.value)}
              placeholder="https://your-webhook-endpoint.com"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            System Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
              <p className="text-sm text-muted-foreground">Temporarily disable access for maintenance</p>
            </div>
            <Switch
              id="maintenanceMode"
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => handleInputChange('maintenanceMode', checked)}
            />
          </div>

          <div>
            <Label htmlFor="customCSS">Custom CSS</Label>
            <Textarea
              id="customCSS"
              value={settings.customCSS}
              onChange={(e) => handleInputChange('customCSS', e.target.value)}
              placeholder="/* Add your custom CSS here */"
              rows={6}
              className="font-mono text-sm"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Custom CSS will be applied to all pages. Use with caution.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedSettings;