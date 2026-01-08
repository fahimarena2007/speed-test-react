import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, Receipt, RefreshCw, CreditCard, Building } from 'lucide-react';
import PaymentForm from './PaymentForm';
import { toast } from 'sonner'

const PaymentList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [payments, setPayments] = useState([
    {
      id: 1,
      paymentNumber: 'PAY-001',
      customerId: 1,
      customerName: 'Acme Corporation',
      date: '2024-02-20',
      paymentMethod: 'bank_transfer',
      reference: 'TXN123456789',
      status: 'completed',
      totalAmount: 5500,
      processingFee: 25,
      netAmount: 5475,
      currency: 'USD',
      notes: 'Payment for consulting services rendered in February 2024.',
      invoicePayments: [
        { id: 1, invoiceId: 1, invoiceNumber: 'INV-001', amount: 5500 }
      ],
      createdAt: '2024-02-20T09:00:00Z',
      updatedAt: '2024-02-20T11:30:00Z'
    },
    {
      id: 2,
      paymentNumber: 'PAY-002',
      customerId: 2,
      customerName: 'Tech Solutions Inc',
      date: '2024-02-18',
      paymentMethod: 'credit_card',
      reference: 'CC789012345',
      status: 'completed',
      totalAmount: 13200,
      processingFee: 396,
      netAmount: 12804,
      currency: 'USD',
      notes: 'Credit card payment for software development project.',
      invoicePayments: [
        { id: 1, invoiceId: 2, invoiceNumber: 'INV-002', amount: 13200 }
      ],
      createdAt: '2024-02-18T14:00:00Z',
      updatedAt: '2024-02-18T14:01:00Z'
    },
    {
      id: 3,
      paymentNumber: 'PAY-003',
      customerId: 1,
      customerName: 'Acme Corporation',
      date: '2024-02-15',
      paymentMethod: 'check',
      reference: 'CHK5001',
      status: 'pending',
      totalAmount: 1500,
      processingFee: 5,
      netAmount: 1495,
      currency: 'USD',
      notes: 'Check payment - pending clearance.',
      invoicePayments: [
        { id: 1, invoiceId: 4, invoiceNumber: 'INV-004', amount: 1500 }
      ],
      createdAt: '2024-02-15T16:00:00Z',
      updatedAt: '2024-02-15T16:00:00Z'
    },
    {
      id: 4,
      paymentNumber: 'PAY-004',
      customerId: 3,
      customerName: 'Global Enterprises',
      date: '2024-02-10',
      paymentMethod: 'credit_card',
      reference: 'CC445566778',
      status: 'failed',
      totalAmount: 2500,
      processingFee: 75,
      netAmount: 2425,
      currency: 'EUR',
      notes: 'Credit card payment failed - insufficient funds.',
      invoicePayments: [
        { id: 1, invoiceId: 5, invoiceNumber: 'INV-005', amount: 2500 }
      ],
      createdAt: '2024-02-10T10:00:00Z',
      updatedAt: '2024-02-10T10:05:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/payments/new') {
      setEditingPayment(null);
      setShowForm(true);
    } else if (path.startsWith('/payments/edit/') && id) {
      const paymentToEdit = payments.find(p => p.id === parseInt(id));
      if (paymentToEdit) {
        setEditingPayment(paymentToEdit);
        setShowForm(true);
      } else {
        toast.error('Payment not found');
        navigate('/payments');
      }
    } else {
      setShowForm(false);
      setEditingPayment(null);
    }
  }, [location.pathname, id, payments, navigate]);

  // Handle duplication or conversion from another module
  useEffect(() => {
    if (location.state?.duplicateFrom) {
      const duplicateData = location.state.duplicateFrom;
      setEditingPayment(duplicateData);
      setShowForm(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.paymentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.invoicePayments.some(ip => ip.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    const matchesMethod = methodFilter === 'all' || payment.paymentMethod === methodFilter;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleAddPayment = () => {
    navigate('/payments/new');
  };

  const handleViewPayment = (paymentId: number) => {
    navigate(`/payments/${paymentId}`);
  };

  const handleEditPayment = (payment: any) => {
    navigate(`/payments/edit/${payment.id}`);
  };

  const handleDeletePayment = (paymentId: number) => {
    setPayments(prev => prev.filter(p => p.id !== paymentId));
    toast.success('Payment deleted successfully');
  };

  const handleSavePayment = (paymentData: any) => {
    if (editingPayment) {
      setPayments(prev => prev.map(p => p.id === paymentData.id ? {
        ...paymentData,
        customerName: getCustomerName(paymentData.customerId)
      } : p));
    } else {
      setPayments(prev => [...prev, {
        ...paymentData,
        customerName: getCustomerName(paymentData.customerId)
      }]);
    }
    navigate('/payments');
  };

  const handleCancelForm = () => {
    navigate('/payments');
  };

  const getCustomerName = (customerId: string) => {
    const customers = [
      { id: 1, name: 'Acme Corporation' },
      { id: 2, name: 'Tech Solutions Inc' },
      { id: 3, name: 'Global Enterprises' }
    ];
    return customers.find(c => c.id === parseInt(customerId))?.name || 'Unknown Customer';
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

  const formatCurrency = (amount: number, currency: string) => {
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

  const handleDuplicatePayment = (payment: any) => {
    const duplicatedPayment = {
      ...payment,
      id: Date.now(),
      paymentNumber: `PAY-${String(Date.now()).slice(-6)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      reference: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setPayments(prev => [...prev, duplicatedPayment]);
    toast.success('Payment duplicated successfully');
  };

  const handleDownloadReceipt = (payment: any) => {
    toast.success('Generating receipt...');
    
    setTimeout(() => {
      const receiptContent = `
PAYMENT RECEIPT
=====================================
Receipt Number: ${payment.paymentNumber}

CUSTOMER: ${payment.customerName}
Payment Date: ${formatDate(payment.date)}
Payment Method: ${getPaymentMethodDisplay(payment.paymentMethod).props.children[1]}
${payment.reference ? `Reference: ${payment.reference}\n` : ''}Status: ${payment.status.toUpperCase()}

INVOICES PAID:
${payment.invoicePayments.map(item => 
`${item.invoiceNumber} - ${formatCurrency(item.amount, payment.currency)}`
).join('\n')}

PAYMENT BREAKDOWN:
Total Amount: ${formatCurrency(payment.totalAmount, payment.currency)}
Processing Fee: ${formatCurrency(payment.processingFee, payment.currency)}
Net Amount: ${formatCurrency(payment.netAmount, payment.currency)}

Generated on ${new Date().toLocaleDateString()}
      `.trim();

      const blob = new Blob([receiptContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${payment.paymentNumber}_receipt.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Receipt downloaded successfully');
    }, 1000);
  };

  const handleRefundPayment = (payment: any) => {
    setPayments(prev => prev.map(p => 
      p.id === payment.id ? { ...p, status: 'refunded' } : p
    ));
    toast.success('Payment refunded successfully');
  };

  if (showForm) {
    return (
      <PaymentForm
        payment={editingPayment}
        onSave={handleSavePayment}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalPaymentAmount = payments.reduce((sum, payment) => sum + payment.netAmount, 0);
  const completedPayments = payments.filter(p => p.status === 'completed');
  const completedAmount = completedPayments.reduce((sum, payment) => sum + payment.netAmount, 0);
  const pendingPayments = payments.filter(p => p.status === 'pending');
  const pendingAmount = pendingPayments.reduce((sum, payment) => sum + payment.netAmount, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Payments</h1>
          <p className="text-muted-foreground">Record and manage customer payments</p>
        </div>
        <Button onClick={handleAddPayment}>
          <Plus className="w-4 h-4 mr-2" />
          Record Payment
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
                  placeholder="Search payments by number, customer, reference, or invoice..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="check">Check</SelectItem>
                  <SelectItem value="credit_card">Credit Card</SelectItem>
                  <SelectItem value="debit_card">Debit Card</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="stripe">Stripe</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Payments</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{payments.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Amount</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalPaymentAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed ({completedPayments.length})</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(completedAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending ({pendingPayments.length})</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(pendingAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Payment List ({filteredPayments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div className="font-medium">{payment.paymentNumber}</div>
                      <div className="text-sm text-muted-foreground">
                        {payment.invoicePayments.map(ip => ip.invoiceNumber).join(', ')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{payment.customerName}</div>
                    </TableCell>
                    <TableCell>{formatDate(payment.date)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {getPaymentMethodDisplay(payment.paymentMethod)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{payment.reference || '-'}</div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(payment.status)}
                    </TableCell>
                    <TableCell>
                      <div className="text-right">
                        <div className="font-medium">
                          {formatCurrency(payment.netAmount, payment.currency)}
                        </div>
                        {payment.processingFee > 0 && (
                          <div className="text-xs text-muted-foreground">
                            +{formatCurrency(payment.processingFee, payment.currency)} fee
                          </div>
                        )}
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
                          <DropdownMenuItem onClick={() => handleViewPayment(payment.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditPayment(payment)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          {payment.status === 'completed' && (
                            <DropdownMenuItem onClick={() => handleRefundPayment(payment)}>
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Refund
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleDuplicatePayment(payment)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownloadReceipt(payment)}>
                            <Download className="mr-2 h-4 w-4" />
                            Download Receipt
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeletePayment(payment.id)}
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
          
          {filteredPayments.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No payments found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || methodFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setMethodFilter('all'); 
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddPayment} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Record Your First Payment
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentList;