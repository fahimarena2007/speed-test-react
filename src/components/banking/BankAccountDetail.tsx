import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { ArrowLeft, Edit, Download, Trash2, Building, CreditCard, Wallet, PiggyBank, Banknote, TrendingUp, TrendingDown, Plus, Minus, ArrowUpRight, ArrowDownLeft, DollarSign, Calendar, CheckCircle, AlertCircle, Eye, Filter, RefreshCw, FileText, BarChart3 } from 'lucide-react';
import { toast } from 'sonner'

const BankAccountDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock bank account data - in real app this would come from API/props
  const bankAccounts = [
    {
      id: 1,
      accountName: 'Primary Business Checking',
      bankName: 'First National Bank',
      accountType: 'business_checking',
      accountNumber: '****1234',
      routingNumber: '123456789',
      swiftCode: 'FNBKUS33',
      iban: '',
      currency: 'USD',
      balance: 75000,
      availableBalance: 73500,
      openingBalance: 50000,
      dateOpened: '2023-01-15',
      status: 'active',
      
      bankAddress: '123 Main Street\nNew York, NY 10001\nUnited States',
      bankPhone: '+1-800-555-0123',
      bankWebsite: 'https://www.firstnational.com',
      
      isDefault: true,
      enableOnlineBanking: true,
      enableMobileBanking: true,
      enableAutoReconciliation: true,
      requireApproval: false,
      enableApiAccess: true,
      
      creditLimit: 0,
      overdraftLimit: 5000,
      interestRate: 0.05,
      
      contactPerson: 'Jane Smith',
      contactEmail: 'jane.smith@firstnational.com',
      contactPhone: '+1-800-555-0124',
      
      description: 'Primary business checking account for daily operations',
      notes: 'Main account for payroll and vendor payments. Monitored daily.',
      
      statementDay: '1',
      statementFrequency: 'monthly',
      
      isReconciled: true,
      lastReconciledDate: '2024-02-28',
      
      plaidAccountId: 'plaid_acc_123456',
      bankConnectionId: 'bank_conn_789',
      
      recentTransactions: [
        {
          id: 1,
          date: '2024-03-01',
          description: 'Office Rent Payment',
          type: 'debit',
          amount: -2500,
          balance: 75000,
          category: 'Office Expenses',
          reference: 'CHK001',
          status: 'cleared'
        },
        {
          id: 2,
          date: '2024-02-29',
          description: 'Client Payment - ABC Corp',
          type: 'credit',
          amount: 5000,
          balance: 77500,
          category: 'Revenue',
          reference: 'DEP002',
          status: 'cleared'
        },
        {
          id: 3,
          date: '2024-02-28',
          description: 'Payroll Transfer',
          type: 'debit',
          amount: -12000,
          balance: 72500,
          category: 'Payroll',
          reference: 'ACH003',
          status: 'cleared'
        },
        {
          id: 4,
          date: '2024-02-27',
          description: 'Equipment Purchase',
          type: 'debit',
          amount: -3500,
          balance: 84500,
          category: 'Equipment',
          reference: 'CHK004',
          status: 'pending'
        },
        {
          id: 5,
          date: '2024-02-26',
          description: 'Interest Income',
          type: 'credit',
          amount: 25.50,
          balance: 88000,
          category: 'Interest',
          reference: 'INT005',
          status: 'cleared'
        }
      ],
      
      monthlyStats: {
        totalDebits: -18000,
        totalCredits: 5025.50,
        netChange: -12974.50,
        transactionCount: 45,
        averageTransaction: 288.32,
        largestDebit: -12000,
        largestCredit: 5000
      },
      
      reconciliation: {
        lastReconciled: '2024-02-28',
        nextDue: '2024-03-31',
        status: 'current',
        discrepancies: 0,
        pendingTransactions: 1,
        unreconciledAmount: 0
      },
      
      statements: [
        {
          id: 1,
          period: 'February 2024',
          startDate: '2024-02-01',
          endDate: '2024-02-29',
          startBalance: 85000,
          endBalance: 75000,
          totalDebits: -25000,
          totalCredits: 15000,
          fileUrl: '/statements/feb-2024.pdf'
        },
        {
          id: 2,
          period: 'January 2024',
          startDate: '2024-01-01',
          endDate: '2024-01-31',
          startBalance: 80000,
          endBalance: 85000,
          totalDebits: -18000,
          totalCredits: 23000,
          fileUrl: '/statements/jan-2024.pdf'
        }
      ],
      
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
      swiftCode: 'FNBKUS33',
      iban: '',
      currency: 'USD',
      balance: 125000,
      availableBalance: 125000,
      openingBalance: 100000,
      dateOpened: '2023-01-15',
      status: 'active',
      
      bankAddress: '123 Main Street\nNew York, NY 10001\nUnited States',
      bankPhone: '+1-800-555-0123',
      bankWebsite: 'https://www.firstnational.com',
      
      isDefault: false,
      enableOnlineBanking: true,
      enableMobileBanking: false,
      enableAutoReconciliation: false,
      requireApproval: true,
      enableApiAccess: false,
      
      creditLimit: 0,
      overdraftLimit: 0,
      interestRate: 2.5,
      
      contactPerson: 'Jane Smith',
      contactEmail: 'jane.smith@firstnational.com',
      contactPhone: '+1-800-555-0124',
      
      description: 'Business savings account for emergency funds and long-term savings',
      notes: 'High-yield savings account. Requires approval for withdrawals over $10,000.',
      
      statementDay: '1',
      statementFrequency: 'monthly',
      
      isReconciled: true,
      lastReconciledDate: '2024-02-28',
      
      plaidAccountId: '',
      bankConnectionId: '',
      
      recentTransactions: [
        {
          id: 1,
          date: '2024-03-01',
          description: 'Interest Payment',
          type: 'credit',
          amount: 260.42,
          balance: 125000,
          category: 'Interest Income',
          reference: 'INT001',
          status: 'cleared'
        },
        {
          id: 2,
          date: '2024-02-15',
          description: 'Transfer from Checking',
          type: 'credit',
          amount: 10000,
          balance: 124739.58,
          category: 'Transfer',
          reference: 'TRF002',
          status: 'cleared'
        }
      ],
      
      monthlyStats: {
        totalDebits: 0,
        totalCredits: 10260.42,
        netChange: 10260.42,
        transactionCount: 2,
        averageTransaction: 5130.21,
        largestDebit: 0,
        largestCredit: 10000
      },
      
      reconciliation: {
        lastReconciled: '2024-02-28',
        nextDue: '2024-03-31',
        status: 'current',
        discrepancies: 0,
        pendingTransactions: 0,
        unreconciledAmount: 0
      },
      
      statements: [
        {
          id: 1,
          period: 'February 2024',
          startDate: '2024-02-01',
          endDate: '2024-02-29',
          startBalance: 114739.58,
          endBalance: 124739.58,
          totalDebits: 0,
          totalCredits: 10000,
          fileUrl: '/statements/savings-feb-2024.pdf'
        }
      ],
      
      createdAt: '2023-01-15T10:00:00Z',
      updatedAt: '2024-03-01T09:30:00Z'
    }
  ];

  const account = bankAccounts.find(acc => acc.id === parseInt(id || ''));

  if (!account) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Bank Account Not Found</h1>
          <p className="text-muted-foreground mb-4">The bank account you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/bank-accounts')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Bank Accounts
          </Button>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getAccountTypeInfo = (type: string) => {
    const types = {
      checking: { label: 'Checking Account', icon: Wallet, color: 'blue' },
      savings: { label: 'Savings Account', icon: PiggyBank, color: 'green' },
      credit: { label: 'Credit Card', icon: CreditCard, color: 'purple' },
      business_checking: { label: 'Business Checking', icon: Building, color: 'blue' },
      business_savings: { label: 'Business Savings', icon: TrendingUp, color: 'green' },
      money_market: { label: 'Money Market', icon: Banknote, color: 'yellow' },
      cd: { label: 'Certificate of Deposit', icon: Banknote, color: 'orange' },
      loan: { label: 'Loan Account', icon: Building, color: 'red' },
      investment: { label: 'Investment Account', icon: TrendingUp, color: 'indigo' },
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

  const getTransactionStatusBadge = (status: string) => {
    const statusConfig = {
      cleared: { label: 'Cleared', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      pending: { label: 'Pending', variant: 'secondary' as const, className: '' },
      failed: { label: 'Failed', variant: 'destructive' as const, className: '' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const getBalanceHealth = () => {
    const utilizationRatio = account.accountType === 'credit' 
      ? Math.abs(account.balance) / account.creditLimit * 100
      : (account.balance / account.availableBalance) * 100;
    
    if (utilizationRatio <= 30) return { status: 'Excellent', color: 'text-green-600', progress: utilizationRatio };
    if (utilizationRatio <= 60) return { status: 'Good', color: 'text-yellow-600', progress: utilizationRatio };
    if (utilizationRatio <= 80) return { status: 'Fair', color: 'text-orange-600', progress: utilizationRatio };
    return { status: 'Poor', color: 'text-red-600', progress: utilizationRatio };
  };

  const accountTypeInfo = getAccountTypeInfo(account.accountType);
  const IconComponent = accountTypeInfo.icon;
  const balanceHealth = getBalanceHealth();

  const handleEditAccount = () => {
    navigate(`/bank-accounts/edit/${account.id}`);
  };

  const handleDeleteAccount = () => {
    toast.success('Bank account deleted successfully');
    navigate('/bank-accounts');
  };

  const handleReconcileAccount = () => {
    toast.success('Account reconciliation started');
  };

  const handleDownloadStatement = (statement: any) => {
    toast.success(`Downloading statement for ${statement.period}`);
  };

  const handleAddTransaction = () => {
    // This would normally open a transaction form or navigate to transactions
    toast.success('Transaction form would open here');
  };

  const handleTransferFunds = () => {
    // This would normally open a transfer form
    toast.success('Transfer funds form would open here');
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/bank-accounts')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Bank Accounts
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <IconComponent className="w-8 h-8 text-muted-foreground" />
              <div>
                <h1>{account.accountName}</h1>
                <p className="text-muted-foreground">{account.bankName} • {account.accountNumber}</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={handleAddTransaction}>
              <Plus className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
            <Button variant="outline" onClick={handleTransferFunds}>
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Transfer
            </Button>
            <Button variant="outline" onClick={handleReconcileAccount}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Reconcile
            </Button>
            <Button variant="outline" onClick={handleEditAccount}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" onClick={handleDeleteAccount} className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            <div className="flex gap-2">
              {getStatusBadge(account.status)}
              {account.isDefault && (
                <Badge variant="outline">Default</Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Account Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Current Balance</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(account.balance, account.currency)}
            </div>
            <p className="text-xs text-muted-foreground">
              Available: {formatCurrency(account.availableBalance, account.currency)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className={`text-2xl font-bold ${account.monthlyStats.netChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(account.monthlyStats.netChange, account.currency)}
            </div>
            <p className="text-xs text-muted-foreground">
              {account.monthlyStats.transactionCount} transactions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Account Health</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className={`text-2xl font-bold ${balanceHealth.color}`}>
              {balanceHealth.status}
            </div>
            <Progress value={balanceHealth.progress} className="h-2 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Last Reconciled</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {account.reconciliation.status === 'current' ? '✓' : '⚠️'}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatDate(account.lastReconciledDate)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="reconciliation">Reconciliation</TabsTrigger>
          <TabsTrigger value="statements">Statements</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Account Information */}
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Account Type</p>
                    <div className="flex items-center gap-2">
                      <IconComponent className="w-4 h-4" />
                      <span className="font-medium">{accountTypeInfo.label}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Currency</p>
                    <p className="font-medium">{account.currency}</p>
                  </div>
                </div>
                <Separator />
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Account Number</span>
                    <span>{account.accountNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Routing Number</span>
                    <span>{account.routingNumber}</span>
                  </div>
                  {account.swiftCode && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">SWIFT Code</span>
                      <span>{account.swiftCode}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Date Opened</span>
                    <span>{formatDate(account.dateOpened)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Opening Balance</span>
                    <span>{formatCurrency(account.openingBalance, account.currency)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bank Information */}
            <Card>
              <CardHeader>
                <CardTitle>Bank Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-lg">{account.bankName}</p>
                  <div className="whitespace-pre-line text-sm text-muted-foreground mt-1">
                    {account.bankAddress}
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  {account.bankPhone && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Phone</span>
                      <span>{account.bankPhone}</span>
                    </div>
                  )}
                  {account.bankWebsite && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Website</span>
                      <a href={account.bankWebsite} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {account.bankWebsite.replace('https://', '')}
                      </a>
                    </div>
                  )}
                  {account.contactPerson && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Contact</span>
                      <span>{account.contactPerson}</span>
                    </div>
                  )}
                  {account.contactEmail && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Email</span>
                      <span>{account.contactEmail}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Account Limits & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Limits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {account.creditLimit > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Credit Limit</span>
                    <span>{formatCurrency(account.creditLimit, account.currency)}</span>
                  </div>
                )}
                {account.overdraftLimit > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Overdraft Limit</span>
                    <span>{formatCurrency(account.overdraftLimit, account.currency)}</span>
                  </div>
                )}
                {account.interestRate > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Interest Rate</span>
                    <span>{account.interestRate}% APY</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Features & Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Online Banking</span>
                  <Badge variant={account.enableOnlineBanking ? "default" : "secondary"}>
                    {account.enableOnlineBanking ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Mobile Banking</span>
                  <Badge variant={account.enableMobileBanking ? "default" : "secondary"}>
                    {account.enableMobileBanking ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Auto Reconciliation</span>
                  <Badge variant={account.enableAutoReconciliation ? "default" : "secondary"}>
                    {account.enableAutoReconciliation ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Require Approval</span>
                  <Badge variant={account.requireApproval ? "default" : "secondary"}>
                    {account.requireApproval ? 'Yes' : 'No'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Recent Transactions</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate(`/bank-accounts/${account.id}/transactions`)}>
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {account.recentTransactions.slice(0, 5).map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>{formatDate(transaction.date)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {transaction.type === 'credit' ? (
                              <ArrowDownLeft className="w-4 h-4 text-green-600" />
                            ) : (
                              <ArrowUpRight className="w-4 h-4 text-red-600" />
                            )}
                            <div>
                              <div className="font-medium">{transaction.description}</div>
                              <div className="text-sm text-muted-foreground">{transaction.reference}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{transaction.category}</TableCell>
                        <TableCell className="text-right">
                          <span className={transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}>
                            {formatCurrency(transaction.amount, account.currency)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(transaction.balance, account.currency)}
                        </TableCell>
                        <TableCell>
                          {getTransactionStatusBadge(transaction.status)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>All Transactions</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Reference</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {account.recentTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>{formatDate(transaction.date)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {transaction.type === 'credit' ? (
                              <ArrowDownLeft className="w-4 h-4 text-green-600" />
                            ) : (
                              <ArrowUpRight className="w-4 h-4 text-red-600" />
                            )}
                            <span className="font-medium">{transaction.description}</span>
                          </div>
                        </TableCell>
                        <TableCell>{transaction.category}</TableCell>
                        <TableCell className="font-mono text-sm">{transaction.reference}</TableCell>
                        <TableCell className="text-right">
                          <span className={transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}>
                            {formatCurrency(transaction.amount, account.currency)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(transaction.balance, account.currency)}
                        </TableCell>
                        <TableCell>
                          {getTransactionStatusBadge(transaction.status)}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reconciliation" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Reconciliation Status</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-lg font-medium">Current</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Last Reconciled</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-lg font-medium">
                  {formatDate(account.reconciliation.lastReconciled)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Next Due</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-lg font-medium">
                  {formatDate(account.reconciliation.nextDue)}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Reconciliation Summary</CardTitle>
                <Button onClick={handleReconcileAccount}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Start Reconciliation
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pending Transactions</span>
                    <span className="font-medium">{account.reconciliation.pendingTransactions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Discrepancies</span>
                    <span className="font-medium">{account.reconciliation.discrepancies}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Unreconciled Amount</span>
                    <span className="font-medium">
                      {formatCurrency(account.reconciliation.unreconciledAmount, account.currency)}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Statement Balance</span>
                    <span className="font-medium">{formatCurrency(account.balance, account.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Book Balance</span>
                    <span className="font-medium">{formatCurrency(account.balance, account.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Difference</span>
                    <span className="font-medium text-green-600">$0.00</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="statements" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Account Statements</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {account.statements.map((statement) => (
                  <div key={statement.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <FileText className="w-8 h-8 text-muted-foreground" />
                      <div>
                        <h4 className="font-medium">{statement.period}</h4>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(statement.startDate)} - {formatDate(statement.endDate)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Start</p>
                          <p className="font-medium">{formatCurrency(statement.startBalance, account.currency)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">End</p>
                          <p className="font-medium">{formatCurrency(statement.endBalance, account.currency)}</p>
                        </div>
                        <div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownloadStatement(statement)}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Default Account</h4>
                    <p className="text-sm text-muted-foreground">Use this as the default account for transactions</p>
                  </div>
                  <Badge variant={account.isDefault ? "default" : "secondary"}>
                    {account.isDefault ? 'Default' : 'Not Default'}
                  </Badge>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <h4 className="font-medium">Banking Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex justify-between">
                      <span className="text-sm">Online Banking</span>
                      <Badge variant={account.enableOnlineBanking ? "default" : "secondary"}>
                        {account.enableOnlineBanking ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Mobile Banking</span>
                      <Badge variant={account.enableMobileBanking ? "default" : "secondary"}>
                        {account.enableMobileBanking ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Auto Reconciliation</span>
                      <Badge variant={account.enableAutoReconciliation ? "default" : "secondary"}>
                        {account.enableAutoReconciliation ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">API Access</span>
                      <Badge variant={account.enableApiAccess ? "default" : "secondary"}>
                        {account.enableApiAccess ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <h4 className="font-medium">Statement Settings</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex justify-between">
                      <span className="text-sm">Frequency</span>
                      <span className="capitalize">{account.statementFrequency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Statement Day</span>
                      <span>{account.statementDay}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <Button variant="outline" onClick={handleEditAccount}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Account Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          {account.description && (
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{account.description}</p>
              </CardContent>
            </Card>
          )}

          {account.notes && (
            <Card>
              <CardHeader>
                <CardTitle>Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-line">{account.notes}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default BankAccountDetail;