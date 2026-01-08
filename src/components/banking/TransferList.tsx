import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, ArrowRight, Building, Clock, CheckCircle, XCircle, AlertCircle, Calendar, DollarSign, Repeat } from 'lucide-react';
import TransferForm from './TransferForm';
import { toast } from 'sonner'

const TransferList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [transfers, setTransfers] = useState([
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
      notes: 'Regular monthly transfer to savings account',
      createdAt: '2024-03-01T10:00:00Z',
      updatedAt: '2024-03-01T10:15:00Z',
      executedAt: '2024-03-01T10:15:00Z',
      createdBy: 'John Admin'
    },
    {
      id: 2,
      fromAccountId: 2,
      fromAccountName: 'Business Savings',
      fromAccountNumber: '****5678',
      toAccountId: 1,
      toAccountName: 'Primary Business Checking',
      toAccountNumber: '****1234',
      amount: 5000,
      transferFee: 0,
      totalAmount: 5000,
      transferDate: '2024-02-28',
      description: 'Equipment purchase funding',
      reference: 'TRF-001235',
      category: 'operational',
      transferType: 'internal',
      priority: 'high',
      scheduleType: 'immediate',
      status: 'completed',
      notes: 'Transfer for equipment purchase',
      createdAt: '2024-02-28T14:00:00Z',
      updatedAt: '2024-02-28T14:05:00Z',
      executedAt: '2024-02-28T14:05:00Z',
      createdBy: 'Sarah Manager'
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
      notes: 'Scheduled credit card payment',
      createdAt: '2024-03-10T10:00:00Z',
      updatedAt: '2024-03-10T10:00:00Z',
      executedAt: null,
      createdBy: 'Finance Team'
    },
    {
      id: 4,
      fromAccountId: 1,
      fromAccountName: 'Primary Business Checking',
      fromAccountNumber: '****1234',
      toAccountId: 5,
      toAccountName: 'Investment Account',
      toAccountNumber: '****4321',
      amount: 15000,
      transferFee: 25,
      totalAmount: 15025,
      transferDate: '2024-02-25',
      description: 'Quarterly investment contribution',
      reference: 'TRF-001237',
      category: 'investment',
      transferType: 'external',
      priority: 'normal',
      scheduleType: 'recurring',
      frequency: 'quarterly',
      status: 'completed',
      notes: 'Automated quarterly investment transfer',
      createdAt: '2024-02-25T10:00:00Z',
      updatedAt: '2024-02-25T11:30:00Z',
      executedAt: '2024-02-25T11:30:00Z',
      createdBy: 'Investment Bot'
    },
    {
      id: 5,
      fromAccountId: 2,
      fromAccountName: 'Business Savings',
      fromAccountNumber: '****5678',
      toAccountId: 4,
      toAccountName: 'Petty Cash',
      toAccountNumber: 'CASH001',
      amount: 200,
      transferFee: 0,
      totalAmount: 200,
      transferDate: '2024-02-20',
      description: 'Petty cash replenishment',
      reference: 'TRF-001238',
      category: 'operational',
      transferType: 'internal',
      priority: 'low',
      scheduleType: 'immediate',
      status: 'failed',
      notes: 'Failed due to insufficient funds verification',
      failureReason: 'Account verification failed',
      createdAt: '2024-02-20T15:00:00Z',
      updatedAt: '2024-02-20T15:30:00Z',
      executedAt: null,
      createdBy: 'Office Manager'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingTransfer, setEditingTransfer] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/transfers/new') {
      setEditingTransfer(null);
      setShowForm(true);
    } else if (path.startsWith('/transfers/edit/') && id) {
      const transferToEdit = transfers.find(transfer => transfer.id === parseInt(id));
      if (transferToEdit) {
        setEditingTransfer(transferToEdit);
        setShowForm(true);
      } else {
        toast.error('Transfer not found');
        navigate('/transfers');
      }
    } else {
      setShowForm(false);
      setEditingTransfer(null);
    }
  }, [location.pathname, id, transfers, navigate]);

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = 
      transfer.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.fromAccountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.toAccountName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || transfer.status === statusFilter;
    const matchesType = typeFilter === 'all' || transfer.transferType === typeFilter;
    const matchesPriority = priorityFilter === 'all' || transfer.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesType && matchesPriority;
  });

  const handleAddTransfer = () => {
    navigate('/transfers/new');
  };

  const handleViewTransfer = (transferId: number) => {
    navigate(`/transfers/${transferId}`);
  };

  const handleEditTransfer = (transfer: any) => {
    navigate(`/transfers/edit/${transfer.id}`);
  };

  const handleDeleteTransfer = (transferId: number) => {
    setTransfers(prev => prev.filter(transfer => transfer.id !== transferId));
    toast.success('Transfer deleted successfully');
  };

  const handleSaveTransfer = (transferData: any) => {
    if (editingTransfer) {
      setTransfers(prev => prev.map(transfer => transfer.id === transferData.id ? transferData : transfer));
    } else {
      setTransfers(prev => [...prev, transferData]);
    }
    navigate('/transfers');
  };

  const handleCancelForm = () => {
    navigate('/transfers');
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
      low: { label: 'Low', variant: 'secondary' as const , className: ''},
      normal: { label: 'Normal', variant: 'default' as const , className: ''},
      high: { label: 'High', variant: 'default' as const, className: 'bg-orange-100 text-orange-800' },
      urgent: { label: 'Urgent', variant: 'destructive' as const , className: ''}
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
      month: 'short',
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

  const handleDuplicateTransfer = (transfer: any) => {
    const duplicatedTransfer = {
      ...transfer,
      id: Date.now(),
      reference: `TRF-${Date.now().toString().slice(-6)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      executedAt: null
    };
    setTransfers(prev => [...prev, duplicatedTransfer]);
    toast.success('Transfer duplicated successfully');
  };

  const handleExportTransfer = (transfer: any) => {
    toast.success('Exporting transfer data...');
    
    setTimeout(() => {
      const transferData = `
TRANSFER RECORD
===============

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
${transfer.executedAt ? `Executed: ${formatDateTime(transfer.executedAt)}\n` : ''}${transfer.failureReason ? `Failure Reason: ${transfer.failureReason}\n` : ''}

${transfer.notes ? `Notes:
${transfer.notes}

` : ''}Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([transferData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Transfer_${transfer.reference}_${transfer.description.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Transfer data exported successfully');
    }, 1000);
  };

  const handleRetryTransfer = (transfer: any) => {
    setTransfers(prev => prev.map(t => 
      t.id === transfer.id ? { ...t, status: 'pending', updatedAt: new Date().toISOString() } : t
    ));
    toast.success('Transfer queued for retry');
  };

  const handleCancelTransfer = (transfer: any) => {
    setTransfers(prev => prev.map(t => 
      t.id === transfer.id ? { ...t, status: 'cancelled', updatedAt: new Date().toISOString() } : t
    ));
    toast.success('Transfer cancelled successfully');
  };

  if (showForm) {
    return (
      <TransferForm
        transfer={editingTransfer}
        onSave={handleSaveTransfer}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalTransferAmount = transfers.reduce((sum, transfer) => sum + transfer.totalAmount, 0);
  const completedTransfers = transfers.filter(t => t.status === 'completed');
  const pendingTransfers = transfers.filter(t => t.status === 'pending' || t.status === 'scheduled');
  const failedTransfers = transfers.filter(t => t.status === 'failed');

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Transfers</h1>
          <p className="text-muted-foreground">Manage transfers between bank accounts</p>
        </div>
        <Button onClick={handleAddTransfer}>
          <Plus className="w-4 h-4 mr-2" />
          New Transfer
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search transfers by description, reference, or account..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="internal">Internal</SelectItem>
                  <SelectItem value="external">External</SelectItem>
                  <SelectItem value="wire">Wire</SelectItem>
                  <SelectItem value="ach">ACH</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Transfer Value</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalTransferAmount)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{completedTransfers.length}</div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(completedTransfers.reduce((sum, t) => sum + t.totalAmount, 0))}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{pendingTransfers.length}</div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(pendingTransfers.reduce((sum, t) => sum + t.totalAmount, 0))}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Failed</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-red-600">{failedTransfers.length}</div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(failedTransfers.reduce((sum, t) => sum + t.totalAmount, 0))}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Transfers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Transfer List ({filteredTransfers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference</TableHead>
                  <TableHead>From → To</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransfers.map((transfer) => (
                  <TableRow key={transfer.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium font-mono text-sm">{transfer.reference}</div>
                        <div className="text-sm text-muted-foreground truncate max-w-[150px]">
                          {transfer.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="text-center">
                          <div className="text-sm font-medium">{transfer.fromAccountName}</div>
                          <div className="text-xs text-muted-foreground">{transfer.fromAccountNumber}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        <div className="text-center">
                          <div className="text-sm font-medium">{transfer.toAccountName}</div>
                          <div className="text-xs text-muted-foreground">{transfer.toAccountNumber}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div>{formatDate(transfer.transferDate)}</div>
                        {transfer.scheduleType === 'recurring' && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Repeat className="w-3 h-3" />
                            {transfer.frequency}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getTypeBadge(transfer.transferType)}
                    </TableCell>
                    <TableCell>
                      {getPriorityBadge(transfer.priority)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div>
                        <div className="font-medium">{formatCurrency(transfer.amount)}</div>
                        {transfer.transferFee > 0 && (
                          <div className="text-xs text-muted-foreground">
                            Fee: {formatCurrency(transfer.transferFee)}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(transfer.status)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewTransfer(transfer.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          {(transfer.status === 'pending' || transfer.status === 'scheduled') && (
                            <DropdownMenuItem onClick={() => handleEditTransfer(transfer)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleDuplicateTransfer(transfer)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          {transfer.status === 'failed' && (
                            <DropdownMenuItem onClick={() => handleRetryTransfer(transfer)}>
                              <AlertCircle className="mr-2 h-4 w-4" />
                              Retry
                            </DropdownMenuItem>
                          )}
                          {(transfer.status === 'pending' || transfer.status === 'scheduled') && (
                            <DropdownMenuItem onClick={() => handleCancelTransfer(transfer)}>
                              <XCircle className="mr-2 h-4 w-4" />
                              Cancel
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleExportTransfer(transfer)}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteTransfer(transfer.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredTransfers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No transfers found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' || priorityFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setTypeFilter('all');
                    setPriorityFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddTransfer} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Transfer
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TransferList;