import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { ArrowLeft, Plus, Minus, Check, X, AlertCircle, CheckCircle, DollarSign, Calendar, FileText, Search, Filter } from 'lucide-react';
import { toast } from 'sonner'

interface ReconciliationFormProps {
  reconciliation?: any;
  onSave: (reconciliation: any) => void;
  onCancel: () => void;
}

const ReconciliationForm: React.FC<ReconciliationFormProps> = ({ reconciliation, onSave, onCancel }) => {
  // Mock bank accounts for selection
  const bankAccounts = [
    { id: 1, name: 'Primary Business Checking', accountNumber: '****1234', balance: 75000 },
    { id: 2, name: 'Business Savings', accountNumber: '****5678', balance: 125000 },
    { id: 3, name: 'Business Credit Card', accountNumber: '****9876', balance: -5500 }
  ];

  const [formData, setFormData] = useState({
    accountId: reconciliation?.accountId ? reconciliation.accountId.toString() : '',
    statementDate: reconciliation?.statementDate || new Date().toISOString().split('T')[0],
    statementEndingBalance: reconciliation?.statementEndingBalance || 0,
    bookBalance: reconciliation?.bookBalance || 0,
    reconciledBalance: reconciliation?.reconciledBalance || 0,
    difference: reconciliation?.difference || 0,
    status: reconciliation?.status || 'in_progress',
    notes: reconciliation?.notes || '',
    
    // Reconciliation period
    startDate: reconciliation?.startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: reconciliation?.endDate || new Date().toISOString().split('T')[0],
    
    // Statement information
    statementNumber: reconciliation?.statementNumber || '',
    bankCharges: reconciliation?.bankCharges || 0,
    bankInterest: reconciliation?.bankInterest || 0,
    
    // Reconciliation settings
    autoMatch: reconciliation?.autoMatch || true,
    matchTolerance: reconciliation?.matchTolerance || 0.01
  });

  // Mock transactions for reconciliation
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      date: '2024-03-01',
      description: 'Office Rent Payment',
      reference: 'CHK001',
      amount: -2500,
      type: 'debit',
      cleared: false,
      matched: false,
      category: 'Office Expenses'
    },
    {
      id: 2,
      date: '2024-02-29',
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
      date: '2024-02-28',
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
      date: '2024-02-27',
      description: 'Equipment Purchase',
      reference: 'CHK004',
      amount: -3500,
      type: 'debit',
      cleared: false,
      matched: false,
      category: 'Equipment'
    },
    {
      id: 5,
      date: '2024-02-26',
      description: 'Interest Income',
      reference: 'INT005',
      amount: 25.50,
      type: 'credit',
      cleared: true,
      matched: true,
      category: 'Interest'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Calculate reconciliation totals
  useEffect(() => {
    const clearedTransactions = transactions.filter(t => t.cleared);
    const reconciledBalance = clearedTransactions.reduce((sum, t) => sum + t.amount, 0);
    const selectedAccount = bankAccounts.find(acc => acc.id === parseInt(formData.accountId));
    const bookBalance = selectedAccount?.balance || 0;
    const difference = formData.statementEndingBalance - reconciledBalance;
    
    setFormData(prev => ({
      ...prev,
      reconciledBalance,
      bookBalance,
      difference
    }));
  }, [transactions, formData.accountId, formData.statementEndingBalance]);

  const handleTransactionToggle = (transactionId: number, field: 'cleared' | 'matched') => {
    setTransactions(prev => prev.map(t => 
      t.id === transactionId ? { ...t, [field]: !t[field] } : t
    ));
  };

  const handleAutoMatch = () => {
    setTransactions(prev => prev.map(t => ({
      ...t,
      matched: Math.abs(t.amount) >= formData.matchTolerance,
      cleared: Math.abs(t.amount) >= formData.matchTolerance
    })));
    toast.success('Transactions automatically matched based on tolerance');
  };

  const handleClearAll = () => {
    setTransactions(prev => prev.map(t => ({ ...t, cleared: false, matched: false })));
    toast.success('All transactions cleared');
  };

  const handleMarkAllCleared = () => {
    setTransactions(prev => prev.map(t => ({ ...t, cleared: true })));
    toast.success('All transactions marked as cleared');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.accountId) {
      toast.error('Please select a bank account');
      return;
    }

    if (!formData.statementDate) {
      toast.error('Please enter a statement date');
      return;
    }

    if (Math.abs(formData.difference) > 0.01) {
      toast.error('Reconciliation difference must be resolved before saving');
      return;
    }

    const reconciliationData = {
      id: reconciliation?.id || Date.now(),
      ...formData,
      transactions: transactions.filter(t => t.cleared),
      totalTransactions: transactions.length,
      clearedTransactions: transactions.filter(t => t.cleared).length,
      matchedTransactions: transactions.filter(t => t.matched).length,
      createdAt: reconciliation?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: Math.abs(formData.difference) <= 0.01 ? new Date().toISOString() : null
    };

    onSave(reconciliationData);
    toast.success(reconciliation ? 'Reconciliation updated successfully' : 'Reconciliation completed successfully');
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

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = 
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.reference.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (filterStatus === 'cleared') matchesFilter = t.cleared;
    else if (filterStatus === 'uncleared') matchesFilter = !t.cleared;
    else if (filterStatus === 'matched') matchesFilter = t.matched;
    else if (filterStatus === 'unmatched') matchesFilter = !t.matched;
    
    return matchesSearch && matchesFilter;
  });

  const isReconciled = Math.abs(formData.difference) <= 0.01;

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Reconciliations
        </Button>
        <h1>{reconciliation ? 'Edit Bank Reconciliation' : 'New Bank Reconciliation'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Reconciliation Header */}
        <Card>
          <CardHeader>
            <CardTitle>Reconciliation Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="accountId">Bank Account *</Label>
                <Select value={formData.accountId} onValueChange={(value) => setFormData(prev => ({ ...prev, accountId: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank account" />
                  </SelectTrigger>
                  <SelectContent>
                    {bankAccounts.map(account => (
                      <SelectItem key={account.id} value={account.id.toString()}>
                        {account.name} ({account.accountNumber})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="statementDate">Statement Date *</Label>
                <Input
                  id="statementDate"
                  type="date"
                  value={formData.statementDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, statementDate: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startDate">Period Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="endDate">Period End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="statementNumber">Statement Number</Label>
                <Input
                  id="statementNumber"
                  value={formData.statementNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, statementNumber: e.target.value }))}
                  placeholder="Enter statement number"
                />
              </div>
              <div>
                <Label htmlFor="statementEndingBalance">Statement Ending Balance *</Label>
                <Input
                  id="statementEndingBalance"
                  type="number"
                  step="0.01"
                  value={formData.statementEndingBalance}
                  onChange={(e) => setFormData(prev => ({ ...prev, statementEndingBalance: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reconciliation Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Reconciliation Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground">Statement Balance</div>
                <div className="text-lg font-bold">{formatCurrency(formData.statementEndingBalance)}</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground">Book Balance</div>
                <div className="text-lg font-bold">{formatCurrency(formData.bookBalance)}</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground">Reconciled Balance</div>
                <div className="text-lg font-bold">{formatCurrency(formData.reconciledBalance)}</div>
              </div>
              <div className={`text-center p-4 border rounded-lg ${isReconciled ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                <div className="text-sm text-muted-foreground">Difference</div>
                <div className={`text-lg font-bold flex items-center justify-center gap-2 ${isReconciled ? 'text-green-600' : 'text-red-600'}`}>
                  {isReconciled ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                  {formatCurrency(formData.difference)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transaction Matching */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Transaction Matching</CardTitle>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={handleAutoMatch}>
                  Auto Match
                </Button>
                <Button type="button" variant="outline" onClick={handleMarkAllCleared}>
                  Mark All Cleared
                </Button>
                <Button type="button" variant="outline" onClick={handleClearAll}>
                  Clear All
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Search and Filter */}
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-48">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Transactions</SelectItem>
                    <SelectItem value="cleared">Cleared</SelectItem>
                    <SelectItem value="uncleared">Uncleared</SelectItem>
                    <SelectItem value="matched">Matched</SelectItem>
                    <SelectItem value="unmatched">Unmatched</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">Cleared</TableHead>
                    <TableHead className="w-[50px]">Matched</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <Checkbox
                          checked={transaction.cleared}
                          onCheckedChange={() => handleTransactionToggle(transaction.id, 'cleared')}
                        />
                      </TableCell>
                      <TableCell>
                        <Checkbox
                          checked={transaction.matched}
                          onCheckedChange={() => handleTransactionToggle(transaction.id, 'matched')}
                        />
                      </TableCell>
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

            {filteredTransactions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No transactions found matching your criteria.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bank Adjustments */}
        <Card>
          <CardHeader>
            <CardTitle>Bank Adjustments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bankCharges">Bank Charges</Label>
                <Input
                  id="bankCharges"
                  type="number"
                  step="0.01"
                  value={formData.bankCharges}
                  onChange={(e) => setFormData(prev => ({ ...prev, bankCharges: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                />
              </div>
              <div>
                <Label htmlFor="bankInterest">Bank Interest</Label>
                <Input
                  id="bankInterest"
                  type="number"
                  step="0.01"
                  value={formData.bankInterest}
                  onChange={(e) => setFormData(prev => ({ ...prev, bankInterest: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Reconciliation Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Enter any notes or comments about this reconciliation..."
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={!isReconciled}
            className={!isReconciled ? 'opacity-50 cursor-not-allowed' : ''}
          >
            {reconciliation ? 'Update Reconciliation' : 'Complete Reconciliation'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ReconciliationForm;