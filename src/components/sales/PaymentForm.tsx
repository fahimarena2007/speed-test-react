import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Plus, Trash2, Calculator } from 'lucide-react';
import { toast } from 'sonner'

interface Customer {
  id: number;
  name: string;
  currency: string;
}

interface Invoice {
  id: number;
  invoiceNumber: string;
  customerId: number;
  customerName: string;
  total: number;
  amountPaid: number;
  amountDue: number;
  currency: string;
  dueDate: string;
  status: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  requiresReference: boolean;
}

interface InvoicePayment {
  id: number;
  invoiceId: string;
  invoiceNumber: string;
  invoiceTotal: number;
  amountDue: number;
  amount: number;
}

interface PaymentData {
  customerId: string;
  paymentNumber: string;
  date: string;
  paymentMethod: string;
  reference: string;
  status: string;
  totalAmount: number;
  processingFee: number;
  netAmount: number;
  currency: string;
  notes: string;
  bankAccount: string;
  exchangeRate: number;
}

interface Payment extends PaymentData {
  id?: number;
  invoicePayments: InvoicePayment[];
  createdAt?: string;
  updatedAt?: string;
}

interface PaymentFormProps {
  payment?: Payment;
  onSave: (payment: Payment) => void;
  onCancel: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ payment, onSave, onCancel }) => {
  // Mock data - in real app this would come from props or API
  const customers: Customer[] = [
    { id: 1, name: 'Acme Corporation', currency: 'USD' },
    { id: 2, name: 'Tech Solutions Inc', currency: 'USD' },
    { id: 3, name: 'Global Enterprises', currency: 'EUR' }
  ];

  const invoices: Invoice[] = [
    { 
      id: 1, 
      invoiceNumber: 'INV-001', 
      customerId: 1, 
      customerName: 'Acme Corporation',
      total: 5500, 
      amountPaid: 0, 
      amountDue: 5500, 
      currency: 'USD',
      dueDate: '2024-03-15',
      status: 'sent'
    },
    { 
      id: 2, 
      invoiceNumber: 'INV-002', 
      customerId: 2, 
      customerName: 'Tech Solutions Inc',
      total: 13200, 
      amountPaid: 13200, 
      amountDue: 0, 
      currency: 'USD',
      dueDate: '2024-02-25',
      status: 'paid'
    },
    { 
      id: 3, 
      invoiceNumber: 'INV-003', 
      customerId: 1, 
      customerName: 'Acme Corporation',
      total: 3300, 
      amountPaid: 0, 
      amountDue: 3300, 
      currency: 'USD',
      dueDate: '2024-02-29',
      status: 'overdue'
    }
  ];

  const paymentMethods: PaymentMethod[] = [
    { id: 'cash', name: 'Cash', requiresReference: false },
    { id: 'check', name: 'Check', requiresReference: true },
    { id: 'credit_card', name: 'Credit Card', requiresReference: true },
    { id: 'debit_card', name: 'Debit Card', requiresReference: true },
    { id: 'bank_transfer', name: 'Bank Transfer', requiresReference: true },
    { id: 'paypal', name: 'PayPal', requiresReference: true },
    { id: 'stripe', name: 'Stripe', requiresReference: true },
    { id: 'other', name: 'Other', requiresReference: false }
  ];

  const [formData, setFormData] = useState({
    customerId: payment?.customerId || '',
    paymentNumber: payment?.paymentNumber || `PAY-${String(Date.now()).slice(-6)}`,
    date: payment?.date || new Date().toISOString().split('T')[0],
    paymentMethod: payment?.paymentMethod || '',
    reference: payment?.reference || '',
    status: payment?.status || 'completed',
    totalAmount: payment?.totalAmount || 0,
    processingFee: payment?.processingFee || 0,
    netAmount: payment?.netAmount || 0,
    currency: payment?.currency || 'USD',
    notes: payment?.notes || '',
    bankAccount: payment?.bankAccount || '',
    exchangeRate: payment?.exchangeRate || 1
  });

  const [invoicePayments, setInvoicePayments] = useState(payment?.invoicePayments || []);
  const [availableInvoices, setAvailableInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    if (formData.customerId) {
      const customerInvoices = invoices.filter(inv => 
        inv.customerId === parseInt(formData.customerId) && inv.amountDue > 0
      );
      setAvailableInvoices(customerInvoices);
      
      // Update currency based on customer
      const customer = customers.find(c => c.id === parseInt(formData.customerId));
      if (customer) {
        setFormData(prev => ({ ...prev, currency: customer.currency }));
      }
    } else {
      setAvailableInvoices([]);
    }
  }, [formData.customerId]);

  useEffect(() => {
    const totalInvoiceAmount = invoicePayments.reduce((sum, payment) => sum + payment.amount, 0);
    const netAmount = totalInvoiceAmount - formData.processingFee;
    setFormData(prev => ({
      ...prev,
      totalAmount: totalInvoiceAmount,
      netAmount
    }));
  }, [invoicePayments, formData.processingFee]);

  const handleCustomerChange = (customerId: string) => {
    setFormData(prev => ({ ...prev, customerId }));
    setInvoicePayments([]); // Clear invoice payments when customer changes
  };

  const addInvoicePayment = () => {
    if (availableInvoices.length === 0) {
      toast.error('No unpaid invoices available for this customer');
      return;
    }
    
    setInvoicePayments([...invoicePayments, {
      id: Date.now(),
      invoiceId: 'none',
      invoiceNumber: '',
      invoiceTotal: 0,
      amountDue: 0,
      amount: 0
    }]);
  };

  const removeInvoicePayment = (index: number) => {
    setInvoicePayments(invoicePayments.filter((_, i) => i !== index));
  };

  const handleInvoicePaymentChange = (index: number, field: string, value: any) => {
    const newInvoicePayments = [...invoicePayments];
    
    if (field === 'invoiceId') {
      if (value === 'none') {
        newInvoicePayments[index] = {
          ...newInvoicePayments[index],
          invoiceId: value,
          invoiceNumber: '',
          invoiceTotal: 0,
          amountDue: 0,
          amount: 0
        };
      } else {
        const invoice = availableInvoices.find(inv => inv.id === parseInt(value));
        if (invoice) {
          newInvoicePayments[index] = {
            ...newInvoicePayments[index],
            invoiceId: value,
            invoiceNumber: invoice.invoiceNumber,
            invoiceTotal: invoice.total,
            amountDue: invoice.amountDue,
            amount: Math.min(newInvoicePayments[index].amount || invoice.amountDue, invoice.amountDue)
          };
        }
      }
    } else {
      newInvoicePayments[index] = { ...newInvoicePayments[index], [field]: value };
    }
    
    setInvoicePayments(newInvoicePayments);
  };

  const payOffAllInvoices = () => {
    if (!formData.customerId) {
      toast.error('Please select a customer first');
      return;
    }

    const customerInvoices = availableInvoices.filter(inv => 
      !invoicePayments.some(payment => payment.invoiceId === inv.id.toString())
    );

    const newPayments = customerInvoices.map(invoice => ({
      id: Date.now() + Math.random(),
      invoiceId: invoice.id.toString(),
      invoiceNumber: invoice.invoiceNumber,
      invoiceTotal: invoice.total,
      amountDue: invoice.amountDue,
      amount: invoice.amountDue
    }));

    setInvoicePayments([...invoicePayments, ...newPayments]);
    toast.success(`Added ${newPayments.length} invoice(s) for payment`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.customerId) {
      toast.error('Please select a customer');
      return;
    }

    if (!formData.paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    if (invoicePayments.length === 0) {
      toast.error('Please add at least one invoice payment');
      return;
    }

    if (invoicePayments.some(payment => !payment.invoiceId || payment.invoiceId === 'none' || payment.amount <= 0)) {
      toast.error('Please fill in all invoice payment details');
      return;
    }

    const selectedMethod = paymentMethods.find(m => m.id === formData.paymentMethod);
    if (selectedMethod?.requiresReference && !formData.reference) {
      toast.error('Reference number is required for this payment method');
      return;
    }

    const paymentData: Payment = {
      id: payment?.id || Date.now(),
      ...formData,
      invoicePayments,
      createdAt: payment?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(paymentData);
    toast.success(payment ? 'Payment updated successfully' : 'Payment created successfully');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: formData.currency || 'USD'
    }).format(amount);
  };

  const selectedMethod = paymentMethods.find(m => m.id === formData.paymentMethod);

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Payments
        </Button>
        <h1>{payment ? 'Edit Payment' : 'Record New Payment'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Payment Header */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="customer">Customer *</Label>
                <Select value={formData.customerId} onValueChange={handleCustomerChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a customer" />
                  </SelectTrigger>
                  <SelectContent>
                    {customers.map(customer => (
                      <SelectItem key={customer.id} value={customer.id.toString()}>
                        {customer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="paymentNumber">Payment Number</Label>
                <Input
                  id="paymentNumber"
                  value={formData.paymentNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentNumber: e.target.value }))}
                  placeholder="Enter payment number"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="date">Payment Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="paymentMethod">Payment Method *</Label>
                <Select value={formData.paymentMethod} onValueChange={(value) => setFormData(prev => ({ ...prev, paymentMethod: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map(method => (
                      <SelectItem key={method.id} value={method.id}>
                        {method.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="refunded">Refunded</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedMethod?.requiresReference && (
              <div>
                <Label htmlFor="reference">
                  Reference Number * 
                  <span className="text-sm text-muted-foreground ml-1">
                    ({selectedMethod?.name === 'check' ? 'Check Number' : 
                      selectedMethod?.name === 'bank_transfer' ? 'Transaction ID' : 
                      'Transaction Reference'})
                  </span>
                </Label>
                <Input
                  id="reference"
                  value={formData.reference}
                  onChange={(e) => setFormData(prev => ({ ...prev, reference: e.target.value }))}
                  placeholder={`Enter ${selectedMethod?.name === 'check' ? 'check number' : 'reference number'}`}
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Invoice Payments */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Invoice Payments</CardTitle>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={payOffAllInvoices} disabled={!formData.customerId}>
                  <Calculator className="w-4 h-4 mr-2" />
                  Pay All Invoices
                </Button>
                <Button type="button" variant="outline" onClick={addInvoicePayment} disabled={!formData.customerId}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Invoice
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {!formData.customerId ? (
              <div className="text-center py-8 text-muted-foreground">
                Please select a customer to add invoice payments
              </div>
            ) : availableInvoices.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No unpaid invoices found for this customer
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[30%]">Invoice</TableHead>
                      <TableHead className="w-[20%]">Invoice Total</TableHead>
                      <TableHead className="w-[20%]">Amount Due</TableHead>
                      <TableHead className="w-[20%]">Payment Amount</TableHead>
                      <TableHead className="w-[10%]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoicePayments.map((payment, index) => (
                      <TableRow key={payment.id}>
                        <TableCell>
                          <Select 
                            value={payment.invoiceId} 
                            onValueChange={(value) => handleInvoicePaymentChange(index, 'invoiceId', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select invoice" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">Select an invoice</SelectItem>
                              {availableInvoices
                                .filter(inv => !invoicePayments.some((p, i) => i !== index && p.invoiceId === inv.id.toString()))
                                .map(invoice => (
                                <SelectItem key={invoice.id} value={invoice.id.toString()}>
                                  {invoice.invoiceNumber} - {formatCurrency(invoice.amountDue)} due
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <div className="text-right">
                            {payment.invoiceTotal ? formatCurrency(payment.invoiceTotal) : '-'}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-right">
                            {payment.amountDue ? formatCurrency(payment.amountDue) : '-'}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max={payment.amountDue || 0}
                            step="0.01"
                            value={payment.amount}
                            onChange={(e) => handleInvoicePaymentChange(index, 'amount', parseFloat(e.target.value) || 0)}
                            placeholder="0.00"
                          />
                        </TableCell>
                        <TableCell>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeInvoicePayment(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="processingFee">Processing Fee</Label>
                  <Input
                    id="processingFee"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.processingFee}
                    onChange={(e) => setFormData(prev => ({ ...prev, processingFee: parseFloat(e.target.value) || 0 }))}
                    placeholder="0.00"
                  />
                </div>
                {formData.currency !== 'USD' && (
                  <div>
                    <Label htmlFor="exchangeRate">Exchange Rate (to USD)</Label>
                    <Input
                      id="exchangeRate"
                      type="number"
                      min="0"
                      step="0.001"
                      value={formData.exchangeRate}
                      onChange={(e) => setFormData(prev => ({ ...prev, exchangeRate: parseFloat(e.target.value) || 1 }))}
                    />
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Invoice Amount:</span>
                  <span>{formatCurrency(formData.totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Fee:</span>
                  <span>-{formatCurrency(formData.processingFee)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Net Payment Amount:</span>
                  <span>{formatCurrency(formData.netAmount)}</span>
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
              <Label htmlFor="bankAccount">Bank Account (Optional)</Label>
              <Input
                id="bankAccount"
                value={formData.bankAccount}
                onChange={(e) => setFormData(prev => ({ ...prev, bankAccount: e.target.value }))}
                placeholder="Enter bank account used for payment"
              />
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Enter any notes about this payment"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {payment ? 'Update Payment' : 'Record Payment'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;