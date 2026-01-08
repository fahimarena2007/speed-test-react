import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, Send, Copy, Eye, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner'

const InvoiceDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock invoice data - in real app this would come from API/props
  const invoices = [
    {
      id: 1,
      invoiceNumber: 'INV-001',
      customerId: 1,
      customerName: 'Acme Corporation',
      customerEmail: 'john@acme.com',
      customerPhone: '+1-555-0123',
      date: '2024-02-15',
      dueDate: '2024-03-15',
      status: 'sent',
      currency: 'USD',
      subtotal: 5000,
      taxRate: 10,
      taxAmount: 500,
      discount: 0,
      total: 5500,
      amountPaid: 0,
      amountDue: 5500,
      subject: 'Consulting Services - February 2024',
      notes: 'Thank you for your business. Payment is due within 30 days.',
      terms: 'Payment is due within 30 days. Late payments may incur additional charges.',
      billingAddress: {
        street: '123 Business St',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'USA'
      },
      lineItems: [
        { 
          id: 1, 
          description: 'Strategic Consulting Services - Analysis and recommendations for business process optimization', 
          quantity: 40, 
          rate: 125, 
          amount: 5000 
        }
      ],
      paymentHistory: [
        {
          id: 1,
          date: '2024-02-20',
          amount: 1000,
          method: 'Bank Transfer',
          reference: 'TXN-001'
        }
      ],
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-15T10:00:00Z'
    },
    {
      id: 2,
      invoiceNumber: 'INV-002',
      customerId: 2,
      customerName: 'Tech Solutions Inc',
      customerEmail: 'sarah@techsolutions.com',
      customerPhone: '+1-555-0456',
      date: '2024-02-10',
      dueDate: '2024-02-25',
      status: 'paid',
      currency: 'USD',
      subtotal: 12000,
      taxRate: 10,
      taxAmount: 1200,
      discount: 0,
      total: 13200,
      amountPaid: 13200,
      amountDue: 0,
      subject: 'Software Development Services',
      notes: 'Project completed successfully. Thank you for your prompt payment.',
      terms: 'Payment is due within 15 days. Late payments may incur additional charges.',
      billingAddress: {
        street: '456 Tech Ave',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'USA'
      },
      lineItems: [
        { 
          id: 1, 
          description: 'Frontend Development - React application with responsive design', 
          quantity: 80, 
          rate: 100, 
          amount: 8000 
        },
        { 
          id: 2, 
          description: 'Backend Development - Node.js API with database integration', 
          quantity: 40, 
          rate: 100, 
          amount: 4000 
        }
      ],
      paymentHistory: [
        {
          id: 1,
          date: '2024-02-20',
          amount: 13200,
          method: 'Credit Card',
          reference: 'TXN-002'
        }
      ],
      createdAt: '2024-02-10T09:00:00Z',
      updatedAt: '2024-02-20T14:30:00Z'
    }
  ];

  const invoice = invoices.find(i => i.id === parseInt(id || ''));

  if (!invoice) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Invoice Not Found</h1>
          <p className="text-muted-foreground mb-4">The invoice you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/invoices')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Invoices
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

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { label: 'Draft', variant: 'secondary' as const , className: ''},
      sent: { label: 'Sent', variant: 'default' as const , className: ''},
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      overdue: { label: 'Overdue', variant: 'destructive' as const , className: ''},
      cancelled: { label: 'Cancelled', variant: 'outline' as const , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    return (
      <Badge 
        variant={config.variant} 
        className={config.className}
      >
        {config.label}
      </Badge>
    );
  };

  const handleSendInvoice = () => {
    toast.success('Invoice sent successfully');
  };

  const handleDownloadPDF = () => {
    toast.success('PDF downloaded successfully');
  };

  const handleDuplicateInvoice = () => {
    navigate('/invoices/new', { state: { duplicateFrom: invoice } });
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/invoices')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Invoices
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <h1>{invoice.invoiceNumber}</h1>
            <p className="text-muted-foreground">{invoice.subject}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate(`/invoices/edit/${invoice.id}`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            {invoice.status === 'draft' && (
              <Button variant="outline" onClick={handleSendInvoice}>
                <Send className="w-4 h-4 mr-2" />
                Send
              </Button>
            )}
            <Button variant="outline" onClick={handleDuplicateInvoice}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleDownloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            {getStatusBadge(invoice.status)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Invoice Information */}
        <Card>
          <CardHeader>
            <CardTitle>Invoice Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Invoice Date</p>
                <p className="font-medium">{formatDate(invoice.date)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className={`font-medium ${
                  new Date(invoice.dueDate) < new Date() && invoice.status !== 'paid' 
                    ? 'text-red-600' 
                    : ''
                }`}>
                  {formatDate(invoice.dueDate)}
                </p>
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Currency</span>
                <span>{invoice.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span>{formatDate(invoice.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Updated</span>
                <span>{formatDate(invoice.updatedAt)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Bill To</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-lg">{invoice.customerName}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{invoice.customerEmail}</span>
              </div>
              {invoice.customerPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{invoice.customerPhone}</span>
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
                <p>{invoice.billingAddress.street}</p>
                <p>{invoice.billingAddress.city}, {invoice.billingAddress.state} {invoice.billingAddress.zip}</p>
                <p>{invoice.billingAddress.country}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Line Items */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Items & Services</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50%]">Description</TableHead>
                  <TableHead className="text-center">Quantity</TableHead>
                  <TableHead className="text-right">Rate</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.lineItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="font-medium">{item.description}</div>
                    </TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.rate, invoice.currency)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.amount, invoice.currency)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {/* Invoice Totals */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-end">
              <div className="w-80 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(invoice.subtotal, invoice.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({invoice.taxRate}%):</span>
                  <span>{formatCurrency(invoice.taxAmount, invoice.currency)}</span>
                </div>
                {invoice.discount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount:</span>
                    <span>-{formatCurrency(invoice.discount, invoice.currency)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(invoice.total, invoice.currency)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Amount Paid:</span>
                  <span>{formatCurrency(invoice.amountPaid, invoice.currency)}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Amount Due:</span>
                  <span className={invoice.amountDue > 0 ? 'text-orange-600' : 'text-green-600'}>
                    {formatCurrency(invoice.amountDue, invoice.currency)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            {invoice.paymentHistory.length > 0 ? (
              <div className="space-y-4">
                {invoice.paymentHistory.map((payment) => (
                  <div key={payment.id} className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{formatDate(payment.date)}</p>
                      <p className="text-sm text-muted-foreground">{payment.method} - {payment.reference}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-green-600">
                        {formatCurrency(payment.amount, invoice.currency)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No payments received yet.</p>
            )}
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {invoice.notes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Notes</p>
                <p className="text-sm border rounded p-3 bg-muted">{invoice.notes}</p>
              </div>
            )}
            {invoice.terms && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Terms & Conditions</p>
                <p className="text-sm border rounded p-3 bg-muted">{invoice.terms}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InvoiceDetail;