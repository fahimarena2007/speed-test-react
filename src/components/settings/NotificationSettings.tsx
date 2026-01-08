import React from 'react';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Bell, Mail, MessageSquare } from 'lucide-react';
import { NOTIFICATION_TYPES } from './constants';

interface NotificationSettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({ settings, onSettingsChange }) => {
  const handleInputChange = (field: string, value: any) => {
    const newSettings = { ...settings, [field]: value };
    onSettingsChange(newSettings);
  };

  const handleNotificationToggle = (notificationId: string, enabled: boolean) => {
    const enabledTypes = enabled 
      ? [...(settings.enabledTypes || []), notificationId]
      : (settings.enabledTypes || []).filter((id: string) => id !== notificationId);
    
    handleInputChange('enabledTypes', enabledTypes);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            General Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="emailEnabled">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Send notifications via email</p>
            </div>
            <Switch
              id="emailEnabled"
              checked={settings.emailEnabled}
              onCheckedChange={(checked) => handleInputChange('emailEnabled', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="smsEnabled">SMS Notifications</Label>
              <p className="text-sm text-muted-foreground">Send notifications via SMS</p>
            </div>
            <Switch
              id="smsEnabled"
              checked={settings.smsEnabled}
              onCheckedChange={(checked) => handleInputChange('smsEnabled', checked)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {NOTIFICATION_TYPES.map(notification => (
              <div key={notification.id} className="flex items-center justify-between">
                <div>
                  <Label htmlFor={notification.id}>{notification.name}</Label>
                  <p className="text-sm text-muted-foreground">{notification.description}</p>
                </div>
                <Switch
                  id={notification.id}
                  checked={(settings.enabledTypes || []).includes(notification.id)}
                  onCheckedChange={(checked) => handleNotificationToggle(notification.id, checked)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationSettings;