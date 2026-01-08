import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, RefreshCw, Building, CheckCircle, AlertCircle, Clock, Calendar, DollarSign, FileText } from 'lucide-react';
import ReconciliationForm from './ReconciliationForm';
import { toast } from 'sonner';

const ReconciliationList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [reconciliations, setReconciliations] = useState([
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
      completedBy: 'John Admin'
    },
    {
      id: 2,
      accountId: 2,
      accountName: 'Business Savings',
      accountNumber: '****5678',
      statementDate: '2024-02-28',
      startDate: '2024-02-01',
      endDate: '2024-02-28',
      statementNumber: 'STMT-SAV-202402',
      statementEndingBalance: 125000,
      bookBalance: 125000,
      reconciledBalance: 125000,
      difference: 0,
      status: 'completed',
      totalTransactions: 8,
      clearedTransactions: 8,
      matchedTransactions: 8,
      bankCharges: 0,
      bankInterest: 260.42,
      notes: 'Savings account reconciliation. Interest payment received.',
      createdAt: '2024-02-28T10:00:00Z',
      updatedAt: '2024-02-28T14:45:00Z',
      completedAt: '2024-02-28T14:45:00Z',
      completedBy: 'Sarah Manager'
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
      completedBy: null
    },
    {
      id: 4,
      accountId: 3,
      accountName: 'Business Credit Card',
      accountNumber: '****9876',
      statementDate: '2024-02-25',
      startDate: '2024-01-26',
      endDate: '2024-02-25',
      statementNumber: 'CC-STMT-202402',
      statementEndingBalance: -5500,
      bookBalance: -5800,
      reconciledBalance: -5500,
      difference: 0,
      status: 'completed',
      totalTransactions: 28,
      clearedTransactions: 28,
      matchedTransactions: 26,
      bankCharges: 0,
      bankInterest: 0,
      notes: 'Credit card reconciliation completed. Monthly statement balanced.',
      createdAt: '2024-02-25T10:00:00Z',
      updatedAt: '2024-02-25T17:15:00Z',
      completedAt: '2024-02-25T17:15:00Z',
      completedBy: 'Finance Team'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [accountFilter, setAccountFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingReconciliation, setEditingReconciliation] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/reconciliations/new') {
      setEditingReconciliation(null);
      setShowForm(true);
    } else if (path.startsWith('/reconciliations/edit/') && id) {
      const reconToEdit = reconciliations.find(recon => recon.id === parseInt(id));
      if (reconToEdit) {
        setEditingReconciliation(reconToEdit);
        setShowForm(true);
      } else {
        toast.error('Reconciliation not found');
        navigate('/reconciliations');
      }
    } else {
      setShowForm(false);
      setEditingReconciliation(null);
    }
  }, [location.pathname, id, reconciliations, navigate]);

  const filteredReconciliations = reconciliations.filter(recon => {
    const matchesSearch = 
      recon.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recon.statementNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recon.accountNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || recon.status === statusFilter;
    const matchesAccount = accountFilter === 'all' || recon.accountId.toString() === accountFilter;
    
    return matchesSearch && matchesStatus && matchesAccount;
  });

  const handleAddReconciliation = () => {
    navigate('/reconciliations/new');
  };

  const handleViewReconciliation = (reconId: number) => {
    navigate(`/reconciliations/${reconId}`);
  };

  const handleEditReconciliation = (recon: any) => {
    navigate(`/reconciliations/edit/${recon.id}`);
  };

  const handleDeleteReconciliation = (reconId: number) => {
    setReconciliations(prev => prev.filter(recon => recon.id !== reconId));
    toast.success('Reconciliation deleted successfully');
  };

  const handleSaveReconciliation = (reconData: any) => {
    if (editingReconciliation) {
      setReconciliations(prev => prev.map(recon => recon.id === reconData.id ? reconData : recon));
    } else {
      setReconciliations(prev => [...prev, reconData]);
    }
    navigate('/reconciliations');
  };

  const handleCancelForm = () => {
    navigate('/reconciliations');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { label: 'Completed', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      in_progress: { label: 'In Progress', variant: 'secondary' as const, icon: Clock , className: ''},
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

  const handleDuplicateReconciliation = (recon: any) => {
    const duplicatedRecon = {
      ...recon,
      id: Date.now(),
      statementNumber: `${recon.statementNumber}-COPY`,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: null,
      completedBy: null
    };
    setReconciliations(prev => [...prev, duplicatedRecon]);
    toast.success('Reconciliation duplicated successfully');
  };

  const handleExportReconciliation = (recon: any) => {
    toast.success('Exporting reconciliation data...');
    
    setTimeout(() => {
      const reconData = `
BANK RECONCILIATION REPORT
=========================

Account Information:
Account: ${recon.accountName}
Account Number: ${recon.accountNumber}
Statement Number: ${recon.statementNumber}
Statement Date: ${formatDate(recon.statementDate)}
Period: ${formatDate(recon.startDate)} to ${formatDate(recon.endDate)}

Reconciliation Summary:
Statement Ending Balance: ${formatCurrency(recon.statementEndingBalance)}
Book Balance: ${formatCurrency(recon.bookBalance)}
Reconciled Balance: ${formatCurrency(recon.reconciledBalance)}
Difference: ${formatCurrency(recon.difference)}
Status: ${recon.status.toUpperCase()}

Transaction Summary:
Total Transactions: ${recon.totalTransactions}
Cleared Transactions: ${recon.clearedTransactions}
Matched Transactions: ${recon.matchedTransactions}
Uncleared Transactions: ${recon.totalTransactions - recon.clearedTransactions}

Bank Adjustments:
Bank Charges: ${formatCurrency(recon.bankCharges)}
Bank Interest: ${formatCurrency(recon.bankInterest)}

${recon.notes ? `Notes:
${recon.notes}

` : ''}Reconciliation Details:
Created: ${new Date(recon.createdAt).toLocaleDateString()} at ${new Date(recon.createdAt).toLocaleTimeString()}
Last Updated: ${new Date(recon.updatedAt).toLocaleDateString()} at ${new Date(recon.updatedAt).toLocaleTimeString()}
${recon.completedAt ? `Completed: ${new Date(recon.completedAt).toLocaleDateString()} at ${new Date(recon.completedAt).toLocaleTimeString()}` : ''}
${recon.completedBy ? `Completed By: ${recon.completedBy}` : ''}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([reconData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Reconciliation_${recon.statementNumber}_${recon.accountName.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Reconciliation data exported successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <ReconciliationForm
        reconciliation={editingReconciliation}
        onSave={handleSaveReconciliation}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalReconciliations = reconciliations.length;
  const completedReconciliations = reconciliations.filter(r => r.status === 'completed').length;
  const pendingReconciliations = reconciliations.filter(r => r.status === 'in_progress' || r.status === 'pending').length;
  const totalDifferences = reconciliations.reduce((sum, r) => sum + Math.abs(r.difference), 0);

  // Get unique accounts for filter
  const uniqueAccounts = reconciliations.reduce((unique: any[], recon) => {
    if (!unique.find(acc => acc.id === recon.accountId)) {
      unique.push({ id: recon.accountId, name: recon.accountName });
    }
    return unique;
  }, []);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Bank Reconciliations</h1>
          <p className="text-muted-foreground">Reconcile bank statements with recorded transactions</p>
        </div>
        <Button onClick={handleAddReconciliation}>
          <Plus className="w-4 h-4 mr-2" />
          New Reconciliation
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
                  placeholder="Search reconciliations by account, statement number..."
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
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={accountFilter} onValueChange={setAccountFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by account" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Accounts</SelectItem>
                  {uniqueAccounts.map(account => (
                    <SelectItem key={account.id} value={account.id.toString()}>
                      {account.name}
                    </SelectItem>
                  ))}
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Reconciliations</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalReconciliations}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{completedReconciliations}</div>
            <p className="text-xs text-muted-foreground">
              {totalReconciliations > 0 ? Math.round((completedReconciliations / totalReconciliations) * 100) : 0}% complete
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{pendingReconciliations}</div>
            <p className="text-xs text-muted-foreground">
              require attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Differences</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(totalDifferences)}
            </div>
            <p className="text-xs text-muted-foreground">
              unresolved
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Reconciliations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Reconciliation List ({filteredReconciliations.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account</TableHead>
                  <TableHead>Statement Date</TableHead>
                  <TableHead>Statement #</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Statement Balance</TableHead>
                  <TableHead className="text-right">Book Balance</TableHead>
                  <TableHead className="text-right">Difference</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReconciliations.map((recon) => (
                  <TableRow key={recon.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{recon.accountName}</div>
                          <div className="text-sm text-muted-foreground">{recon.accountNumber}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(recon.statementDate)}</TableCell>
                    <TableCell className="font-mono text-sm">{recon.statementNumber}</TableCell>
                    <TableCell>
                      {getStatusBadge(recon.status)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(recon.statementEndingBalance)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(recon.bookBalance)}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={Math.abs(recon.difference) > 0.01 ? 'text-red-600 font-medium' : 'text-green-600'}>
                        {formatCurrency(recon.difference)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="text-sm">
                          {recon.clearedTransactions}/{recon.totalTransactions}
                        </div>
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(recon.clearedTransactions / recon.totalTransactions) * 100}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewReconciliation(recon.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditReconciliation(recon)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicateReconciliation(recon)}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleExportReconciliation(recon)}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteReconciliation(recon.id)}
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
          
          {filteredReconciliations.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No reconciliations found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || accountFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setAccountFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddReconciliation} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Start Your First Reconciliation
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ReconciliationList;