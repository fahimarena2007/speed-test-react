import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Search, 
  Download, 
  Filter, 
  Calendar, 
  AlertTriangle, 
  Shield, 
  Eye, 
  RefreshCw,
  AlertCircle,
  Info,
  AlertOctagon,
  Activity,
  Users,
  Settings,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';
import { 
  AUDIT_CATEGORIES, 
  AUDIT_SEVERITY_LEVELS, 
  AUDIT_RESULT_TYPES, 
  TIME_RANGES,
  EXPORT_FORMATS 
} from './constants';
import { 
  formatTimestamp, 
  formatTimeAgo, 
  filterAuditLogs, 
  exportAuditLogs, 
  getTimeRangeFilter,
  detectAnomalies,
  downloadAuditReport,
  maskSensitiveData
} from './utils';

const AuditLogList: React.FC = () => {
  const navigate = useNavigate();
  
  // Mock audit log data - in real app, this would come from API
  const [auditLogs, setAuditLogs] = useState([
    {
      id: 'AUD-1710845234-A1B2C3D4E',
      eventType: 'user_login',
      category: 'authentication',
      severity: 'info',
      riskLevel: 'low',
      userId: 'user-1',
      userName: 'John Smith',
      description: 'User logged in successfully',
      details: { loginMethod: 'email_password', ipAddress: '192.168.1.100' },
      entityType: null,
      entityId: null,
      result: 'success',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      sessionId: 'sess_1710845234123',
      timestamp: '2024-03-19T10:30:34Z',
      complianceFlags: [],
      metadata: {
        version: '1.0',
        source: 'web_app',
        correlationId: 'corr_1710845234_abc123'
      }
    },
    {
      id: 'AUD-1710845134-B2C3D4E5F',
      eventType: 'invoice_created',
      category: 'sales',
      severity: 'info',
      riskLevel: 'low',
      userId: 'user-2',
      userName: 'Sarah Johnson',
      description: 'Invoice INV-001234 created for customer Acme Corp',
      details: { 
        invoiceId: 'INV-001234', 
        customerId: 'CUST-001', 
        amount: 2500.00,
        currency: 'USD'
      },
      entityType: 'invoice',
      entityId: 'INV-001234',
      result: 'success',
      ipAddress: '192.168.1.105',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      sessionId: 'sess_1710845134456',
      timestamp: '2024-03-19T10:28:54Z',
      complianceFlags: ['sox'],
      metadata: {
        version: '1.0',
        source: 'web_app',
        correlationId: 'corr_1710845134_def456'
      }
    },
    {
      id: 'AUD-1710844934-C3D4E5F6G',
      eventType: 'login_failed',
      category: 'authentication',
      severity: 'warning',
      riskLevel: 'medium',
      userId: 'user-3',
      userName: 'Mike Brown',
      description: 'Failed login attempt - invalid password',
      details: { 
        failedAttempts: 3, 
        ipAddress: '203.0.113.45',
        reason: 'invalid_password'
      },
      entityType: null,
      entityId: null,
      result: 'failure',
      ipAddress: '203.0.113.45',
      userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
      sessionId: null,
      timestamp: '2024-03-19T10:25:34Z',
      complianceFlags: [],
      metadata: {
        version: '1.0',
        source: 'web_app',
        correlationId: 'corr_1710844934_ghi789'
      }
    },
    {
      id: 'AUD-1710844734-D4E5F6G7H',
      eventType: 'user_role_changed',
      category: 'user_management',
      severity: 'critical',
      riskLevel: 'high',
      userId: 'admin',
      userName: 'System Administrator',
      description: 'User Mike Brown role changed from Employee to Manager',
      details: { 
        targetUserId: 'user-3',
        targetUserName: 'Mike Brown',
        oldRole: 'Employee',
        newRole: 'Manager',
        permissions: ['view', 'create', 'edit', 'approve']
      },
      entityType: 'user',
      entityId: 'user-3',
      result: 'success',
      ipAddress: '192.168.1.1',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      sessionId: 'sess_1710844734789',
      timestamp: '2024-03-19T10:22:14Z',
      complianceFlags: ['gdpr'],
      metadata: {
        version: '1.0',
        source: 'web_app',
        correlationId: 'corr_1710844734_jkl012'
      }
    },
    {
      id: 'AUD-1710844534-E5F6G7H8I',
      eventType: 'data_exported',
      category: 'system',
      severity: 'warning',
      riskLevel: 'medium',
      userId: 'user-2',
      userName: 'Sarah Johnson',
      description: 'Customer data exported to CSV file',
      details: { 
        exportType: 'customer_data',
        format: 'csv',
        recordCount: 1250,
        fileSize: '2.5MB'
      },
      entityType: 'export',
      entityId: 'EXP-001',
      result: 'success',
      ipAddress: '192.168.1.105',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      sessionId: 'sess_1710844534012',
      timestamp: '2024-03-19T10:18:54Z',
      complianceFlags: ['gdpr', 'sox'],
      metadata: {
        version: '1.0',
        source: 'web_app',
        correlationId: 'corr_1710844534_mno345'
      }
    },
    {
      id: 'AUD-1710844334-F6G7H8I9J',
      eventType: 'settings_updated',
      category: 'system',
      severity: 'info',
      riskLevel: 'low',
      userId: 'admin',
      userName: 'System Administrator',
      description: 'Company financial settings updated',
      details: { 
        settingsCategory: 'financial',
        changes: {
          'defaultTaxRate': { old: '8.5', new: '9.0' },
          'fiscalYearType': { old: 'calendar', new: 'april' }
        }
      },
      entityType: 'settings',
      entityId: 'financial',
      result: 'success',
      ipAddress: '192.168.1.1',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      sessionId: 'sess_1710844334345',
      timestamp: '2024-03-19T10:15:34Z',
      complianceFlags: ['sox'],
      metadata: {
        version: '1.0',
        source: 'web_app',
        correlationId: 'corr_1710844334_pqr678'
      }
    }
  ]);

  const [filters, setFilters] = useState({
    searchTerm: '',
    category: 'all',
    severity: 'all',
    result: 'all',
    timeRange: 'last_7_days',
    startDate: '',
    endDate: '',
    userId: 'all',
    eventType: 'all'
  });

  const [activeTab, setActiveTab] = useState('logs');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Filter logs based on current filters
  const filteredLogs = filterAuditLogs(auditLogs, {
    ...filters,
    ...getTimeRangeFilter(filters.timeRange)
  });

  // Calculate statistics
  const totalLogs = filteredLogs.length;
  const criticalLogs = filteredLogs.filter(log => log.severity === 'critical').length;
  const failedEvents = filteredLogs.filter(log => log.result === 'failure').length;
  const highRiskEvents = filteredLogs.filter(log => log.riskLevel === 'high' || log.riskLevel === 'critical').length;

  // Detect anomalies
  const anomalies = detectAnomalies(filteredLogs);

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      searchTerm: '',
      category: 'all',
      severity: 'all',
      result: 'all',
      timeRange: 'last_7_days',
      startDate: '',
      endDate: '',
      userId: 'all',
      eventType: 'all'
    });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      toast.success('Audit logs refreshed');
    }, 1000);
  };

  const handleExport = (format: string) => {
    try {
      const exportData = exportAuditLogs(filteredLogs, format);
      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `audit_logs_${timestamp}.${format}`;
      
      downloadAuditReport(
        exportData, 
        filename, 
        format === 'json' ? 'application/json' : 'text/csv'
      );
      
      toast.success(`Audit logs exported to ${format.toUpperCase()}`);
    } catch (error) {
      toast.error('Failed to export audit logs');
    }
  };

  const handleViewDetails = (auditId: string) => {
    navigate(`/audit/${auditId}`);
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertOctagon className="w-4 h-4" />;
      case 'error':
        return <AlertCircle className="w-4 h-4" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'authentication':
        return <Shield className="w-4 h-4" />;
      case 'user_management':
        return <Users className="w-4 h-4" />;
      case 'system':
        return <Settings className="w-4 h-4" />;
      case 'security':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    const severityObj = AUDIT_SEVERITY_LEVELS.find(s => s.value === severity);
    return severityObj?.color || 'bg-gray-100 text-gray-800';
  };

  const getCategoryColor = (category: string) => {
    const categoryObj = AUDIT_CATEGORIES.find(c => c.value === category);
    return categoryObj?.color || 'bg-gray-100 text-gray-800';
  };

  const getResultColor = (result: string) => {
    const resultObj = AUDIT_RESULT_TYPES.find(r => r.value === result);
    return resultObj?.color || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Audit Logs</h1>
          <p className="text-muted-foreground">Monitor and track all system activities for compliance and security</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" onClick={() => document.getElementById('export-dropdown')?.click()}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Total Events
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalLogs}</div>
            <p className="text-xs text-muted-foreground">in selected period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertOctagon className="w-4 h-4" />
              Critical Events
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-red-600">{criticalLogs}</div>
            <p className="text-xs text-muted-foreground">require attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Failed Events
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-orange-600">{failedEvents}</div>
            <p className="text-xs text-muted-foreground">unsuccessful operations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              High Risk
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-purple-600">{highRiskEvents}</div>
            <p className="text-xs text-muted-foreground">security concerns</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="logs">Audit Logs</TabsTrigger>
          <TabsTrigger value="anomalies">
            Anomalies
            {anomalies.length > 0 && (
              <Badge variant="destructive" className="ml-2 text-xs">
                {anomalies.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="logs">
          {/* Filters */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Search</label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search logs..."
                      value={filters.searchTerm}
                      onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Time Range</label>
                  <Select value={filters.timeRange} onValueChange={(value) => handleFilterChange('timeRange', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select time range" />
                    </SelectTrigger>
                    <SelectContent>
                      {TIME_RANGES.map(range => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Category</label>
                  <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {AUDIT_CATEGORIES.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Severity</label>
                  <Select value={filters.severity} onValueChange={(value) => handleFilterChange('severity', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="All severities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      {AUDIT_SEVERITY_LEVELS.map(severity => (
                        <SelectItem key={severity.value} value={severity.value}>
                          {severity.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-muted-foreground">
                  Showing {filteredLogs.length} of {auditLogs.length} events
                </span>
                <Button variant="outline" onClick={handleClearFilters}>
                  Clear Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Audit Logs Table */}
          <Card>
            <CardHeader>
              <CardTitle>Audit Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Event</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Result</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{formatTimestamp(log.timestamp)}</div>
                            <div className="text-xs text-muted-foreground">
                              {formatTimeAgo(log.timestamp)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{log.eventType.replace('_', ' ')}</div>
                            <div className="text-sm text-muted-foreground line-clamp-2">
                              {log.description}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{log.userName}</div>
                            <div className="text-xs text-muted-foreground font-mono">
                              {log.userId}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getCategoryColor(log.category)}>
                            <div className="flex items-center gap-1">
                              {getCategoryIcon(log.category)}
                              {log.category.replace('_', ' ')}
                            </div>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getSeverityColor(log.severity)}>
                            <div className="flex items-center gap-1">
                              {getSeverityIcon(log.severity)}
                              {log.severity}
                            </div>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getResultColor(log.result)}>
                            {log.result}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-sm">{log.ipAddress}</span>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewDetails(log.id)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              {filteredLogs.length === 0 && (
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No audit logs found matching your criteria.</p>
                  <Button variant="outline" onClick={handleClearFilters} className="mt-2">
                    Clear Filters
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="anomalies">
          <Card>
            <CardHeader>
              <CardTitle>Security Anomalies Detected</CardTitle>
            </CardHeader>
            <CardContent>
              {anomalies.length > 0 ? (
                <div className="space-y-4">
                  {anomalies.map((anomaly, index) => (
                    <div key={index} className="p-4 border rounded-lg bg-red-50 border-red-200">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-medium text-red-900">{anomaly.type.replace('_', ' ')}</h4>
                          <p className="text-sm text-red-700 mt-1">{anomaly.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="destructive">{anomaly.severity}</Badge>
                            {anomaly.count && <Badge variant="outline">Count: {anomaly.count}</Badge>}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <p className="text-muted-foreground">No security anomalies detected.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">SOX Compliance</h4>
                  <div className="text-2xl font-bold text-green-600">98%</div>
                  <p className="text-sm text-muted-foreground">Financial events tracked</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">GDPR Compliance</h4>
                  <div className="text-2xl font-bold text-blue-600">95%</div>
                  <p className="text-sm text-muted-foreground">Data events logged</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Security Events</h4>
                  <div className="text-2xl font-bold text-purple-600">99%</div>
                  <p className="text-sm text-muted-foreground">Successfully monitored</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Hidden export dropdown */}
      <div className="hidden">
        <select id="export-dropdown" onChange={(e) => handleExport(e.target.value)}>
          <option value="">Select format</option>
          {EXPORT_FORMATS.map(format => (
            <option key={format.value} value={format.value}>
              {format.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default AuditLogList;