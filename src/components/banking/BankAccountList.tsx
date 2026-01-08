import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, Building, CreditCard, Wallet, PiggyBank, Banknote, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, RefreshCw, DollarSign, AlertCircle, CheckCircle, Link } from 'lucide-react';
import BankAccountForm from './BankAccountForm';
import { toast } from 'sonner'

const BankAccountList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [bankAccounts, setBankAccounts] = useState([
    {
      id: 1,
      accountName: 'Primary Business Checking',
      bankName: 'First National Bank',
      accountType: 'business_checking',
      accountNumber: '****1234',
      routingNumber: '123456789',
      currency: 'USD',
      balance: 75000,
      availableBalance: 73500,
      openingBalance: 50000,
      dateOpened: '2023-01-15',
      status: 'active',
      isDefault: true,
      enableOnlineBanking: true,
      enableAutoReconciliation: true,
      lastReconciledDate: '2024-02-28',
      monthlyChange: -2500,
      transactionCount: 45,
      createdAt: '2023-01-15T10:00:00Z',
      updatedAt: '2024-03-01T09:30:00Z'
    },
    {
      id: 2,
      accountName: 'Business Savings',
      bankName: 'First National Bank',
      accountType: 'business_savings',
      accountNumber: '****5678',
      routingNumber: '123456789',
      currency: 'USD',
      balance: 125000,
      availableBalance: 125000,
      openingBalance: 100000,
      dateOpened: '2023-01-15',
      status: 'active',
      isDefault: false,
      enableOnlineBanking: true,
      enableAutoReconciliation: false,
      lastReconciledDate: '2024-02-28',
      monthlyChange: 10260.42,
      transactionCount: 2,
      createdAt: '2023-01-15T10:00:00Z',
      updatedAt: '2024-03-01T09:30:00Z'
    },
    {
      id: 3,
      accountName: 'Business Credit Card',
      bankName: 'Metro Business Bank',
      accountType: 'credit',
      accountNumber: '****9876',
      routingNumber: '',
      currency: 'USD',
      balance: -5500,
      availableBalance: 9500,
      creditLimit: 15000,
      openingBalance: 0,
      dateOpened: '2023-03-01',
      status: 'active',
      isDefault: false,
      enableOnlineBanking: true,
      enableAutoReconciliation: true,
      lastReconciledDate: '2024-02-25',
      monthlyChange: -1200,
      transactionCount: 28,
      createdAt: '2023-03-01T10:00:00Z',
      updatedAt: '2024-02-28T15:45:00Z'
    },
    {
      id: 4,
      accountName: 'Petty Cash',
      bankName: 'Internal',
      accountType: 'petty_cash',
      accountNumber: 'CASH001',
      routingNumber: '',
      currency: 'USD',
      balance: 500,
      availableBalance: 500,
      openingBalance: 1000,
      dateOpened: '2023-01-01',
      status: 'active',
      isDefault: false,
      enableOnlineBanking: false,
      enableAutoReconciliation: false,
      lastReconciledDate: '2024-02-01',
      monthlyChange: -50,
      transactionCount: 12,
      createdAt: '2023-01-01T10:00:00Z',
      updatedAt: '2024-02-15T11:20:00Z'
    },
    {
      id: 5,
      accountName: 'Investment Account',
      bankName: 'Investment Partners',
      accountType: 'investment',
      accountNumber: '****4321',
      routingNumber: '987654321',
      currency: 'USD',
      balance: 85000,
      availableBalance: 85000,
      openingBalance: 75000,
      dateOpened: '2023-06-01',
      status: 'active',
      isDefault: false,
      enableOnlineBanking: true,
      enableAutoReconciliation: false,
      lastReconciledDate: '2024-01-31',
      monthlyChange: 2500,
      transactionCount: 8,
      createdAt: '2023-06-01T10:00:00Z',
      updatedAt: '2024-02-20T14:30:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bankFilter, setBankFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingAccount, setEditingAccount] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/bank-accounts/new') {
      setEditingAccount(null);
      setShowForm(true);
    } else if (path.startsWith('/bank-accounts/edit/') && id) {
      const accountToEdit = bankAccounts.find(acc => acc.id === parseInt(id));
      if (accountToEdit) {
        setEditingAccount(accountToEdit);
        setShowForm(true);
      } else {
        toast.error('Bank account not found');
        navigate('/bank-accounts');
      }
    } else {
      setShowForm(false);
      setEditingAccount(null);
    }
  }, [location.pathname, id, bankAccounts, navigate]);

  const filteredAccounts = bankAccounts.filter(account => {
    const matchesSearch = 
      account.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.accountNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || account.accountType === typeFilter;
    const matchesStatus = statusFilter === 'all' || account.status === statusFilter;
    const matchesBank = bankFilter === 'all' || account.bankName === bankFilter;
    
    return matchesSearch && matchesType && matchesStatus && matchesBank;
  });

  const handleAddAccount = () => {
    navigate('/bank-accounts/new');
  };

  const handleViewAccount = (accountId: number) => {
    navigate(`/bank-accounts/${accountId}`);
  };

  const handleEditAccount = (account: any) => {
    navigate(`/bank-accounts/edit/${account.id}`);
  };

  const handleDeleteAccount = (accountId: number) => {
    setBankAccounts(prev => prev.filter(acc => acc.id !== accountId));
    toast.success('Bank account deleted successfully');
  };

  const handleSaveAccount = (accountData: any) => {
    if (editingAccount) {
      setBankAccounts(prev => prev.map(acc => acc.id === accountData.id ? accountData : acc));
    } else {
      setBankAccounts(prev => [...prev, accountData]);
    }
    navigate('/bank-accounts');
  };

  const handleCancelForm = () => {
    navigate('/bank-accounts');
  };

  const getAccountTypeInfo = (type: string) => {
    const types = {
      checking: { label: 'Checking', icon: Wallet, color: 'blue' },
      savings: { label: 'Savings', icon: PiggyBank, color: 'green' },
      credit: { label: 'Credit Card', icon: CreditCard, color: 'purple' },
      business_checking: { label: 'Business Checking', icon: Building, color: 'blue' },
      business_savings: { label: 'Business Savings', icon: TrendingUp, color: 'green' },
      money_market: { label: 'Money Market', icon: Banknote, color: 'yellow' },
      cd: { label: 'Certificate of Deposit', icon: Banknote, color: 'orange' },
      loan: { label: 'Loan Account', icon: Building, color: 'red' },
      investment: { label: 'Investment', icon: TrendingUp, color: 'indigo' },
      petty_cash: { label: 'Petty Cash', icon: Wallet, color: 'gray' },
      other: { label: 'Other', icon: Building, color: 'gray' }
    };
    return types[type as keyof typeof types] || types.other;
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Active', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      inactive: { label: 'Inactive', variant: 'secondary' as const, className: '' },
      closed: { label: 'Closed', variant: 'destructive' as const, className: '' },
      frozen: { label: 'Frozen', variant: 'destructive' as const, className: '' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleDuplicateAccount = (account: any) => {
    const duplicatedAccount = {
      ...account,
      id: Date.now(),
      accountName: `${account.accountName} (Copy)`,
      accountNumber: `****${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      isDefault: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setBankAccounts(prev => [...prev, duplicatedAccount]);
    toast.success('Bank account duplicated successfully');
  };

  const handleExportAccount = (account: any) => {
    toast.success('Exporting account data...');
    
    setTimeout(() => {
      const accountData = `
BANK ACCOUNT EXPORT
==================

Account Information:
Name: ${account.accountName}
Bank: ${account.bankName}
Type: ${getAccountTypeInfo(account.accountType).label}
Account Number: ${account.accountNumber}
${account.routingNumber ? `Routing Number: ${account.routingNumber}\n` : ''}Status: ${account.status.toUpperCase()}
Currency: ${account.currency}

Balance Information:
Current Balance: ${formatCurrency(account.balance, account.currency)}
Available Balance: ${formatCurrency(account.availableBalance, account.currency)}
Opening Balance: ${formatCurrency(account.openingBalance, account.currency)}
Monthly Change: ${formatCurrency(account.monthlyChange, account.currency)}

Account Details:
Date Opened: ${formatDate(account.dateOpened)}
Last Reconciled: ${formatDate(account.lastReconciledDate)}
Transaction Count (This Month): ${account.transactionCount}
Default Account: ${account.isDefault ? 'Yes' : 'No'}
Online Banking: ${account.enableOnlineBanking ? 'Enabled' : 'Disabled'}
Auto Reconciliation: ${account.enableAutoReconciliation ? 'Enabled' : 'Disabled'}

Export Date: ${new Date().toLocaleDateString()}
      `.trim();

      const blob = new Blob([accountData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${account.accountName.replace(/\s+/g, '_')}_account_export.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Account data exported successfully');
    }, 1000);
  };

  const handleReconcileAccount = (account: any) => {
    toast.success(`Starting reconciliation for ${account.accountName}`);
  };

  const handleConnectAccount = () => {
    toast.success('Bank connection feature would open here');
  };

  const handleSetDefault = (accountId: number) => {
    setBankAccounts(prev => prev.map(acc => ({
      ...acc,
      isDefault: acc.id === accountId
    })));
    toast.success('Default account updated');
  };

  if (showForm) {
    return (
      <BankAccountForm
        account={editingAccount}
        onSave={handleSaveAccount}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalBalance = bankAccounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalAvailable = bankAccounts.reduce((sum, acc) => sum + acc.availableBalance, 0);
  const activeAccounts = bankAccounts.filter(acc => acc.status === 'active');
  const needsReconciliation = bankAccounts.filter(acc => {
    const lastReconciled = new Date(acc.lastReconciledDate);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return lastReconciled < thirtyDaysAgo;
  });

  // Get unique banks and account types for filters
  const uniqueBanks = [...new Set(bankAccounts.map(acc => acc.bankName))];
  const uniqueAccountTypes = [...new Set(bankAccounts.map(acc => acc.accountType))];

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Bank Accounts</h1>
          <p className="text-muted-foreground">Manage your bank accounts and track balances</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleConnectAccount}>
            <Link className="w-4 h-4 mr-2" />
            Connect Bank
          </Button>
          <Button onClick={handleAddAccount}>
            <Plus className="w-4 h-4 mr-2" />
            Add Account
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search accounts by name, bank, or account number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {uniqueAccountTypes.map(type => {
                    const typeInfo = getAccountTypeInfo(type);
                    return (
                      <SelectItem key={type} value={type}>
                        {typeInfo.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                  <SelectItem value="frozen">Frozen</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={bankFilter} onValueChange={setBankFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by bank" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Banks</SelectItem>
                  {uniqueBanks.map(bank => (
                    <SelectItem key={bank} value={bank}>
                      {bank}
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalBalance)}
            </div>
            <p className="text-xs text-muted-foreground">
              Available: {formatCurrency(totalAvailable)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Accounts</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{activeAccounts.length}</div>
            <p className="text-xs text-muted-foreground">
              of {bankAccounts.length} total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Needs Reconciliation</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{needsReconciliation.length}</div>
            <p className="text-xs text-muted-foreground">
              accounts overdue
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Change</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className={`text-2xl font-bold ${bankAccounts.reduce((sum, acc) => sum + acc.monthlyChange, 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(bankAccounts.reduce((sum, acc) => sum + acc.monthlyChange, 0))}
            </div>
            <p className="text-xs text-muted-foreground">
              this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Accounts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bank Account List ({filteredAccounts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Bank</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead className="text-right">Available</TableHead>
                  <TableHead className="text-right">Monthly Change</TableHead>
                  <TableHead>Last Reconciled</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAccounts.map((account) => {
                  const typeInfo = getAccountTypeInfo(account.accountType);
                  const IconComponent = typeInfo.icon;
                  const isOverdue = new Date(account.lastReconciledDate) < new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
                  
                  return (
                    <TableRow key={account.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <IconComponent className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{account.accountName}</span>
                              {account.isDefault && (
                                <Badge variant="outline" className="text-xs">Default</Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {account.accountNumber}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {typeInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <span>{account.bankName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(account.status)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className={`font-medium ${account.balance < 0 ? 'text-red-600' : ''}`}>
                          {formatCurrency(account.balance, account.currency)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(account.availableBalance, account.currency)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className={`flex items-center justify-end gap-1 ${account.monthlyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {account.monthlyChange >= 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {formatCurrency(Math.abs(account.monthlyChange), account.currency)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className={`flex items-center gap-1 ${isOverdue ? 'text-yellow-600' : ''}`}>
                          {isOverdue ? (
                            <AlertCircle className="w-4 h-4" />
                          ) : (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          )}
                          <span className="text-sm">
                            {formatDate(account.lastReconciledDate)}
                          </span>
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
                            <DropdownMenuItem onClick={() => handleViewAccount(account.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditAccount(account)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            {!account.isDefault && (
                              <DropdownMenuItem onClick={() => handleSetDefault(account.id)}>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Set as Default
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handleReconcileAccount(account)}>
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Reconcile
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDuplicateAccount(account)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleExportAccount(account)}>
                              <Download className="mr-2 h-4 w-4" />
                              Export
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDeleteAccount(account.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          
          {filteredAccounts.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No bank accounts found matching your criteria.</p>
              {searchTerm || typeFilter !== 'all' || statusFilter !== 'all' || bankFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setTypeFilter('all'); 
                    setStatusFilter('all');
                    setBankFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <div className="space-y-2 mt-4">
                  <Button onClick={handleAddAccount}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Bank Account
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    or{' '}
                    <Button variant="link" onClick={handleConnectAccount} className="p-0 h-auto">
                      connect an existing account
                    </Button>
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BankAccountList;