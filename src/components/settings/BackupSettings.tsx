import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Progress } from '../ui/progress';
import { Download, Upload, HardDrive, Calendar } from 'lucide-react';
import { BACKUP_FREQUENCIES, EXPORT_FORMATS } from './constants';
import { createBackup, calculateStorageUsage, formatFileSize } from './utils';
import { toast } from 'sonner'

interface BackupSettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

const BackupSettings: React.FC<BackupSettingsProps> = ({ settings, onSettingsChange }) => {
  const [creating, setCreating] = useState(false);
  const storageInfo = calculateStorageUsage();

  const handleInputChange = (field: string, value: any) => {
    const newSettings = { ...settings, [field]: value };
    onSettingsChange(newSettings);
  };

  const handleCreateBackup = async () => {
    setCreating(true);
    try {
      const result = await createBackup();
      if (result.success) {
        toast.success(`Backup created: ${result.filename}`);
      } else {
        toast.error(result.error || 'Failed to create backup');
      }
    } catch (error) {
      toast.error('Failed to create backup');
    }
    setCreating(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="w-5 h-5" />
            Storage Usage
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Used Storage</span>
              <span>{formatFileSize(storageInfo.used * 1024 * 1024)} of {formatFileSize(storageInfo.total * 1024 * 1024)}</span>
            </div>
            <Progress value={storageInfo.percentage} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {storageInfo.percentage.toFixed(1)}% of available storage used
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Automatic Backup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="backupEnabled">Enable Automatic Backup</Label>
              <p className="text-sm text-muted-foreground">Automatically backup data at scheduled intervals</p>
            </div>
            <Switch
              id="backupEnabled"
              checked={settings.enabled}
              onCheckedChange={(checked) => handleInputChange('enabled', checked)}
            />
          </div>

          {settings.enabled && (
            <>
              <div>
                <Label htmlFor="frequency">Backup Frequency</Label>
                <Select 
                  value={settings.frequency} 
                  onValueChange={(value) => handleInputChange('frequency', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    {BACKUP_FREQUENCIES.map(freq => (
                      <SelectItem key={freq.value} value={freq.value}>
                        {freq.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="retention">Retention Period (days)</Label>
                <Select 
                  value={settings.retention?.toString()} 
                  onValueChange={(value) => handleInputChange('retention', parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select retention" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">7 days</SelectItem>
                    <SelectItem value="30">30 days</SelectItem>
                    <SelectItem value="90">90 days</SelectItem>
                    <SelectItem value="365">1 year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Manual Backup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-medium">Create Backup Now</h4>
              <p className="text-sm text-muted-foreground">Generate a complete backup of your data</p>
            </div>
            <Button onClick={handleCreateBackup} disabled={creating}>
              <Download className="w-4 h-4 mr-2" />
              {creating ? 'Creating...' : 'Create Backup'}
            </Button>
          </div>

          <div>
            <Label htmlFor="exportFormat">Export Format</Label>
            <Select 
              value={settings.exportFormat} 
              onValueChange={(value) => handleInputChange('exportFormat', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                {EXPORT_FORMATS.map(format => (
                  <SelectItem key={format.value} value={format.value}>
                    {format.label}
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

export default BackupSettings;