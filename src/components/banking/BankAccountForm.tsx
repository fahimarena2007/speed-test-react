import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Switch } from '../ui/switch';
import { ArrowLeft, Building, CreditCard, Wallet, PiggyBank, Banknote, TrendingUp } from 'lucide-react';
import { toast } from 'sonner'

interface BankAccountFormProps {
  account?: any;
  onSave: (account: any) => void;
  onCancel: () => void;
}

const BankAccountForm: React.FC<BankAccountFormProps> = ({ account, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    accountName: account?.accountName || '',
    bankName: account?.bankName || '',
    accountType: account?.accountType || 'checking',
    accountNumber: account?.accountNumber || '',
    routingNumber: account?.routingNumber || '',
    swiftCode: account?.swiftCode || '',
    iban: account?.iban || '',
    currency: account?.currency || 'USD',
    balance: account?.balance || 0,
    availableBalance: account?.availableBalance || 0,
    status: account?.status || 'active',
    
    // Bank Information
    bankAddress: account?.bankAddress || '',
    bankPhone: account?.bankPhone || '',
    bankWebsite: account?.bankWebsite || '',
    
    // Account Details
    isDefault: account?.isDefault || false,
    enableOnlineBanking: account?.enableOnlineBanking || false,
    enableMobileBanking: account?.enableMobileBanking || false,
    enableAutoReconciliation: account?.enableAutoReconciliation || false,
    
    // Credit/Overdraft Information
    creditLimit: account?.creditLimit || 0,
    overdraftLimit: account?.overdraftLimit || 0,
    interestRate: account?.interestRate || 0,
    
    // Contact Information
    contactPerson: account?.contactPerson || '',
    contactEmail: account?.contactEmail || '',
    contactPhone: account?.contactPhone || '',
    
    // Additional Information
    notes: account?.notes || '',
    description: account?.description || '',
    
    // Statement Information
    statementDay: account?.statementDay || '1',
    statementFrequency: account?.statementFrequency || 'monthly',
    
    // Opening Information
    dateOpened: account?.dateOpened || new Date().toISOString().split('T')[0],
    openingBalance: account?.openingBalance || 0,
    
    // Security & Compliance
    isReconciled: account?.isReconciled || false,
    lastReconciledDate: account?.lastReconciledDate || '',
    requireApproval: account?.requireApproval || false,
    
    // Integration Settings
    plaidAccountId: account?.plaidAccountId || '',
    bankConnectionId: account?.bankConnectionId || '',
    enableApiAccess: account?.enableApiAccess || false
  });

  const accountTypes = [
    { value: 'checking', label: 'Checking Account', icon: Wallet },
    { value: 'savings', label: 'Savings Account', icon: PiggyBank },
    { value: 'credit', label: 'Credit Card', icon: CreditCard },
    { value: 'business_checking', label: 'Business Checking', icon: Building },
    { value: 'business_savings', label: 'Business Savings', icon: TrendingUp },
    { value: 'money_market', label: 'Money Market', icon: Banknote },
    { value: 'cd', label: 'Certificate of Deposit', icon: Banknote },
    { value: 'loan', label: 'Loan Account', icon: Building },
    { value: 'investment', label: 'Investment Account', icon: TrendingUp },
    { value: 'petty_cash', label: 'Petty Cash', icon: Wallet },
    { value: 'other', label: 'Other', icon: Building }
  ];

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' }
  ];

  const statementFrequencies = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'bi_weekly', label: 'Bi-Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'annually', label: 'Annually' }
  ];

  // Auto-calculate available balance when balance or credit limit changes
  useEffect(() => {
    const calculatedAvailable = formData.accountType === 'credit' 
      ? formData.creditLimit - Math.abs(formData.balance)
      : formData.balance + formData.overdraftLimit;
    
    setFormData(prev => ({
      ...prev,
      availableBalance: calculatedAvailable
    }));
  }, [formData.balance, formData.creditLimit, formData.overdraftLimit, formData.accountType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.accountName) {
      toast.error('Please enter an account name');
      return;
    }

    if (!formData.bankName) {
      toast.error('Please enter a bank name');
      return;
    }

    if (!formData.accountNumber) {
      toast.error('Please enter an account number');
      return;
    }

    if (formData.accountType === 'checking' || formData.accountType === 'business_checking') {
      if (!formData.routingNumber) {
        toast.error('Routing number is required for checking accounts');
        return;
      }
    }

    const accountData = {
      id: account?.id || Date.now(),
      ...formData,
      createdAt: account?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(accountData);
    toast.success(account ? 'Bank account updated successfully' : 'Bank account added successfully');
  };

  const formatCurrency = (amount: number) => {
    const currency = currencies.find(c => c.code === formData.currency);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: formData.currency || 'USD'
    }).format(amount);
  };

  const selectedAccountType = accountTypes.find(type => type.value === formData.accountType);
  const IconComponent = selectedAccountType?.icon || Building;

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Bank Accounts
        </Button>
        <h1>{account ? 'Edit Bank Account' : 'Add New Bank Account'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Account Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconComponent className="w-5 h-5" />
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="accountName">Account Name *</Label>
                <Input
                  id="accountName"
                  value={formData.accountName}
                  onChange={(e) => setFormData(prev => ({ ...prev, accountName: e.target.value }))}
                  placeholder="Enter account name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="accountType">Account Type *</Label>
                <Select value={formData.accountType} onValueChange={(value) => setFormData(prev => ({ ...prev, accountType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select account type" />
                  </SelectTrigger>
                  <SelectContent>
                    {accountTypes.map(type => {
                      const IconComp = type.icon;
                      return (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <IconComp className="w-4 h-4" />
                            {type.label}
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bankName">Bank Name *</Label>
                <Input
                  id="bankName"
                  value={formData.bankName}
                  onChange={(e) => setFormData(prev => ({ ...prev, bankName: e.target.value }))}
                  placeholder="Enter bank name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={formData.currency} onValueChange={(value) => setFormData(prev => ({ ...prev, currency: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map(currency => (
                      <SelectItem key={currency.code} value={currency.code}>
                        {currency.symbol} {currency.name} ({currency.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter account description"
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Account Numbers & Banking Details */}
        <Card>
          <CardHeader>
            <CardTitle>Banking Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="accountNumber">Account Number *</Label>
                <Input
                  id="accountNumber"
                  value={formData.accountNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, accountNumber: e.target.value }))}
                  placeholder="Enter account number"
                  required
                />
              </div>
              <div>
                <Label htmlFor="routingNumber">Routing Number</Label>
                <Input
                  id="routingNumber"
                  value={formData.routingNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, routingNumber: e.target.value }))}
                  placeholder="Enter routing number"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="swiftCode">SWIFT Code</Label>
                <Input
                  id="swiftCode"
                  value={formData.swiftCode}
                  onChange={(e) => setFormData(prev => ({ ...prev, swiftCode: e.target.value }))}
                  placeholder="Enter SWIFT code"
                />
              </div>
              <div>
                <Label htmlFor="iban">IBAN</Label>
                <Input
                  id="iban"
                  value={formData.iban}
                  onChange={(e) => setFormData(prev => ({ ...prev, iban: e.target.value }))}
                  placeholder="Enter IBAN"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Balance Information */}
        <Card>
          <CardHeader>
            <CardTitle>Balance Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="openingBalance">Opening Balance</Label>
                <Input
                  id="openingBalance"
                  type="number"
                  step="0.01"
                  value={formData.openingBalance}
                  onChange={(e) => setFormData(prev => ({ ...prev, openingBalance: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                />
              </div>
              <div>
                <Label htmlFor="dateOpened">Date Opened</Label>
                <Input
                  id="dateOpened"
                  type="date"
                  value={formData.dateOpened}
                  onChange={(e) => setFormData(prev => ({ ...prev, dateOpened: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="balance">Current Balance</Label>
                <Input
                  id="balance"
                  type="number"
                  step="0.01"
                  value={formData.balance}
                  onChange={(e) => setFormData(prev => ({ ...prev, balance: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                />
              </div>
              <div>
                <Label htmlFor="availableBalance">Available Balance</Label>
                <Input
                  id="availableBalance"
                  type="number"
                  step="0.01"
                  value={formData.availableBalance}
                  onChange={(e) => setFormData(prev => ({ ...prev, availableBalance: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                  disabled
                />
                <p className="text-xs text-muted-foreground mt-1">Auto-calculated based on balance and limits</p>
              </div>
            </div>

            {(formData.accountType === 'credit' || formData.accountType === 'checking' || formData.accountType === 'business_checking') && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.accountType === 'credit' && (
                  <div>
                    <Label htmlFor="creditLimit">Credit Limit</Label>
                    <Input
                      id="creditLimit"
                      type="number"
                      step="0.01"
                      value={formData.creditLimit}
                      onChange={(e) => setFormData(prev => ({ ...prev, creditLimit: parseFloat(e.target.value) || 0 }))}
                      placeholder="0.00"
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="overdraftLimit">Overdraft Limit</Label>
                  <Input
                    id="overdraftLimit"
                    type="number"
                    step="0.01"
                    value={formData.overdraftLimit}
                    onChange={(e) => setFormData(prev => ({ ...prev, overdraftLimit: parseFloat(e.target.value) || 0 }))}
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}

            {(formData.accountType === 'savings' || formData.accountType === 'business_savings' || formData.accountType === 'cd') && (
              <div>
                <Label htmlFor="interestRate">Interest Rate (%)</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.01"
                  value={formData.interestRate}
                  onChange={(e) => setFormData(prev => ({ ...prev, interestRate: parseFloat(e.target.value) || 0 }))}
                  placeholder="0.00"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bank Information */}
        <Card>
          <CardHeader>
            <CardTitle>Bank Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="bankAddress">Bank Address</Label>
              <Textarea
                id="bankAddress"
                value={formData.bankAddress}
                onChange={(e) => setFormData(prev => ({ ...prev, bankAddress: e.target.value }))}
                placeholder="Enter bank address"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bankPhone">Bank Phone</Label>
                <Input
                  id="bankPhone"
                  type="tel"
                  value={formData.bankPhone}
                  onChange={(e) => setFormData(prev => ({ ...prev, bankPhone: e.target.value }))}
                  placeholder="Enter bank phone number"
                />
              </div>
              <div>
                <Label htmlFor="bankWebsite">Bank Website</Label>
                <Input
                  id="bankWebsite"
                  type="url"
                  value={formData.bankWebsite}
                  onChange={(e) => setFormData(prev => ({ ...prev, bankWebsite: e.target.value }))}
                  placeholder="https://www.bankwebsite.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="contactPerson">Contact Person</Label>
                <Input
                  id="contactPerson"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactPerson: e.target.value }))}
                  placeholder="Enter contact name"
                />
              </div>
              <div>
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                  placeholder="contact@bank.com"
                />
              </div>
              <div>
                <Label htmlFor="contactPhone">Contact Phone</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactPhone: e.target.value }))}
                  placeholder="Enter contact phone"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statement Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Statement Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="statementFrequency">Statement Frequency</Label>
                <Select value={formData.statementFrequency} onValueChange={(value) => setFormData(prev => ({ ...prev, statementFrequency: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    {statementFrequencies.map(freq => (
                      <SelectItem key={freq.value} value={freq.value}>
                        {freq.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="statementDay">Statement Day</Label>
                <Select value={formData.statementDay} onValueChange={(value) => setFormData(prev => ({ ...prev, statementDay: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select day" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                      <SelectItem key={day} value={day.toString()}>
                        {day}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="isDefault">Default Account</Label>
                  <p className="text-sm text-muted-foreground">Use this as the default account for transactions</p>
                </div>
                <Switch
                  id="isDefault"
                  checked={formData.isDefault}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isDefault: checked }))}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="enableOnlineBanking">Online Banking</Label>
                  <p className="text-sm text-muted-foreground">Enable online banking integration</p>
                </div>
                <Switch
                  id="enableOnlineBanking"
                  checked={formData.enableOnlineBanking}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, enableOnlineBanking: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="enableMobileBanking">Mobile Banking</Label>
                  <p className="text-sm text-muted-foreground">Enable mobile banking integration</p>
                </div>
                <Switch
                  id="enableMobileBanking"
                  checked={formData.enableMobileBanking}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, enableMobileBanking: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="enableAutoReconciliation">Auto Reconciliation</Label>
                  <p className="text-sm text-muted-foreground">Automatically reconcile transactions</p>
                </div>
                <Switch
                  id="enableAutoReconciliation"
                  checked={formData.enableAutoReconciliation}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, enableAutoReconciliation: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="requireApproval">Require Approval</Label>
                  <p className="text-sm text-muted-foreground">Require approval for transactions</p>
                </div>
                <Switch
                  id="requireApproval"
                  checked={formData.requireApproval}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, requireApproval: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="enableApiAccess">API Access</Label>
                  <p className="text-sm text-muted-foreground">Enable API access for integrations</p>
                </div>
                <Switch
                  id="enableApiAccess"
                  checked={formData.enableApiAccess}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, enableApiAccess: checked }))}
                />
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
                placeholder="Enter any additional notes or information"
                rows={3}
              />
            </div>
            
            {formData.enableApiAccess && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="plaidAccountId">Plaid Account ID</Label>
                  <Input
                    id="plaidAccountId"
                    value={formData.plaidAccountId}
                    onChange={(e) => setFormData(prev => ({ ...prev, plaidAccountId: e.target.value }))}
                    placeholder="Enter Plaid account ID"
                  />
                </div>
                <div>
                  <Label htmlFor="bankConnectionId">Bank Connection ID</Label>
                  <Input
                    id="bankConnectionId"
                    value={formData.bankConnectionId}
                    onChange={(e) => setFormData(prev => ({ ...prev, bankConnectionId: e.target.value }))}
                    placeholder="Enter bank connection ID"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {account ? 'Update Account' : 'Add Account'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BankAccountForm;