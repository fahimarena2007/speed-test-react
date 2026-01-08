import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Separator } from '../ui/separator';
import { ArrowLeft, Edit, Download, Copy, Building, CheckCircle, AlertCircle, Clock, Calendar, DollarSign, FileText, User, RefreshCw } from 'lucide-react';
import { toast } from 'sonner'

const ReconciliationDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Mock reconciliation data - in real app, this would be fetched based on ID
  const [reconciliation, setReconciliation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch reconciliation details
    const fetchReconciliation = () => {
      // Mock data - replace with actual API call
      const mockReconciliations = [
        {
          id: 1,
          accountId: 1,
          accountName: 'Primary Business Checking',
          accountNumber: '****1234',
          statementDate: '2024-02-28',
          startDate: '2024-02-01',
          endDate: '2024-02-28',
          statementNumber: 'STMT-202402',
          statementEndingBalance: 75000,
          bookBalance: 75000,
          reconciledBalance: 75000,
          difference: 0,
          status: 'completed',
          totalTransactions: 35,
          clearedTransactions: 35,
          matchedTransactions: 35,
          bankCharges: 25,
          bankInterest: 12.50,
          notes: 'Monthly reconciliation completed successfully. All transactions matched.',
          createdAt: '2024-02-28T10:00:00Z',
          updatedAt: '2024-02-28T15:30:00Z',
          completedAt: '2024-02-28T15:30:00Z',
          completedBy: 'John Admin',
          transactions: [
            {
              id: 1,
              date: '2024-02-28',
              description: 'Office Rent Payment',
              reference: 'CHK001',
              amount: -2500,
              type: 'debit',
              cleared: true,
              matched: true,
              category: 'Office Expenses'
            },
            {
              id: 2,
              date: '2024-02-27',
              description: 'Client Payment - ABC Corp',
              reference: 'DEP002',
              amount: 5000,
              type: 'credit',
              cleared: true,
              matched: true,
              category: 'Revenue'
            },
            {
              id: 3,
              date: '2024-02-26',
              description: 'Payroll Transfer',
              reference: 'ACH003',
              amount: -12000,
              type: 'debit',
              cleared: true,
              matched: true,
              category: 'Payroll'
            },
            {
              id: 4,
              date: '2024-02-25',
              description: 'Equipment Purchase',
              reference: 'CHK004',
              amount: -3500,
              type: 'debit',
              cleared: true,
              matched: true,
              category: 'Equipment'
            },
            {
              id: 5,
              date: '2024-02-24',
              description: 'Interest Income',
              reference: 'INT005',
              amount: 25.50,
              type: 'credit',
              cleared: true,
              matched: true,
              category: 'Interest'
            }
          ]
        },
        {
          id: 3,
          accountId: 1,
          accountName: 'Primary Business Checking',
          accountNumber: '****1234',
          statementDate: '2024-03-31',
          startDate: '2024-03-01',
          endDate: '2024-03-31',
          statementNumber: 'STMT-202403',
          statementEndingBalance: 78500,
          bookBalance: 77500,
          reconciledBalance: 75000,
          difference: 3500,
          status: 'in_progress',
          totalTransactions: 42,
          clearedTransactions: 28,
          matchedTransactions: 25,
          bankCharges: 30,
          bankInterest: 15.25,
          notes: 'March reconciliation in progress. Several large transactions need review.',
          createdAt: '2024-03-31T09:00:00Z',
          updatedAt: '2024-03-31T16:20:00Z',
          completedAt: null,
          completedBy: null,
          transactions: [
            {
              id: 6,
              date: '2024-03-31',
              description: 'Large Equipment Purchase',
              reference: 'CHK010',
              amount: -15000,
              type: 'debit',
              cleared: false,
              matched: false,
              category: 'Equipment'
            },
            {
              id: 7,
              date: '2024-03-30',
              description: 'Client Payment - XYZ Ltd',
              reference: 'DEP011',
              amount: 8500,
              type: 'credit',
              cleared: true,
              matched: true,
              category: 'Revenue'
            },
            {
              id: 8,
              date: '2024-03-29',
              description: 'Marketing Campaign',
              reference: 'CHK012',
              amount: -2800,
              type: 'debit',
              cleared: true,
              matched: false,
              category: 'Marketing'
            }
          ]
        }
      ];
      
      const found = mockReconciliations.find(r => r.id === parseInt(id || '0'));
      setReconciliation(found);
      setLoading(false);
    };

    fetchReconciliation();
  }, [id]);

  const handleEdit = () => {
    navigate(`/reconciliations/edit/${id}`);
  };

  const handleDuplicate = () => {
    if (reconciliation) {
      // In real app, this would create a new reconciliation based on current one
      toast.success('Reconciliation duplicated successfully');
      navigate('/reconciliations/new');
    }
  };

  const handleExport = () => {
    if (!reconciliation) return;
    
    toast.success('Exporting reconciliation details...');
    
    setTimeout(() => {
      const reconData = `
BANK RECONCILIATION DETAILS
===========================

Reconciliation Information:
Account: ${reconciliation.accountName}
Account Number: ${reconciliation.accountNumber}
Statement Number: ${reconciliation.statementNumber}
Statement Date: ${formatDate(reconciliation.statementDate)}
Period: ${formatDate(reconciliation.startDate)} to ${formatDate(reconciliation.endDate)}

Reconciliation Summary:
Statement Ending Balance: ${formatCurrency(reconciliation.statementEndingBalance)}
Book Balance: ${formatCurrency(reconciliation.bookBalance)}
Reconciled Balance: ${formatCurrency(reconciliation.reconciledBalance)}
Difference: ${formatCurrency(reconciliation.difference)}
Status: ${reconciliation.status.toUpperCase()}

Transaction Summary:
Total Transactions: ${reconciliation.totalTransactions}
Cleared Transactions: ${reconciliation.clearedTransactions}
Matched Transactions: ${reconciliation.matchedTransactions}
Uncleared Transactions: ${reconciliation.totalTransactions - reconciliation.clearedTransactions}

Bank Adjustments:
Bank Charges: ${formatCurrency(reconciliation.bankCharges)}
Bank Interest: ${formatCurrency(reconciliation.bankInterest)}

Transaction Details:
${reconciliation.transactions.map((t: any) => `
Date: ${formatDate(t.date)}
Description: ${t.description}
Reference: ${t.reference}
Amount: ${formatCurrency(t.amount)}
Status: ${t.cleared ? 'Cleared' : 'Uncleared'} | ${t.matched ? 'Matched' : 'Unmatched'}
Category: ${t.category}
`).join('\n')}

${reconciliation.notes ? `Notes:
${reconciliation.notes}

` : ''}Reconciliation Details:
Created: ${formatDateTime(reconciliation.createdAt)}
Last Updated: ${formatDateTime(reconciliation.updatedAt)}
${reconciliation.completedAt ? `Completed: ${formatDateTime(reconciliation.completedAt)}` : ''}
${reconciliation.completedBy ? `Completed By: ${reconciliation.completedBy}` : ''}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([reconData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Reconciliation_Details_${reconciliation.statementNumber}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Reconciliation details exported successfully');
    }, 1000);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { label: 'Completed', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      in_progress: { label: 'In Progress', variant: 'secondary' as const, icon: Clock, className: '' },
      pending: { label: 'Pending', variant: 'secondary' as const, icon: Calendar, className: '' },
      failed: { label: 'Failed', variant: 'destructive' as const, icon: AlertCircle, className: '' }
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

  const getTransactionStatusBadge = (transaction: any) => {
    if (transaction.cleared && transaction.matched) {
      return <Badge className="bg-green-100 text-green-800">Reconciled</Badge>;
    } else if (transaction.cleared) {
      return <Badge className="bg-blue-100 text-blue-800">Cleared</Badge>;
    } else if (transaction.matched) {
      return <Badge className="bg-yellow-100 text-yellow-800">Matched</Badge>;
    }
    return <Badge variant="secondary">Pending</Badge>;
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
            <p>Loading reconciliation details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!reconciliation) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Reconciliation Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The reconciliation you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/reconciliations')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Reconciliations
          </Button>
        </div>
      </div>
    );
  }

  const isReconciled = Math.abs(reconciliation.difference) <= 0.01;
  const completionPercentage = Math.round((reconciliation.clearedTransactions / reconciliation.totalTransactions) * 100);

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/reconciliations')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Reconciliations
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>Reconciliation Details</h1>
            <p className="text-muted-foreground">
              {reconciliation.accountName} - {reconciliation.statementNumber}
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
            {reconciliation.status === 'in_progress' && (
              <Button onClick={handleEdit}>
                <Edit className="w-4 h-4 mr-2" />
                Continue Reconciling
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Reconciliation Status</CardTitle>
            {getStatusBadge(reconciliation.status)}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Building className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">{reconciliation.accountName}</div>
                  <div className="text-sm text-muted-foreground">{reconciliation.accountNumber}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Statement: {reconciliation.statementNumber}</div>
                  <div className="text-sm text-muted-foreground">
                    {formatDate(reconciliation.statementDate)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Period</div>
                  <div className="text-sm text-muted-foreground">
                    {formatDate(reconciliation.startDate)} to {formatDate(reconciliation.endDate)}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Statement Balance</div>
                  <div className="text-lg">{formatCurrency(reconciliation.statementEndingBalance)}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className={`w-5 h-5 ${isReconciled ? 'text-green-600' : 'text-red-600'}`} />
                <div>
                  <div className="font-medium">Difference</div>
                  <div className={`text-lg ${isReconciled ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(reconciliation.difference)}
                  </div>
                </div>
              </div>

              {reconciliation.completedBy && (
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Completed By</div>
                    <div className="text-sm text-muted-foreground">{reconciliation.completedBy}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reconciliation Summary */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Financial Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">Statement Balance</div>
              <div className="text-xl font-bold">{formatCurrency(reconciliation.statementEndingBalance)}</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">Book Balance</div>
              <div className="text-xl font-bold">{formatCurrency(reconciliation.bookBalance)}</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">Reconciled Balance</div>
              <div className="text-xl font-bold">{formatCurrency(reconciliation.reconciledBalance)}</div>
            </div>
            <div className={`text-center p-4 border rounded-lg ${isReconciled ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
              <div className="text-sm text-muted-foreground">Difference</div>
              <div className={`text-xl font-bold ${isReconciled ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(reconciliation.difference)}
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{reconciliation.totalTransactions}</div>
              <div className="text-sm text-muted-foreground">Total Transactions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{reconciliation.clearedTransactions}</div>
              <div className="text-sm text-muted-foreground">Cleared Transactions</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
              <div className="text-xs text-muted-foreground mt-1">{completionPercentage}% Complete</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{reconciliation.matchedTransactions}</div>
              <div className="text-sm text-muted-foreground">Matched Transactions</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bank Adjustments */}
      {(reconciliation.bankCharges > 0 || reconciliation.bankInterest > 0) && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Bank Adjustments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reconciliation.bankCharges > 0 && (
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="text-muted-foreground">Bank Charges</span>
                  <span className="font-medium text-red-600">
                    -{formatCurrency(reconciliation.bankCharges)}
                  </span>
                </div>
              )}
              {reconciliation.bankInterest > 0 && (
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="text-muted-foreground">Bank Interest</span>
                  <span className="font-medium text-green-600">
                    +{formatCurrency(reconciliation.bankInterest)}
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Transaction Details */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Transaction Details ({reconciliation.transactions?.length || 0})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reconciliation.transactions?.map((transaction: any) => (
                  <TableRow key={transaction.id}>
                    <TableCell>{formatDate(transaction.date)}</TableCell>
                    <TableCell className="font-medium">{transaction.description}</TableCell>
                    <TableCell className="font-mono text-sm">{transaction.reference}</TableCell>
                    <TableCell>{transaction.category}</TableCell>
                    <TableCell className="text-right">
                      <span className={transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {formatCurrency(transaction.amount)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {getTransactionStatusBadge(transaction)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {(!reconciliation.transactions || reconciliation.transactions.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
              No transactions found for this reconciliation.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes and Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Notes */}
        {reconciliation.notes && (
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{reconciliation.notes}</p>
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
                  {formatDateTime(reconciliation.createdAt)}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-yellow-600 rounded-full" />
              <div>
                <div className="font-medium">Last Updated</div>
                <div className="text-sm text-muted-foreground">
                  {formatDateTime(reconciliation.updatedAt)}
                </div>
              </div>
            </div>

            {reconciliation.completedAt && (
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full" />
                <div>
                  <div className="font-medium">Completed</div>
                  <div className="text-sm text-muted-foreground">
                    {formatDateTime(reconciliation.completedAt)}
                    {reconciliation.completedBy && ` by ${reconciliation.completedBy}`}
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

export default ReconciliationDetail;