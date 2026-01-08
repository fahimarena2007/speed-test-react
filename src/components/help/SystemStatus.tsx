import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Activity, CheckCircle, AlertTriangle, Settings, XCircle } from 'lucide-react';
import { SYSTEM_STATUS } from './constants';
import { getSystemHealthScore, getSystemStatusColor, formatUptime } from './utils';

const SystemStatus: React.FC = () => {
  const healthScore = getSystemHealthScore(SYSTEM_STATUS.services);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'degraded':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'maintenance':
        return <Settings className="w-5 h-5 text-blue-600" />;
      case 'outage':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Activity className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="mb-2">System Status</h1>
        <p className="text-muted-foreground">
          Current status and uptime information for all services
        </p>
      </div>

      {/* Overall Health */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Overall System Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {getStatusIcon(SYSTEM_STATUS.overall)}
              <div>
                <h3 className="text-lg font-semibold capitalize">{SYSTEM_STATUS.overall}</h3>
                <p className="text-sm text-muted-foreground">All systems operational</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-green-600">{healthScore}%</div>
              <p className="text-sm text-muted-foreground">Health Score</p>
            </div>
          </div>
          <Progress value={healthScore} className="h-2" />
        </CardContent>
      </Card>

      {/* Individual Services */}
      <Card>
        <CardHeader>
          <CardTitle>Service Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {SYSTEM_STATUS.services.map((service, index) => {
              const uptimeInfo = formatUptime(service.uptime);
              return (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(service.status)}
                    <div>
                      <h4 className="font-medium">{service.name}</h4>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant="secondary" 
                      className={
                        service.status === 'operational' ? 'bg-green-100 text-green-800' :
                        service.status === 'degraded' ? 'bg-yellow-100 text-yellow-800' :
                        service.status === 'maintenance' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }
                    >
                      {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                    </Badge>
                    <div className={`text-sm mt-1 ${uptimeInfo.color}`}>
                      {service.uptime} uptime
                    </div>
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

export default SystemStatus;