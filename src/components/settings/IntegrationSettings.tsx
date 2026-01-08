import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';
import { Link, Settings, CheckCircle, XCircle } from 'lucide-react';
import { INTEGRATION_SERVICES } from './constants';

interface IntegrationSettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

const IntegrationSettings: React.FC<IntegrationSettingsProps> = ({ settings, onSettingsChange }) => {
  const handleToggleIntegration = (serviceId: string, enabled: boolean) => {
    const newSettings = {
      ...settings,
      enabled: { ...settings.enabled, [serviceId]: enabled }
    };
    onSettingsChange(newSettings);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="w-5 h-5" />
            Available Integrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {INTEGRATION_SERVICES.map(service => {
              const isEnabled = settings.enabled?.[service.id] || false;
              return (
                <div key={service.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      {isEnabled ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium">{service.name}</h4>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {service.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isEnabled && (
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    )}
                    <Switch
                      checked={isEnabled}
                      onCheckedChange={(checked) => handleToggleIntegration(service.id, checked)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntegrationSettings;