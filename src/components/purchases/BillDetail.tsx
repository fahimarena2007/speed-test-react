import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, Copy, Trash2, Receipt, CreditCard, Building, Mail, Phone, MapPin, FileText, DollarSign, Calendar } from 'lucide-react';
import { toast } from 'sonner'

const BillDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock bill data - in real app this would come from API/props
  const bills = [
    {
      id: 1,
      billNumber: 'BILL-001',
      vendorBillNumber: 'INV-TS-5678',
      vendorId: 1,
      vendorName: 'TechSupply Solutions',
      vendorEmail: 'billing@techsupply.com',
      vendorPhone: '+1-555-0123',
      poId: 1,
      poNumber: 'PO-001',
      date: '2024-02-15',
      dueDate: '2024-03-15',
      status: 'approved',
      currency: 'USD',
      subtotal: 15000,
      taxRate: 5,
      taxAmount: 750,
      discount: 0,
      total: 15750,
      amountPaid: 15750,
      amountDue: 0,
      subject: 'Computer Hardware and Software Licenses',
      notes: 'Hardware delivered and installed successfully. All software licenses activated.',
      terms: 'Payment terms: Net 30 days. Late payment fee of 1.5% per month applies.',
      vendorAddress: {
        street: '123 Supply Chain Blvd',
        city: 'Austin',
        state: 'TX',
        zip: '78701',
        country: 'USA'
      },
      lineItems: [
        { 
          id: 1, 
          description: 'Dell Latitude Laptops (5 units) - High performance business laptops with warranty', 
          quantity: 5, 
          unitCost: 1200, 
          amount: 6000 
        },
        { 
          id: 2, 
          description: 'Microsoft Office 365 Business Premium - Annual licenses for team', 
          quantity: 10, 
          unitCost: 150, 
          amount: 1500 
        },
        { 
          id: 3, 
          description: 'Network Security Software - Enterprise firewall and monitoring tools', 
          quantity: 1, 
          unitCost: 7500, 
          amount: 7500 
        }
      ],
      paymentHistory: [
        {
          id: 1,
          date: '2024-03-10',
          amount: 15750,
          method: 'ACH Transfer',
          reference: 'ACH123456789',
          notes: 'Full payment via ACH transfer'
        }
      ],
      activityHistory: [
        {
          id: 1,
          date: '2024-02-15T10:00:00Z',
          action: 'created',
          description: 'Bill created from PO-001',
          user: 'John Admin'
        },
        {
          id: 2,
          date: '2024-02-16T14:30:00Z',
          action: 'approved',
          description: 'Bill approved for payment',
          user: 'Sarah Manager'
        },
        {
          id: 3,
          date: '2024-03-10T11:15:00Z',
          action: 'paid',
          description: 'Full payment of $15,750 processed',
          user: 'Finance Team'
        }
      ],
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-03-10T11:15:00Z'
    },
    {
      id: 2,
      billNumber: 'BILL-002',
      vendorBillNumber: 'GOS-2024-0123',
      vendorId: 2,
      vendorName: 'Green Office Supplies',
      vendorEmail: 'accounts@greenoffice.com',
      vendorPhone: '+1-555-0567',
      poId: 3,
      poNumber: 'PO-003',
      date: '2024-02-20',
      dueDate: '2024-03-05',
      status: 'overdue',
      currency: 'USD',
      subtotal: 2700,
      taxRate: 8.5,
      taxAmount: 229.5,
      discount: 79.5,
      total: 2850,
      amountPaid: 0,
      amountDue: 2850,
      subject: 'Monthly Office Supplies Order',
      notes: 'Regular monthly office supplies delivery. All items received in good condition.',
      terms: 'Payment terms: Net 15 days. 2% discount for early payment.',
      vendorAddress: {
        street: '789 Green Way',
        city: 'Portland',
        state: 'OR',
        zip: '97201',
        country: 'USA'
      },
      lineItems: [
        { 
          id: 1, 
          description: 'Eco-friendly Paper - Recycled copy paper (20 reams)', 
          quantity: 20, 
          unitCost: 45, 
          amount: 900 
        },
        { 
          id: 2, 
          description: 'Office Stationery Kit - Pens, pencils, markers, staplers', 
          quantity: 5, 
          unitCost: 120, 
          amount: 600 
        },
        { 
          id: 3, 
          description: 'Printer Cartridges - HP compatible ink cartridges (various colors)', 
          quantity: 12, 
          unitCost: 100, 
          amount: 1200 
        }
      ],
      paymentHistory: [],
      activityHistory: [
        {
          id: 1,
          date: '2024-02-20T09:30:00Z',
          action: 'created',
          description: 'Bill created from PO-003',
          user: 'John Admin'
        },
        {
          id: 2,
          date: '2024-02-21T16:45:00Z',
          action: 'received',
          description: 'Bill marked as received and verified',
          user: 'Operations Team'
        }
      ],
      createdAt: '2024-02-20T09:30:00Z',
      updatedAt: '2024-02-21T16:45:00Z'
    }
  ];

  const bill = bills.find(b => b.id === parseInt(id || ''));

  if (!bill) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Bill Not Found</h1>
          <p className="text-muted-foreground mb-4">The bill you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/bills')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Bills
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
      draft: { label: 'Draft', variant: 'secondary' as const, icon: null, className: '' },
      received: { label: 'Received', variant: 'default' as const, icon: Receipt, className: '' },
      approved: { label: 'Approved', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: FileText },
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: DollarSign },
      overdue: { label: 'Overdue', variant: 'destructive' as const, icon: Calendar, className: '' },
      cancelled: { label: 'Cancelled', variant: 'outline' as const, icon: null, className: '' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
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

  const isOverdue = new Date(bill.dueDate) < new Date() && bill.status !== 'paid' && bill.status !== 'cancelled';

  const handleDownloadBill = () => {
    toast.success('Generating bill document...');
    
    setTimeout(() => {
      const billContent = `
BILL ${bill.billNumber}
=====================================

VENDOR INFORMATION:
Company: ${bill.vendorName}
Email: ${bill.vendorEmail}
Phone: ${bill.vendorPhone}
Vendor Bill #: ${bill.vendorBillNumber}

Address:
${bill.vendorAddress.street}
${bill.vendorAddress.city}, ${bill.vendorAddress.state} ${bill.vendorAddress.zip}
${bill.vendorAddress.country}

BILL DETAILS:
=====================================
Bill Date: ${formatDate(bill.date)}
Due Date: ${formatDate(bill.dueDate)}
${isOverdue ? 'STATUS: OVERDUE\n' : ''}Status: ${bill.status.toUpperCase()}
Currency: ${bill.currency}
${bill.poNumber ? `Purchase Order: ${bill.poNumber}\n` : ''}

Subject: ${bill.subject}

LINE ITEMS:
=====================================
${bill.lineItems.map((item, index) => 
`${index + 1}. ${item.description}
   Quantity: ${item.quantity}
   Unit Cost: ${formatCurrency(item.unitCost, bill.currency)}
   Amount: ${formatCurrency(item.amount, bill.currency)}
`).join('\n')}

SUMMARY:
=====================================
Subtotal: ${formatCurrency(bill.subtotal, bill.currency)}
Tax (${bill.taxRate}%): ${formatCurrency(bill.taxAmount, bill.currency)}
${bill.discount > 0 ? `Discount: -${formatCurrency(bill.discount, bill.currency)}\n` : ''}TOTAL: ${formatCurrency(bill.total, bill.currency)}
Amount Paid: ${formatCurrency(bill.amountPaid, bill.currency)}
Amount Due: ${formatCurrency(bill.amountDue, bill.currency)}

${bill.paymentHistory.length > 0 ? `PAYMENT HISTORY:
=====================================
${bill.paymentHistory.map(payment => 
`${formatDate(payment.date)} - ${formatCurrency(payment.amount, bill.currency)} via ${payment.method}
Reference: ${payment.reference}
${payment.notes ? `Notes: ${payment.notes}` : ''}
`).join('\n')}` : ''}

${bill.notes ? `NOTES:
=====================================
${bill.notes}

` : ''}${bill.terms ? `TERMS & CONDITIONS:
=====================================
${bill.terms}

` : ''}ACTIVITY HISTORY:
=====================================
${bill.activityHistory.map(activity => 
`${formatDateTime(activity.date)} - ${activity.action.toUpperCase()}: ${activity.description} (by ${activity.user})`
).join('\n')}

=====================================
Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
This is a computer-generated document.
      `.trim();

      const blob = new Blob([billContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${bill.billNumber}_${bill.vendorName.replace(/\s+/g, '_')}_bill.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Bill document downloaded successfully');
    }, 1000);
  };

  const handleDuplicateBill = () => {
    navigate('/bills/new', { state: { duplicateFrom: bill } });
  };

  const handleDeleteBill = () => {
    toast.success('Bill deleted successfully');
    navigate('/bills');
  };

  const handleRecordPayment = () => {
    navigate('/payments/new', { state: { billId: bill.id, vendorId: bill.vendorId } });
  };

  const handleApproveBill = () => {
    toast.success('Bill approved for payment');
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/bills')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Bills
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <h1>{bill.billNumber}</h1>
            <p className="text-muted-foreground">{bill.subject}</p>
            {isOverdue && (
              <p className="text-red-600 text-sm mt-1">⚠️ This bill is overdue</p>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={() => navigate(`/bills/edit/${bill.id}`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            {bill.status === 'received' && (
              <Button variant="outline" onClick={handleApproveBill}>
                <FileText className="w-4 h-4 mr-2" />
                Approve
              </Button>
            )}
            {(bill.status === 'approved' || bill.status === 'overdue') && bill.amountDue > 0 && (
              <Button onClick={handleRecordPayment}>
                <DollarSign className="w-4 h-4 mr-2" />
                Record Payment
              </Button>
            )}
            <Button variant="outline" onClick={handleDuplicateBill}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleDownloadBill}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" onClick={handleDeleteBill} className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            {getStatusBadge(bill.status)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Bill Information */}
        <Card>
          <CardHeader>
            <CardTitle>Bill Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Bill Date</p>
                <p className="font-medium">{formatDate(bill.date)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className={`font-medium ${isOverdue ? 'text-red-600' : ''}`}>
                  {formatDate(bill.dueDate)}
                </p>
              </div>
            </div>
            {bill.vendorBillNumber && (
              <div>
                <p className="text-sm text-muted-foreground">Vendor Bill Number</p>
                <p className="font-medium">{bill.vendorBillNumber}</p>
              </div>
            )}
            {bill.poNumber && (
              <div>
                <p className="text-sm text-muted-foreground">Purchase Order</p>
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-medium"
                  onClick={() => navigate(`/purchase-orders/${bill.poId}`)}
                >
                  {bill.poNumber}
                </Button>
              </div>
            )}
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Currency</span>
                <span>{bill.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span>{formatDate(bill.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Updated</span>
                <span>{formatDate(bill.updatedAt)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vendor Information */}
        <Card>
          <CardHeader>
            <CardTitle>Vendor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-lg">{bill.vendorName}</p>
              <Button 
                variant="link" 
                className="p-0 h-auto text-sm"
                onClick={() => navigate(`/vendors/${bill.vendorId}`)}
              >
                View Vendor Details
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{bill.vendorEmail}</span>
              </div>
              {bill.vendorPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{bill.vendorPhone}</span>
                </div>
              )}
            </div>
            <Separator />
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Vendor Address</span>
              </div>
              <div className="pl-6 space-y-1">
                <p>{bill.vendorAddress.street}</p>
                <p>{bill.vendorAddress.city}, {bill.vendorAddress.state} {bill.vendorAddress.zip}</p>
                <p>{bill.vendorAddress.country}</p>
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
                  <TableHead className="text-right">Unit Cost</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bill.lineItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="font-medium">{item.description}</div>
                    </TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.unitCost, bill.currency)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.amount, bill.currency)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {/* Bill Totals */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-end">
              <div className="w-80 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(bill.subtotal, bill.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({bill.taxRate}%):</span>
                  <span>{formatCurrency(bill.taxAmount, bill.currency)}</span>
                </div>
                {bill.discount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount:</span>
                    <span>-{formatCurrency(bill.discount, bill.currency)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(bill.total, bill.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount Paid:</span>
                  <span className="text-green-600">-{formatCurrency(bill.amountPaid, bill.currency)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Amount Due:</span>
                  <span className={bill.amountDue > 0 ? 'text-orange-600' : 'text-green-600'}>
                    {formatCurrency(bill.amountDue, bill.currency)}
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
            {bill.paymentHistory.length > 0 ? (
              <div className="space-y-4">
                {bill.paymentHistory.map((payment) => (
                  <div key={payment.id} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium">{formatCurrency(payment.amount, bill.currency)}</p>
                        <p className="text-sm text-muted-foreground">{payment.method}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">{formatDate(payment.date)}</p>
                        <p className="text-xs text-muted-foreground">{payment.reference}</p>
                      </div>
                    </div>
                    {payment.notes && (
                      <p className="text-sm text-muted-foreground">{payment.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No payments recorded yet
                {bill.amountDue > 0 && (
                  <div className="mt-2">
                    <Button size="sm" onClick={handleRecordPayment}>
                      Record Payment
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity History */}
        <Card>
          <CardHeader>
            <CardTitle>Activity History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bill.activityHistory.map((activity) => (
                <div key={activity.id} className="flex justify-between items-start p-3 border rounded-lg">
                  <div>
                    <p className="font-medium capitalize">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">by {activity.user}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">
                      {formatDateTime(activity.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      {(bill.notes || bill.terms) && (
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {bill.notes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Notes</p>
                <p className="text-sm border rounded p-3 bg-muted">{bill.notes}</p>
              </div>
            )}
            {bill.terms && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Terms & Conditions</p>
                <p className="text-sm border rounded p-3 bg-muted">{bill.terms}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BillDetail;