import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  Building, 
  DollarSign, 
  FileText, 
  Users, 
  Bell, 
  Link, 
  Download, 
  Settings as SettingsIcon,
  Save,
  RotateCcw,
  Upload,
  AlertTriangle,
  CheckCircle,
  Info
} from 'lucide-react';
import { toast } from 'sonner';
import { SETTING_CATEGORIES, DEFAULT_SETTINGS } from './constants';
import { validateSettings, exportSettings, importSettings, resetToDefaults } from './utils';

// Import setting components
import CompanySettings from './CompanySettings';
import FinancialSettings from './FinancialSettings';
import InvoicingSettings from './InvoicingSettings';
import UserSecuritySettings from './UserSecuritySettings';
import NotificationSettings from './NotificationSettings';
import IntegrationSettings from './IntegrationSettings';
import BackupSettings from './BackupSettings';
import AdvancedSettings from './AdvancedSettings';

const Settings: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('company');
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [unsavedChanges, setUnsavedChanges] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    // Load settings from localStorage or API
    const savedSettings = localStorage.getItem('app_settings');
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings({ ...DEFAULT_SETTINGS, ...parsedSettings });
      } catch (error) {
        console.error('Failed to load settings:', error);
        toast.error('Failed to load settings. Using defaults.');
      }
    }
  }, []);

  const handleSettingChange = (category: string, newSettings: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: newSettings
    }));
    
    if (!unsavedChanges.includes(category)) {
      setUnsavedChanges(prev => [...prev, category]);
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    
    try {
      // Validate all changed categories
      const validationErrors: { [key: string]: string[] } = {};
      
      for (const category of unsavedChanges) {
        const validation = validateSettings(category, settings[category as keyof typeof settings]);
        if (!validation.isValid) {
          validationErrors[category] = validation.errors;
        }
      }
      
      if (Object.keys(validationErrors).length > 0) {
        toast.error('Please fix validation errors before saving');
        setSaving(false);
        return;
      }
      
      // Save settings
      localStorage.setItem('app_settings', JSON.stringify(settings));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUnsavedChanges([]);
      setLastSaved(new Date());
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCategory = async (category: string) => {
    setSaving(true);
    
    try {
      const validation = validateSettings(category, settings[category as keyof typeof settings]);
      if (!validation.isValid) {
        toast.error(validation.errors.join(', '));
        setSaving(false);
        return;
      }
      
      // Save only this category
      const savedSettings = JSON.parse(localStorage.getItem('app_settings') || '{}');
      const updatedSettings = { ...savedSettings, [category]: settings[category as keyof typeof settings] };
      localStorage.setItem('app_settings', JSON.stringify(updatedSettings));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUnsavedChanges(prev => prev.filter(c => c !== category));
      setLastSaved(new Date());
      toast.success(`${SETTING_CATEGORIES.find(c => c.id === category)?.name} settings saved`);
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleResetCategory = (category: string) => {
    const defaultCategorySettings = resetToDefaults(category, DEFAULT_SETTINGS);
    setSettings(prev => ({
      ...prev,
      [category]: defaultCategorySettings
    }));
    
    if (!unsavedChanges.includes(category)) {
      setUnsavedChanges(prev => [...prev, category]);
    }
    
    toast.success(`${SETTING_CATEGORIES.find(c => c.id === category)?.name} settings reset to defaults`);
  };

  const handleExportSettings = () => {
    try {
      const exportData = exportSettings(settings, 'json');
      const blob = new Blob([exportData], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `settings_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Settings exported successfully');
    } catch (error) {
      toast.error('Failed to export settings');
    }
  };

  const handleImportSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedSettings = importSettings(content, 'json');
        
        // Merge with defaults to ensure all required fields exist
        const mergedSettings = { ...DEFAULT_SETTINGS };
        Object.keys(importedSettings).forEach(key => {
          if (mergedSettings[key as keyof typeof mergedSettings]) {
            mergedSettings[key as keyof typeof mergedSettings] = {
              ...mergedSettings[key as keyof typeof mergedSettings],
              ...importedSettings[key]
            };
          }
        });
        
        setSettings(mergedSettings);
        setUnsavedChanges(Object.keys(importedSettings));
        toast.success('Settings imported successfully');
      } catch (error) {
        toast.error('Failed to import settings. Invalid file format.');
      }
    };
    
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
  };

  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: React.ComponentType<any> } = {
      Building,
      DollarSign,
      FileText,
      Users,
      Bell,
      Link,
      Download,
      Settings: SettingsIcon
    };
    return icons[iconName] || SettingsIcon;
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1>Settings</h1>
            <p className="text-muted-foreground">
              Configure your accounting software preferences and system settings
            </p>
          </div>
          <div className="flex items-center gap-2">
            {lastSaved && (
              <span className="text-sm text-muted-foreground">
                Last saved: {lastSaved.toLocaleTimeString()}
              </span>
            )}
            <input
              type="file"
              accept=".json"
              onChange={handleImportSettings}
              className="hidden"
              id="import-settings"
            />
            <Button
              variant="outline"
              onClick={() => document.getElementById('import-settings')?.click()}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" onClick={handleExportSettings}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            {unsavedChanges.length > 0 && (
              <Button onClick={handleSaveAll} disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : `Save All (${unsavedChanges.length})`}
              </Button>
            )}
          </div>
        </div>

        {unsavedChanges.length > 0 && (
          <Alert className="mt-4">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              You have unsaved changes in: {unsavedChanges.map(category => 
                SETTING_CATEGORIES.find(c => c.id === category)?.name
              ).join(', ')}
            </AlertDescription>
          </Alert>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="space-y-1">
                {SETTING_CATEGORIES.map((category) => {
                  const IconComponent = getIconComponent(category.icon);
                  const hasUnsavedChanges = unsavedChanges.includes(category.id);
                  
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        activeCategory === category.id
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-accent hover:text-accent-foreground'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{category.name}</span>
                          {hasUnsavedChanges && (
                            <Badge variant="secondary" className="text-xs">
                              •
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs opacity-70 mt-1">
                          {category.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>
                    {SETTING_CATEGORIES.find(c => c.id === activeCategory)?.name} Settings
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {SETTING_CATEGORIES.find(c => c.id === activeCategory)?.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleResetCategory(activeCategory)}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                  {unsavedChanges.includes(activeCategory) && (
                    <Button
                      size="sm"
                      onClick={() => handleSaveCategory(activeCategory)}
                      disabled={saving}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {saving ? 'Saving...' : 'Save'}
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Render the appropriate settings component */}
              {activeCategory === 'company' && (
                <CompanySettings
                  settings={settings.company}
                  onSettingsChange={(newSettings) => handleSettingChange('company', newSettings)}
                />
              )}
              {activeCategory === 'financial' && (
                <FinancialSettings
                  settings={settings.financial}
                  onSettingsChange={(newSettings) => handleSettingChange('financial', newSettings)}
                />
              )}
              {activeCategory === 'invoicing' && (
                <InvoicingSettings
                  settings={settings.invoicing}
                  onSettingsChange={(newSettings) => handleSettingChange('invoicing', newSettings)}
                />
              )}
              {activeCategory === 'users' && (
                <UserSecuritySettings
                  settings={settings.users}
                  onSettingsChange={(newSettings) => handleSettingChange('users', newSettings)}
                />
              )}
              {activeCategory === 'notifications' && (
                <NotificationSettings
                  settings={settings.notifications}
                  onSettingsChange={(newSettings) => handleSettingChange('notifications', newSettings)}
                />
              )}
              {activeCategory === 'integrations' && (
                <IntegrationSettings
                  settings={settings.integrations}
                  onSettingsChange={(newSettings) => handleSettingChange('integrations', newSettings)}
                />
              )}
              {activeCategory === 'backup' && (
                <BackupSettings
                  settings={settings.backup}
                  onSettingsChange={(newSettings) => handleSettingChange('backup', newSettings)}
                />
              )}
              {activeCategory === 'advanced' && (
                <AdvancedSettings
                  settings={settings.advanced}
                  onSettingsChange={(newSettings) => handleSettingChange('advanced', newSettings)}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;