import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { ArrowLeft, Edit, Download, Copy, ArrowRight, Building, CheckCircle, AlertCircle, Clock, Calendar, DollarSign, FileText, User, RefreshCw, XCircle } from 'lucide-react';
import { toast } from 'sonner'

const TransferDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Mock transfer data - in real app, this would be fetched based on ID
  const [transfer, setTransfer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch transfer details
    const fetchTransfer = () => {
      // Mock data - replace with actual API call
      const mockTransfers = [
        {
          id: 1,
          fromAccountId: 1,
          fromAccountName: 'Primary Business Checking',
          fromAccountNumber: '****1234',
          toAccountId: 2,
          toAccountName: 'Business Savings',
          toAccountNumber: '****5678',
          amount: 10000,
          transferFee: 0,
          totalAmount: 10000,
          transferDate: '2024-03-01',
          description: 'Monthly savings transfer',
          reference: 'TRF-001234',
          category: 'savings',
          transferType: 'internal',
          priority: 'normal',
          scheduleType: 'immediate',
          status: 'completed',
          notes: 'Regular monthly transfer to savings account for better interest rates.',
          createdAt: '2024-03-01T10:00:00Z',
          updatedAt: '2024-03-01T10:15:00Z',
          executedAt: '2024-03-01T10:15:00Z',
          createdBy: 'John Admin',
          approvedBy: 'Sarah Manager',
          approvedAt: '2024-03-01T10:10:00Z'
        },
        {
          id: 3,
          fromAccountId: 1,
          fromAccountName: 'Primary Business Checking',
          fromAccountNumber: '****1234',
          toAccountId: 3,
          toAccountName: 'Business Credit Card',
          toAccountNumber: '****9876',
          amount: 2500,
          transferFee: 0,
          totalAmount: 2500,
          transferDate: '2024-03-15',
          description: 'Credit card payment',
          reference: 'TRF-001236',
          category: 'loan_payment',
          transferType: 'internal',
          priority: 'normal',
          scheduleType: 'scheduled',
          scheduledDate: '2024-03-15T09:00:00Z',
          status: 'pending',
          notes: 'Scheduled credit card payment to clear outstanding balance.',
          createdAt: '2024-03-10T10:00:00Z',
          updatedAt: '2024-03-10T10:00:00Z',
          executedAt: null,
          createdBy: 'Finance Team',
          requiresApproval: true,
          approvedBy: null,
          approvedAt: null
        }
      ];
      
      const found = mockTransfers.find(t => t.id === parseInt(id || '0'));
      setTransfer(found);
      setLoading(false);
    };

    fetchTransfer();
  }, [id]);

  const handleEdit = () => {
    navigate(`/transfers/edit/${id}`);
  };

  const handleDuplicate = () => {
    if (transfer) {
      toast.success('Transfer duplicated successfully');
      navigate('/transfers/new');
    }
  };

  const handleRetry = () => {
    if (transfer && transfer.status === 'failed') {
      // In real app, this would trigger a retry
      toast.success('Transfer queued for retry');
    }
  };

  const handleCancel = () => {
    if (transfer && (transfer.status === 'pending' || transfer.status === 'scheduled')) {
      // In real app, this would cancel the transfer
      toast.success('Transfer cancelled successfully');
      navigate('/transfers');
    }
  };

  const handleExport = () => {
    if (!transfer) return;
    
    toast.success('Exporting transfer details...');
    
    setTimeout(() => {
      const transferData = `
TRANSFER DETAILS
================

Transfer Information:
Reference: ${transfer.reference}
Description: ${transfer.description}
Category: ${transfer.category}
Type: ${transfer.transferType.toUpperCase()}
Priority: ${transfer.priority.toUpperCase()}
Status: ${transfer.status.toUpperCase()}

Account Details:
From Account: ${transfer.fromAccountName} (${transfer.fromAccountNumber})
To Account: ${transfer.toAccountName} (${transfer.toAccountNumber})

Financial Details:
Transfer Amount: ${formatCurrency(transfer.amount)}
${transfer.transferFee > 0 ? `Transfer Fee: ${formatCurrency(transfer.transferFee)}\n` : ''}Total Amount: ${formatCurrency(transfer.totalAmount)}

Schedule Information:
Transfer Date: ${formatDate(transfer.transferDate)}
Schedule Type: ${transfer.scheduleType}
${transfer.scheduledDate ? `Scheduled Date: ${formatDateTime(transfer.scheduledDate)}\n` : ''}${transfer.frequency ? `Frequency: ${transfer.frequency}\n` : ''}

Status Information:
Created: ${formatDateTime(transfer.createdAt)} by ${transfer.createdBy}
Last Updated: ${formatDateTime(transfer.updatedAt)}
${transfer.executedAt ? `Executed: ${formatDateTime(transfer.executedAt)}\n` : ''}${transfer.approvedBy ? `Approved: ${formatDateTime(transfer.approvedAt)} by ${transfer.approvedBy}\n` : ''}${transfer.failureReason ? `Failure Reason: ${transfer.failureReason}\n` : ''}

${transfer.notes ? `Notes:
${transfer.notes}

` : ''}Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([transferData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Transfer_Details_${transfer.reference}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Transfer details exported successfully');
    }, 1000);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { label: 'Completed', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { label: 'Pending', variant: 'secondary' as const, icon: Clock , className: ''},
      processing: { label: 'Processing', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: Clock },
      failed: { label: 'Failed', variant: 'destructive' as const, icon: XCircle , className: ''},
      cancelled: { label: 'Cancelled', variant: 'outline' as const, icon: XCircle , className: ''},
      scheduled: { label: 'Scheduled', variant: 'default' as const, className: 'bg-yellow-100 text-yellow-800', icon: Calendar }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const IconComponent = config.icon;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {IconComponent && <IconComponent className="w-3 h-3 mr-1" />}
        {config.label}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      low: { label: 'Low', variant: 'secondary' as const, className: '' },
      normal: { label: 'Normal', variant: 'default' as const, className: '' },
      high: { label: 'High', variant: 'default' as const, className: 'bg-orange-100 text-orange-800' },
      urgent: { label: 'Urgent', variant: 'destructive' as const, className: '' }
    };
    
    const config = priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig.normal;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      internal: { label: 'Internal', variant: 'default' as const, className: 'bg-blue-100 text-blue-800' },
      external: { label: 'External', variant: 'default' as const, className: 'bg-purple-100 text-purple-800' },
      wire: { label: 'Wire', variant: 'default' as const, className: 'bg-indigo-100 text-indigo-800' },
      ach: { label: 'ACH', variant: 'default' as const, className: 'bg-gray-100 text-gray-800' }
    };
    
    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.internal;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p>Loading transfer details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!transfer) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Transfer Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The transfer you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/transfers')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Transfers
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/transfers')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Transfers
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>Transfer Details</h1>
            <p className="text-muted-foreground">
              {transfer.reference} - {transfer.description}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleDuplicate}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            {transfer.status === 'failed' && (
              <Button variant="outline" onClick={handleRetry}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Retry
              </Button>
            )}
            {(transfer.status === 'pending' || transfer.status === 'scheduled') && (
              <>
                <Button variant="outline" onClick={handleCancel}>
                  <XCircle className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button onClick={handleEdit}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Transfer
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Transfer Status</CardTitle>
            <div className="flex gap-2">
              {getStatusBadge(transfer.status)}
              {getPriorityBadge(transfer.priority)}
              {getTypeBadge(transfer.transferType)}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Reference: {transfer.reference}</div>
                  <div className="text-sm text-muted-foreground">{transfer.description}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Transfer Date</div>
                  <div className="text-sm text-muted-foreground">
                    {formatDate(transfer.transferDate)}
                    {transfer.scheduledDate && transfer.status === 'scheduled' && (
                      <span> (Scheduled for {formatDateTime(transfer.scheduledDate)})</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Transfer Amount</div>
                  <div className="text-lg font-semibold">{formatCurrency(transfer.amount)}</div>
                  {transfer.transferFee > 0 && (
                    <div className="text-sm text-muted-foreground">
                      Fee: {formatCurrency(transfer.transferFee)} | Total: {formatCurrency(transfer.totalAmount)}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {transfer.createdBy && (
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Created By</div>
                    <div className="text-sm text-muted-foreground">{transfer.createdBy}</div>
                  </div>
                </div>
              )}

              {transfer.approvedBy && (
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-medium">Approved By</div>
                    <div className="text-sm text-muted-foreground">
                      {transfer.approvedBy}
                      {transfer.approvedAt && ` on ${formatDateTime(transfer.approvedAt)}`}
                    </div>
                  </div>
                </div>
              )}

              {transfer.executedAt && (
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-medium">Executed</div>
                    <div className="text-sm text-muted-foreground">
                      {formatDateTime(transfer.executedAt)}
                    </div>
                  </div>
                </div>
              )}

              {transfer.failureReason && (
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <div>
                    <div className="font-medium text-red-600">Failure Reason</div>
                    <div className="text-sm text-red-600">{transfer.failureReason}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Flow */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Account Transfer Flow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-8 w-full max-w-4xl">
              {/* From Account */}
              <div className="flex-1 text-center">
                <div className="p-6 border-2 border-dashed border-red-300 bg-red-50 rounded-lg">
                  <Building className="w-8 h-8 mx-auto mb-3 text-red-600" />
                  <div className="font-semibold text-red-800">FROM</div>
                  <div className="font-medium">{transfer.fromAccountName}</div>
                  <div className="text-sm text-muted-foreground">{transfer.fromAccountNumber}</div>
                  <div className="mt-2 text-lg font-bold text-red-600">
                    -{formatCurrency(transfer.totalAmount)}
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center">
                <ArrowRight className="w-8 h-8 text-blue-600" />
                <div className="text-sm text-muted-foreground mt-2">
                  {transfer.transferType.toUpperCase()}
                </div>
              </div>

              {/* To Account */}
              <div className="flex-1 text-center">
                <div className="p-6 border-2 border-dashed border-green-300 bg-green-50 rounded-lg">
                  <Building className="w-8 h-8 mx-auto mb-3 text-green-600" />
                  <div className="font-semibold text-green-800">TO</div>
                  <div className="font-medium">{transfer.toAccountName}</div>
                  <div className="text-sm text-muted-foreground">{transfer.toAccountNumber}</div>
                  <div className="mt-2 text-lg font-bold text-green-600">
                    +{formatCurrency(transfer.amount)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transfer Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Transfer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Transfer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Category:</span>
              <span className="font-medium capitalize">{transfer.category.replace('_', ' ')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transfer Type:</span>
              <span className="font-medium capitalize">{transfer.transferType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Priority:</span>
              <span className="font-medium capitalize">{transfer.priority}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Schedule Type:</span>
              <span className="font-medium capitalize">{transfer.scheduleType}</span>
            </div>
            {transfer.frequency && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Frequency:</span>
                <span className="font-medium capitalize">{transfer.frequency.replace('_', ' ')}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Financial Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Financial Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transfer Amount:</span>
              <span className="font-medium">{formatCurrency(transfer.amount)}</span>
            </div>
            {transfer.transferFee > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transfer Fee:</span>
                <span className="font-medium">{formatCurrency(transfer.transferFee)}</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total Amount:</span>
              <span>{formatCurrency(transfer.totalAmount)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notes and Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Notes */}
        {transfer.notes && (
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{transfer.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full" />
              <div>
                <div className="font-medium">Created</div>
                <div className="text-sm text-muted-foreground">
                  {formatDateTime(transfer.createdAt)}
                  {transfer.createdBy && ` by ${transfer.createdBy}`}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-yellow-600 rounded-full" />
              <div>
                <div className="font-medium">Last Updated</div>
                <div className="text-sm text-muted-foreground">
                  {formatDateTime(transfer.updatedAt)}
                </div>
              </div>
            </div>

            {transfer.approvedAt && (
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full" />
                <div>
                  <div className="font-medium">Approved</div>
                  <div className="text-sm text-muted-foreground">
                    {formatDateTime(transfer.approvedAt)}
                    {transfer.approvedBy && ` by ${transfer.approvedBy}`}
                  </div>
                </div>
              </div>
            )}

            {transfer.executedAt && (
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full" />
                <div>
                  <div className="font-medium">Executed</div>
                  <div className="text-sm text-muted-foreground">
                    {formatDateTime(transfer.executedAt)}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TransferDetail;