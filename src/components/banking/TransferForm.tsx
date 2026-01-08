import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { ArrowLeft, ArrowRight, Building, CreditCard, Wallet, PiggyBank, AlertCircle, CheckCircle, Calendar, DollarSign } from 'lucide-react';
import { toast } from 'sonner'

interface TransferFormProps {
  transfer?: any;
  onSave: (transfer: any) => void;
  onCancel: () => void;
}

const TransferForm: React.FC<TransferFormProps> = ({ transfer, onSave, onCancel }) => {
  // Mock bank accounts for transfer
  const bankAccounts = [
    { 
      id: 1, 
      name: 'Primary Business Checking', 
      accountNumber: '****1234', 
      balance: 75000, 
      currency: 'USD',
      type: 'business_checking',
      isActive: true
    },
    { 
      id: 2, 
      name: 'Business Savings', 
      accountNumber: '****5678', 
      balance: 125000, 
      currency: 'USD',
      type: 'business_savings',
      isActive: true
    },
    { 
      id: 3, 
      name: 'Business Credit Card', 
      accountNumber: '****9876', 
      balance: -5500, 
      availableCredit: 9500,
      currency: 'USD',
      type: 'credit',
      isActive: true
    },
    { 
      id: 4, 
      name: 'Petty Cash', 
      accountNumber: 'CASH001', 
      balance: 500, 
      currency: 'USD',
      type: 'petty_cash',
      isActive: true
    },
    { 
      id: 5, 
      name: 'Investment Account', 
      accountNumber: '****4321', 
      balance: 85000, 
      currency: 'USD',
      type: 'investment',
      isActive: true
    }
  ];

  const [formData, setFormData] = useState({
    fromAccountId: transfer?.fromAccountId ? transfer.fromAccountId.toString() : '',
    toAccountId: transfer?.toAccountId ? transfer.toAccountId.toString() : '',
    amount: transfer?.amount || 0,
    transferDate: transfer?.transferDate || new Date().toISOString().split('T')[0],
    description: transfer?.description || '',
    reference: transfer?.reference || `TRF-${Date.now().toString().slice(-6)}`,
    category: transfer?.category || 'transfer',
    notes: transfer?.notes || '',
    
    // Transfer settings
    transferType: transfer?.transferType || 'internal',
    priority: transfer?.priority || 'normal',
    scheduleType: transfer?.scheduleType || 'immediate',
    
    // For scheduled transfers
    scheduledDate: transfer?.scheduledDate || '',
    frequency: transfer?.frequency || 'once',
    endDate: transfer?.endDate || '',
    
    // Fees and charges
    transferFee: transfer?.transferFee || 0,
    exchangeRate: transfer?.exchangeRate || 1,
    
    // Status and approval
    status: transfer?.status || 'pending',
    requiresApproval: transfer?.requiresApproval || false,
    approvedBy: transfer?.approvedBy || '',
    
    // Additional details
    purposeCode: transfer?.purposeCode || '',
    beneficiaryInfo: transfer?.beneficiaryInfo || ''
  });

  const [fromAccount, setFromAccount] = useState<any>(null);
  const [toAccount, setToAccount] = useState<any>(null);
  const [transferValidation, setTransferValidation] = useState<any>({});

  // Update account details when selection changes
  useEffect(() => {
    const fromAcc = bankAccounts.find(acc => acc.id === parseInt(formData.fromAccountId));
    const toAcc = bankAccounts.find(acc => acc.id === parseInt(formData.toAccountId));
    setFromAccount(fromAcc);
    setToAccount(toAcc);
  }, [formData.fromAccountId, formData.toAccountId]);

  // Validate transfer
  useEffect(() => {
    const validation: any = {};
    
    if (fromAccount && formData.amount > 0) {
      if (fromAccount.type === 'credit') {
        const availableCredit = fromAccount.availableCredit || 0;
        if (formData.amount > availableCredit) {
          validation.amount = 'Transfer amount exceeds available credit limit';
        }
      } else {
        if (formData.amount > fromAccount.balance) {
          validation.amount = 'Transfer amount exceeds available balance';
        }
      }
    }
    
    if (formData.fromAccountId === formData.toAccountId) {
      validation.accounts = 'Cannot transfer to the same account';
    }
    
    if (fromAccount && toAccount && fromAccount.currency !== toAccount.currency) {
      validation.currency = 'Cross-currency transfers require exchange rate';
    }
    
    setTransferValidation(validation);
  }, [fromAccount, toAccount, formData.amount, formData.fromAccountId, formData.toAccountId]);

  const getAccountTypeInfo = (type: string) => {
    const types = {
      checking: { label: 'Checking', icon: Wallet },
      savings: { label: 'Savings', icon: PiggyBank },
      credit: { label: 'Credit Card', icon: CreditCard },
      business_checking: { label: 'Business Checking', icon: Building },
      business_savings: { label: 'Business Savings', icon: Building },
      petty_cash: { label: 'Petty Cash', icon: Wallet },
      investment: { label: 'Investment', icon: Building }
    };
    return types[type as keyof typeof types] || types.checking;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fromAccountId) {
      toast.error('Please select a source account');
      return;
    }

    if (!formData.toAccountId) {
      toast.error('Please select a destination account');
      return;
    }

    if (formData.amount <= 0) {
      toast.error('Please enter a valid transfer amount');
      return;
    }

    if (Object.keys(transferValidation).length > 0) {
      toast.error('Please resolve validation errors before proceeding');
      return;
    }

    const transferData = {
      id: transfer?.id || Date.now(),
      ...formData,
      fromAccountName: fromAccount?.name,
      toAccountName: toAccount?.name,
      totalAmount: formData.amount + formData.transferFee,
      createdAt: transfer?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      executedAt: formData.scheduleType === 'immediate' ? new Date().toISOString() : null
    };

    onSave(transferData);
    toast.success(transfer ? 'Transfer updated successfully' : 'Transfer created successfully');
  };

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  const renderAccountOption = (account: any) => {
    const typeInfo = getAccountTypeInfo(account.type);
    const IconComponent = typeInfo.icon;
    
    return (
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <IconComponent className="w-4 h-4" />
          <div>
            <div className="font-medium">{account.name}</div>
            <div className="text-sm text-muted-foreground">{account.accountNumber}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-medium">{formatCurrency(account.balance, account.currency)}</div>
          {account.type === 'credit' && account.availableCredit && (
            <div className="text-xs text-muted-foreground">
              Available: {formatCurrency(account.availableCredit, account.currency)}
            </div>
          )}
        </div>
      </div>
    );
  };

  const hasValidationErrors = Object.keys(transferValidation).length > 0;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Transfers
        </Button>
        <h1>{transfer ? 'Edit Transfer' : 'New Transfer'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Transfer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Transfer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* From Account */}
              <div>
                <Label htmlFor="fromAccountId">From Account *</Label>
                <Select value={formData.fromAccountId} onValueChange={(value) => setFormData(prev => ({ ...prev, fromAccountId: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select source account" />
                  </SelectTrigger>
                  <SelectContent>
                    {bankAccounts.filter(acc => acc.id.toString() !== formData.toAccountId).map(account => (
                      <SelectItem key={account.id} value={account.id.toString()}>
                        {renderAccountOption(account)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fromAccount && (
                  <div className="mt-2 p-3 bg-muted rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Available Balance:</span>
                      <span className="font-medium">
                        {fromAccount.type === 'credit' 
                          ? formatCurrency(fromAccount.availableCredit || 0, fromAccount.currency)
                          : formatCurrency(fromAccount.balance, fromAccount.currency)
                        }
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* To Account */}
              <div>
                <Label htmlFor="toAccountId">To Account *</Label>
                <Select value={formData.toAccountId} onValueChange={(value) => setFormData(prev => ({ ...prev, toAccountId: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select destination account" />
                  </SelectTrigger>
                  <SelectContent>
                    {bankAccounts.filter(acc => acc.id.toString() !== formData.fromAccountId).map(account => (
                      <SelectItem key={account.id} value={account.id.toString()}>
                        {renderAccountOption(account)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {toAccount && (
                  <div className="mt-2 p-3 bg-muted rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Current Balance:</span>
                      <span className="font-medium">{formatCurrency(toAccount.balance, toAccount.currency)}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Transfer Preview */}
            {fromAccount && toAccount && (
              <div className="mt-4 p-4 border rounded-lg bg-blue-50">
                <div className="flex items-center justify-center gap-4">
                  <div className="text-center">
                    <div className="font-medium">{fromAccount.name}</div>
                    <div className="text-sm text-muted-foreground">{fromAccount.accountNumber}</div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-blue-600" />
                  <div className="text-center">
                    <div className="font-medium">{toAccount.name}</div>
                    <div className="text-sm text-muted-foreground">{toAccount.accountNumber}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Validation Errors */}
            {hasValidationErrors && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <ul className="list-disc list-inside space-y-1">
                    {Object.values(transferValidation).map((error: any, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Transfer Details */}
        <Card>
          <CardHeader>
            <CardTitle>Transfer Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="amount">Transfer Amount *</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <Label htmlFor="transferDate">Transfer Date</Label>
                <Input
                  id="transferDate"
                  type="date"
                  value={formData.transferDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, transferDate: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="reference">Reference Number</Label>
                <Input
                  id="reference"
                  value={formData.reference}
                  onChange={(e) => setFormData(prev => ({ ...prev, reference: e.target.value }))}
                  placeholder="Enter reference number"
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transfer">Internal Transfer</SelectItem>
                    <SelectItem value="loan_payment">Loan Payment</SelectItem>
                    <SelectItem value="savings">Savings</SelectItem>
                    <SelectItem value="investment">Investment</SelectItem>
                    <SelectItem value="operational">Operational</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description *</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter transfer description"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Transfer Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Transfer Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="transferType">Transfer Type</Label>
                <Select value={formData.transferType} onValueChange={(value) => setFormData(prev => ({ ...prev, transferType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">Internal Transfer</SelectItem>
                    <SelectItem value="external">External Transfer</SelectItem>
                    <SelectItem value="wire">Wire Transfer</SelectItem>
                    <SelectItem value="ach">ACH Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="scheduleType">Schedule Type</Label>
                <Select value={formData.scheduleType} onValueChange={(value) => setFormData(prev => ({ ...prev, scheduleType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select schedule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Immediate</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="recurring">Recurring</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {formData.scheduleType === 'scheduled' && (
              <div>
                <Label htmlFor="scheduledDate">Scheduled Date</Label>
                <Input
                  id="scheduledDate"
                  type="datetime-local"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, scheduledDate: e.target.value }))}
                />
              </div>
            )}

            {formData.scheduleType === 'recurring' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select value={formData.frequency} onValueChange={(value) => setFormData(prev => ({ ...prev, frequency: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="bi_weekly">Bi-Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="endDate">End Date (Optional)</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Fees and Exchange */}
        <Card>
          <CardHeader>
            <CardTitle>Fees and Exchange</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="transferFee">Transfer Fee</Label>
                <Input
                  id="transferFee"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.transferFee}
                  onChange={(e) => setFormData(prev => ({ ...prev, transferFee: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                />
              </div>
              {fromAccount && toAccount && fromAccount.currency !== toAccount.currency && (
                <div>
                  <Label htmlFor="exchangeRate">Exchange Rate</Label>
                  <Input
                    id="exchangeRate"
                    type="number"
                    step="0.000001"
                    min="0"
                    value={formData.exchangeRate}
                    onChange={(e) => setFormData(prev => ({ ...prev, exchangeRate: parseFloat(e.target.value) || 1 }))}
                    placeholder="1.000000"
                  />
                </div>
              )}
            </div>

            {/* Transfer Summary */}
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <h4 className="font-medium mb-2">Transfer Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Transfer Amount:</span>
                  <span>{formatCurrency(formData.amount)}</span>
                </div>
                {formData.transferFee > 0 && (
                  <div className="flex justify-between">
                    <span>Transfer Fee:</span>
                    <span>{formatCurrency(formData.transferFee)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total Amount:</span>
                  <span>{formatCurrency(formData.amount + formData.transferFee)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Enter any additional notes or instructions"
                rows={3}
              />
            </div>

            {formData.transferType === 'external' && (
              <div>
                <Label htmlFor="beneficiaryInfo">Beneficiary Information</Label>
                <Textarea
                  id="beneficiaryInfo"
                  value={formData.beneficiaryInfo}
                  onChange={(e) => setFormData(prev => ({ ...prev, beneficiaryInfo: e.target.value }))}
                  placeholder="Enter beneficiary details for external transfers"
                  rows={2}
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={hasValidationErrors}
            className={hasValidationErrors ? 'opacity-50 cursor-not-allowed' : ''}
          >
            {transfer ? 'Update Transfer' : 'Create Transfer'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default TransferForm;