import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  ArrowLeft, 
  Copy, 
  Download, 
  MapPin, 
  Monitor, 
  Shield, 
  Clock, 
  User, 
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  AlertCircle,
  AlertOctagon
} from 'lucide-react';
import { toast } from 'sonner'
import { formatTimestamp, maskSensitiveData } from './utils';

const AuditLogDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [auditLog, setAuditLog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock audit log detail - in real app, this would fetch from API
    const mockAuditLog = {
      id: 'AUD-1710845234-A1B2C3D4E',
      eventType: 'invoice_created',
      category: 'sales',
      severity: 'info',
      riskLevel: 'low',
      userId: 'user-2',
      userName: 'Sarah Johnson',
      userRole: 'Manager',
      description: 'Invoice INV-001234 created for customer Acme Corp',
      details: {
        invoiceId: 'INV-001234',
        customerId: 'CUST-001',
        customerName: 'Acme Corp',
        amount: 2500.00,
        currency: 'USD',
        items: [
          { description: 'Software License', quantity: 1, rate: 2000.00 },
          { description: 'Support Services', quantity: 10, rate: 50.00 }
        ],
        paymentTerms: 'Net 30',
        dueDate: '2024-04-19'
      },
      entityType: 'invoice',
      entityId: 'INV-001234',
      result: 'success',
      ipAddress: '192.168.1.105',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      sessionId: 'sess_1710845134456',
      timestamp: '2024-03-19T10:28:54Z',
      complianceFlags: ['sox'],
      metadata: {
        version: '1.0',
        source: 'web_app',
        correlationId: 'corr_1710845134_def456',
        requestId: 'req_1710845134_789',
        transactionId: 'txn_1710845134_abc'
      },
      geolocation: {
        country: 'United States',
        region: 'California',
        city: 'San Francisco',
        coordinates: { lat: 37.7749, lng: -122.4194 }
      },
      deviceInfo: {
        device: 'Desktop',
        os: 'macOS',
        browser: 'Chrome',
        version: '122.0.0.0'
      },
      relatedEvents: [
        {
          id: 'AUD-1710845200-B2C3D4E5F',
          eventType: 'customer_viewed',
          timestamp: '2024-03-19T10:28:20Z',
          description: 'Customer Acme Corp profile accessed'
        },
        {
          id: 'AUD-1710845180-C3D4E5F6G',
          eventType: 'product_searched',
          timestamp: '2024-03-19T10:28:00Z',
          description: 'Product catalog searched for "software license"'
        }
      ],
      changes: {
        before: null,
        after: {
          id: 'INV-001234',
          status: 'draft',
          customer: 'Acme Corp',
          amount: 2500.00,
          created: '2024-03-19T10:28:54Z'
        }
      },
      validationResults: {
        passed: true,
        checks: [
          { name: 'User Authorization', status: 'passed', message: 'User has permission to create invoices' },
          { name: 'Customer Validation', status: 'passed', message: 'Customer exists and is active' },
          { name: 'Amount Validation', status: 'passed', message: 'Invoice amount is within limits' },
          { name: 'Tax Calculation', status: 'passed', message: 'Tax calculated correctly' }
        ]
      }
    };
    
    setAuditLog(mockAuditLog);
    setLoading(false);
  }, [id]);

  const handleCopyId = () => {
    if (auditLog?.id) {
      navigator.clipboard.writeText(auditLog.id);
      toast.success('Audit ID copied to clipboard');
    }
  };

  const handleExportEvent = () => {
    if (auditLog) {
      const exportData = JSON.stringify(maskSensitiveData(auditLog), null, 2);
      const blob = new Blob([exportData], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `audit_event_${auditLog.id}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Audit event exported');
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertOctagon className="w-5 h-5 text-red-600" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getResultIcon = (result: string) => {
    switch (result) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failure':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-orange-600" />;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading audit event details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!auditLog) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <Activity className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Audit Event Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The audit event you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/audit')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Audit Logs
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/audit')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Audit Logs
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>Audit Event Details</h1>
            <div className="flex items-center gap-2 mt-2">
              <code className="bg-muted px-2 py-1 rounded text-sm">{auditLog.id}</code>
              <Button variant="ghost" size="sm" onClick={handleCopyId}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <Button onClick={handleExportEvent}>
            <Download className="w-4 h-4 mr-2" />
            Export Event
          </Button>
        </div>
      </div>

      {/* Event Summary */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Event Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Event Type</label>
              <p className="mt-1 font-medium capitalize">{auditLog.eventType.replace('_', ' ')}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Category</label>
              <div className="mt-1">
                <Badge variant="secondary" className="capitalize">
                  {auditLog.category.replace('_', ' ')}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Severity</label>
              <div className="mt-1 flex items-center gap-2">
                {getSeverityIcon(auditLog.severity)}
                <span className="capitalize">{auditLog.severity}</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Result</label>
              <div className="mt-1 flex items-center gap-2">
                {getResultIcon(auditLog.result)}
                <span className="capitalize">{auditLog.result}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <label className="text-sm font-medium text-muted-foreground">Description</label>
            <p className="mt-1">{auditLog.description}</p>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Information */}
      <Tabs defaultValue="details" className="space-y-6">
        <TabsList>
          <TabsTrigger value="details">Event Details</TabsTrigger>
          <TabsTrigger value="user">User & Session</TabsTrigger>
          <TabsTrigger value="technical">Technical Info</TabsTrigger>
          <TabsTrigger value="related">Related Events</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        {/* Event Details Tab */}
        <TabsContent value="details">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Event Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Timestamp</label>
                  <div className="mt-1 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {formatTimestamp(auditLog.timestamp)}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Risk Level</label>
                  <div className="mt-1">
                    <Badge variant={auditLog.riskLevel === 'high' ? 'destructive' : 'secondary'}>
                      {auditLog.riskLevel} Risk
                    </Badge>
                  </div>
                </div>
                
                {auditLog.entityType && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Entity Type</label>
                      <p className="mt-1 capitalize">{auditLog.entityType}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Entity ID</label>
                      <p className="mt-1 font-mono">{auditLog.entityId}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Event Data</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(auditLog.details).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-1 border-b border-muted last:border-0">
                      <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-sm text-muted-foreground">
                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {auditLog.changes && (
            <Card>
              <CardHeader>
                <CardTitle>Data Changes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Before</h4>
                    <pre className="bg-muted p-3 rounded text-sm overflow-auto">
                      {auditLog.changes.before ? JSON.stringify(auditLog.changes.before, null, 2) : 'N/A (New record)'}
                    </pre>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">After</h4>
                    <pre className="bg-muted p-3 rounded text-sm overflow-auto">
                      {JSON.stringify(auditLog.changes.after, null, 2)}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* User & Session Tab */}
        <TabsContent value="user">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  User Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">User Name</label>
                  <p className="mt-1">{auditLog.userName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">User ID</label>
                  <p className="mt-1 font-mono">{auditLog.userId}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Role</label>
                  <p className="mt-1">{auditLog.userRole}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Session ID</label>
                  <p className="mt-1 font-mono text-sm">{auditLog.sessionId}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Location & Network
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">IP Address</label>
                  <p className="mt-1 font-mono">{auditLog.ipAddress}</p>
                </div>
                {auditLog.geolocation && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Location</label>
                      <p className="mt-1">
                        {auditLog.geolocation.city}, {auditLog.geolocation.region}, {auditLog.geolocation.country}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Coordinates</label>
                      <p className="mt-1 font-mono text-sm">
                        {auditLog.geolocation.coordinates.lat}, {auditLog.geolocation.coordinates.lng}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Technical Info Tab */}
        <TabsContent value="technical">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  Device Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {auditLog.deviceInfo && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Device Type</label>
                      <p className="mt-1">{auditLog.deviceInfo.device}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Operating System</label>
                      <p className="mt-1">{auditLog.deviceInfo.os}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Browser</label>
                      <p className="mt-1">{auditLog.deviceInfo.browser} {auditLog.deviceInfo.version}</p>
                    </div>
                  </>
                )}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">User Agent</label>
                  <p className="mt-1 text-sm break-all">{auditLog.userAgent}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Metadata</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Source</label>
                  <p className="mt-1">{auditLog.metadata.source}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Version</label>
                  <p className="mt-1">{auditLog.metadata.version}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Correlation ID</label>
                  <p className="mt-1 font-mono text-sm">{auditLog.metadata.correlationId}</p>
                </div>
                {auditLog.metadata.requestId && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Request ID</label>
                    <p className="mt-1 font-mono text-sm">{auditLog.metadata.requestId}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {auditLog.validationResults && (
            <Card>
              <CardHeader>
                <CardTitle>Validation Results</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Check</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Message</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLog.validationResults.checks.map((check: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{check.name}</TableCell>
                        <TableCell>
                          <Badge variant={check.status === 'passed' ? 'default' : 'destructive'}>
                            {check.status === 'passed' ? (
                              <CheckCircle className="w-3 h-3 mr-1" />
                            ) : (
                              <XCircle className="w-3 h-3 mr-1" />
                            )}
                            {check.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{check.message}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Related Events Tab */}
        <TabsContent value="related">
          <Card>
            <CardHeader>
              <CardTitle>Related Events</CardTitle>
            </CardHeader>
            <CardContent>
              {auditLog.relatedEvents && auditLog.relatedEvents.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLog.relatedEvents.map((event: any) => (
                      <TableRow key={event.id}>
                        <TableCell className="font-mono text-sm">{event.id}</TableCell>
                        <TableCell className="capitalize">{event.eventType.replace('_', ' ')}</TableCell>
                        <TableCell>{formatTimestamp(event.timestamp)}</TableCell>
                        <TableCell>{event.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No related events found.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance Tab */}
        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Compliance Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Compliance Frameworks</label>
                  <div className="mt-2 flex gap-2">
                    {auditLog.complianceFlags && auditLog.complianceFlags.length > 0 ? (
                      auditLog.complianceFlags.map((flag: string) => (
                        <Badge key={flag} variant="secondary" className="uppercase">
                          {flag}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-muted-foreground">No specific compliance requirements</span>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Retention Policy</label>
                  <p className="mt-1">7 years (Standard financial record retention)</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Data Classification</label>
                  <p className="mt-1">Internal - Business Confidential</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AuditLogDetail;