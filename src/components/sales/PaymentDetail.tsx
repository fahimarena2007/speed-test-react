import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, Copy, Trash2, Receipt, CreditCard, Building, Mail, Phone, MapPin, RefreshCw } from 'lucide-react';
import { toast } from 'sonner'

const PaymentDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock payment data - in real app this would come from API/props
  const payments = [
    {
      id: 1,
      paymentNumber: 'PAY-001',
      customerId: 1,
      customerName: 'Acme Corporation',
      customerEmail: 'john@acme.com',
      customerPhone: '+1-555-0123',
      date: '2024-02-20',
      paymentMethod: 'bank_transfer',
      reference: 'TXN123456789',
      status: 'completed',
      totalAmount: 5500,
      processingFee: 25,
      netAmount: 5475,
      currency: 'USD',
      notes: 'Payment for consulting services rendered in February 2024. Bank transfer completed successfully.',
      bankAccount: 'Business Checking Account',
      exchangeRate: 1,
      billingAddress: {
        street: '123 Business St',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'USA'
      },
      invoicePayments: [
        {
          id: 1,
          invoiceId: 1,
          invoiceNumber: 'INV-001',
          invoiceTotal: 5500,
          amountDue: 5500,
          amount: 5500
        }
      ],
      transactionHistory: [
        {
          id: 1,
          date: '2024-02-20T09:00:00Z',
          action: 'initiated',
          description: 'Payment initiated via bank transfer',
          user: 'John Admin'
        },
        {
          id: 2,
          date: '2024-02-20T09:15:00Z',
          action: 'processing',
          description: 'Payment processing by bank',
          user: 'System'
        },
        {
          id: 3,
          date: '2024-02-20T11:30:00Z',
          action: 'completed',
          description: 'Payment completed successfully',
          user: 'System'
        }
      ],
      createdAt: '2024-02-20T09:00:00Z',
      updatedAt: '2024-02-20T11:30:00Z'
    },
    {
      id: 2,
      paymentNumber: 'PAY-002',
      customerId: 2,
      customerName: 'Tech Solutions Inc',
      customerEmail: 'sarah@techsolutions.com',
      customerPhone: '+1-555-0456',
      date: '2024-02-18',
      paymentMethod: 'credit_card',
      reference: 'CC789012345',
      status: 'completed',
      totalAmount: 13200,
      processingFee: 396, // 3% processing fee
      netAmount: 12804,
      currency: 'USD',
      notes: 'Credit card payment for software development project. Payment processed through Stripe.',
      bankAccount: '',
      exchangeRate: 1,
      billingAddress: {
        street: '456 Tech Ave',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'USA'
      },
      invoicePayments: [
        {
          id: 1,
          invoiceId: 2,
          invoiceNumber: 'INV-002',
          invoiceTotal: 13200,
          amountDue: 13200,
          amount: 13200
        }
      ],
      transactionHistory: [
        {
          id: 1,
          date: '2024-02-18T14:00:00Z',
          action: 'initiated',
          description: 'Credit card payment initiated',
          user: 'Sarah Customer'
        },
        {
          id: 2,
          date: '2024-02-18T14:01:00Z',
          action: 'completed',
          description: 'Credit card payment authorized and completed',
          user: 'System'
        }
      ],
      createdAt: '2024-02-18T14:00:00Z',
      updatedAt: '2024-02-18T14:01:00Z'
    }
  ];

  const payment = payments.find(p => p.id === parseInt(id || ''));

  if (!payment) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Payment Not Found</h1>
          <p className="text-muted-foreground mb-4">The payment you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/payments')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Payments
          </Button>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number, currency: string) => {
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

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: 'Pending', variant: 'default' as const, icon: RefreshCw , className: ''},
      completed: { label: 'Completed', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: Receipt },
      failed: { label: 'Failed', variant: 'destructive' as const, icon: null , className: ''},
      cancelled: { label: 'Cancelled', variant: 'outline' as const, icon: null , className: ''},
      refunded: { label: 'Refunded', variant: 'secondary' as const, icon: null , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const IconComponent = config.icon;
    
    return (
      <Badge 
        variant={config.variant} 
        className={config.className}
      >
        {IconComponent && <IconComponent className="w-3 h-3 mr-1" />}
        {config.label}
      </Badge>
    );
  };

  const getPaymentMethodDisplay = (method: string) => {
    const methods = {
      cash: { name: 'Cash', icon: Receipt },
      check: { name: 'Check', icon: Receipt },
      credit_card: { name: 'Credit Card', icon: CreditCard },
      debit_card: { name: 'Debit Card', icon: CreditCard },
      bank_transfer: { name: 'Bank Transfer', icon: Building },
      paypal: { name: 'PayPal', icon: CreditCard },
      stripe: { name: 'Stripe', icon: CreditCard },
      other: { name: 'Other', icon: Receipt }
    };
    
    const config = methods[method as keyof typeof methods] || methods.other;
    const IconComponent = config.icon;
    
    return (
      <div className="flex items-center gap-2">
        <IconComponent className="w-4 h-4" />
        {config.name}
      </div>
    );
  };

  const handleDownloadReceipt = () => {
    toast.success('Generating receipt...');
    
    setTimeout(() => {
      const receiptContent = `
PAYMENT RECEIPT
=====================================
Receipt Number: ${payment.paymentNumber}

CUSTOMER INFORMATION:
Company: ${payment.customerName}
Email: ${payment.customerEmail}
Phone: ${payment.customerPhone}

Billing Address:
${payment.billingAddress.street}
${payment.billingAddress.city}, ${payment.billingAddress.state} ${payment.billingAddress.zip}
${payment.billingAddress.country}

PAYMENT DETAILS:
=====================================
Payment Date: ${formatDate(payment.date)}
Payment Method: ${getPaymentMethodDisplay(payment.paymentMethod).props.children[1]}
${payment.reference ? `Reference: ${payment.reference}\n` : ''}Status: ${payment.status.toUpperCase()}
Currency: ${payment.currency}

INVOICES PAID:
=====================================
${payment.invoicePayments.map((item, index) => 
`${index + 1}. ${item.invoiceNumber}
   Invoice Total: ${formatCurrency(item.invoiceTotal, payment.currency)}
   Amount Paid: ${formatCurrency(item.amount, payment.currency)}
`).join('\n')}

PAYMENT BREAKDOWN:
=====================================
Total Invoice Amount: ${formatCurrency(payment.totalAmount, payment.currency)}
Processing Fee: ${formatCurrency(payment.processingFee, payment.currency)}
Net Payment Amount: ${formatCurrency(payment.netAmount, payment.currency)}

${payment.notes ? `NOTES:\n=====================================\n${payment.notes}\n\n` : ''}
TRANSACTION HISTORY:
=====================================
${payment.transactionHistory.map(tx => 
`${formatDateTime(tx.date)} - ${tx.action.toUpperCase()}: ${tx.description} (by ${tx.user})`
).join('\n')}

=====================================
Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
This is a computer-generated receipt.
      `.trim();

      const blob = new Blob([receiptContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${payment.paymentNumber}_${payment.customerName.replace(/\s+/g, '_')}_receipt.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Receipt downloaded successfully');
    }, 1000);
  };

  const handleDuplicatePayment = () => {
    navigate('/payments/new', { state: { duplicateFrom: payment } });
  };

  const handleRefundPayment = () => {
    toast.success('Refund initiated - this would integrate with payment processor');
  };

  const handleDeletePayment = () => {
    toast.success('Payment deleted successfully');
    navigate('/payments');
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/payments')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Payments
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <h1>{payment.paymentNumber}</h1>
            <p className="text-muted-foreground">Payment to {payment.customerName}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={() => navigate(`/payments/edit/${payment.id}`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            {payment.status === 'completed' && (
              <Button variant="outline" onClick={handleRefundPayment}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refund
              </Button>
            )}
            <Button variant="outline" onClick={handleDuplicatePayment}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleDownloadReceipt}>
              <Download className="w-4 h-4 mr-2" />
              Download Receipt
            </Button>
            <Button variant="outline" onClick={handleDeletePayment} className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            {getStatusBadge(payment.status)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Payment Information */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Payment Date</p>
                <p className="font-medium">{formatDate(payment.date)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Method</p>
                <div className="font-medium">
                  {getPaymentMethodDisplay(payment.paymentMethod)}
                </div>
              </div>
            </div>
            {payment.reference && (
              <div>
                <p className="text-sm text-muted-foreground">Reference Number</p>
                <p className="font-medium">{payment.reference}</p>
              </div>
            )}
            {payment.bankAccount && (
              <div>
                <p className="text-sm text-muted-foreground">Bank Account</p>
                <p className="font-medium">{payment.bankAccount}</p>
              </div>
            )}
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Currency</span>
                <span>{payment.currency}</span>
              </div>
              {payment.exchangeRate !== 1 && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Exchange Rate</span>
                  <span>{payment.exchangeRate}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span>{formatDate(payment.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Updated</span>
                <span>{formatDate(payment.updatedAt)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-lg">{payment.customerName}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{payment.customerEmail}</span>
              </div>
              {payment.customerPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{payment.customerPhone}</span>
                </div>
              )}
            </div>
            <Separator />
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Billing Address</span>
              </div>
              <div className="pl-6 space-y-1">
                <p>{payment.billingAddress.street}</p>
                <p>{payment.billingAddress.city}, {payment.billingAddress.state} {payment.billingAddress.zip}</p>
                <p>{payment.billingAddress.country}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Payments */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Invoices Paid</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice Number</TableHead>
                  <TableHead className="text-right">Invoice Total</TableHead>
                  <TableHead className="text-right">Amount Due</TableHead>
                  <TableHead className="text-right">Amount Paid</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payment.invoicePayments.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto font-medium"
                        onClick={() => navigate(`/invoices/${item.invoiceId}`)}
                      >
                        {item.invoiceNumber}
                      </Button>
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.invoiceTotal, payment.currency)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.amountDue, payment.currency)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.amount, payment.currency)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => navigate(`/invoices/${item.invoiceId}`)}
                      >
                        View Invoice
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {/* Payment Totals */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-end">
              <div className="w-80 space-y-2">
                <div className="flex justify-between">
                  <span>Total Invoice Amount:</span>
                  <span>{formatCurrency(payment.totalAmount, payment.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Fee:</span>
                  <span>-{formatCurrency(payment.processingFee, payment.currency)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Net Payment Amount:</span>
                  <span>{formatCurrency(payment.netAmount, payment.currency)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payment.transactionHistory.map((transaction) => (
                <div key={transaction.id} className="flex justify-between items-start p-3 border rounded-lg">
                  <div>
                    <p className="font-medium capitalize">{transaction.action}</p>
                    <p className="text-sm text-muted-foreground">{transaction.description}</p>
                    <p className="text-xs text-muted-foreground">by {transaction.user}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">
                      {formatDateTime(transaction.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Notes</CardTitle>
          </CardHeader>
          <CardContent>
            {payment.notes ? (
              <p className="text-sm border rounded p-3 bg-muted">{payment.notes}</p>
            ) : (
              <p className="text-sm text-muted-foreground">No notes added for this payment</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PaymentDetail;